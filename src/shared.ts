// Helpers used by more than one module. They are not part of the public API.

export const getAsciiWords = (str: string) => {
  return str.match(/[0-9A-Za-z]+/g) || [];
};

// Splits on non-letter/non-digit boundaries, lower-to-upper transitions, and
// acronym-to-word transitions while keeping Unicode letters and marks intact.
// Digits stay attached to the preceding word (for example "v2Api" -> ["v2", "Api"],
// "HTTP2Server" -> ["HTTP2", "Server"]) and standalone digit runs form their own word.
const CASE_WORD_PATTERN =
  /\p{Lu}+(?=\p{Lu}[\p{Ll}\p{M}])|\p{Lu}?[\p{Ll}\p{M}]+(?:[\p{N}]+)?|\p{Lu}+[\p{N}]*|\p{N}+/gu;

export const getCaseWords = (str: string) => {
  return str.match(CASE_WORD_PATTERN) || [];
};

export const splitsSurrogatePair = (str: string, index: number) => {
  return (
    /[\uD800-\uDBFF]/.test(str.charAt(index - 1)) &&
    /[\uDC00-\uDFFF]/.test(str.charAt(index))
  );
};

export type CodeBlock = {
  language: string;
  code: string;
};

export type ScannedCodeBlock = CodeBlock & {
  start: number;
  end: number;
};

// Pair inline backtick runs before considering the final run as a fence.
// Precomputed next matches keep lines with many unmatched runs linear.
const findOpeningFence = (line: string) => {
  const runs: { start: number; length: number; next: number }[] = [];
  const previous = new Map<number, number>();
  for (let i = 0; i < line.length;) {
    if (line[i] !== "`") {
      i++;
      continue;
    }
    const start = i;
    while (i < line.length && line[i] === "`") i++;
    const length = i - start;
    const prior = previous.get(length);
    if (prior !== undefined) runs[prior].next = runs.length;
    previous.set(length, runs.length);
    runs.push({ start, length, next: -1 });
  }
  for (let i = 0; i < runs.length;) {
    const run = runs[i];
    if (run.next !== -1) {
      i = run.next + 1;
    } else {
      if (i === runs.length - 1 && run.length >= 3 && !line.slice(run.start + run.length).includes("\r")) {
        return run;
      }
      i++;
    }
  }
  return null;
};

export const scanCodeBlockFences = (str: string): ScannedCodeBlock[] => {
  const blocks: ScannedCodeBlock[] = [];
  const closeFenceRegex = /(?:^|[^`])(`{3,})[ \t]*$/;

  let openFence: { start: number; fenceLen: number; language: string; contentStart: number } | null = null;
  let lineStart = 0;

  while (lineStart <= str.length) {
    const nl = str.indexOf("\n", lineStart);
    const hasNewline = nl !== -1;
    const rawLineEnd = hasNewline ? nl : str.length;
    const lineEnd = rawLineEnd > lineStart && str[rawLineEnd - 1] === "\r" ? rawLineEnd - 1 : rawLineEnd;
    const line = str.slice(lineStart, lineEnd);
    const nextLineStart = hasNewline ? nl + 1 : str.length + 1;

    if (!openFence) {
      const opening = hasNewline ? findOpeningFence(line) : null;
      if (opening) {
        openFence = {
          start: lineStart + opening.start,
          fenceLen: opening.length,
          language: line.slice(opening.start + opening.length).trim(),
          contentStart: nextLineStart,
        };
      }
    } else {
      const closeMatch = closeFenceRegex.exec(line);
      if (closeMatch && closeMatch[1].length >= openFence.fenceLen) {
        const trailingSpaces = closeMatch[0].length - closeMatch[1].length - (closeMatch[0].startsWith("`") ? 0 : 1);
        const closeTicksEnd = lineEnd - trailingSpaces;
        const closeTicksStart = closeTicksEnd - closeMatch[1].length;
        // A mid-line fence can have prose before it. Only whitespace-only
        // prefixes count as indentation, and the closing prefix is not code.
        const openLineStart = str.lastIndexOf("\n", openFence.start) + 1;
        const prefix = str.slice(openLineStart, openFence.start);
        const indent = /^[ \t]*$/.test(prefix) ? prefix.length : 0;
        const contentEnd = /^[ \t]*$/.test(str.slice(lineStart, closeTicksStart))
          ? lineStart
          : closeTicksStart;
        let code = str.slice(openFence.contentStart, contentEnd).replace(/^\r?\n|\r?\n$/g, "");
        if (indent) {
          code = code.replace(/^[ \t]+/gm, (spaces) => spaces.slice(indent));
        }
        blocks.push({
          language: openFence.language,
          code,
          start: openFence.start,
          end: closeTicksEnd,
        });
        openFence = null;
      }
    }

    lineStart = nextLineStart;
  }

  return blocks;
};
