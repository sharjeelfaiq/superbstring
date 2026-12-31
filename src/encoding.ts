const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
const CHUNK_SIZE = 0x8000;

/**
 * Encodes a UTF-8 string using Base64 encoding via `TextEncoder`.
 * Lone UTF-16 surrogates are replaced with U+FFFD by `TextEncoder`, matching Node's `Buffer`.
 *
 * @param {string} str - The string to be encoded.
 * @returns {string} The encoded string.
 */
export const base64Encode = (str: string) => {
  const bytes = utf8Encoder.encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK_SIZE));
  }
  return btoa(binary);
};

/**
 * Compares a string with a Base64-encoded UTF-8 string.
 * Returns `false` if `encodedStr` is invalid Base64 or decodes to invalid UTF-8 bytes.
 *
 * @param {string} str - The string to compare.
 * @param {string} encodedStr - The encoded string to compare against.
 * @returns {boolean} - Returns `true` if the string matches the decoded string exactly, `false` otherwise.
 */
export const compare = (str: string, encodedStr: string) => {
  try {
    return str === base64Decode(encodedStr);
  } catch (error) {
    return false;
  }
};

/**
 * Decodes a Base64-encoded UTF-8 string via `TextDecoder` with `fatal: true` and `ignoreBOM: true`.
 * Leading byte order marks (U+FEFF) are preserved.
 * Throws if `encodedStr` is invalid Base64 or decodes to invalid UTF-8 bytes.
 *
 * @param {string} encodedStr - The Base64-encoded string to decode.
 * @returns {string} The decoded string.
 */
export const base64Decode = (encodedStr: string) => {
  const binary = atob(encodedStr);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return utf8Decoder.decode(bytes);
};

/**
 * Encodes a URI string.
 *
 * @param {string} str - The URI string to be encoded.
 * @returns {string} - The encoded URI string.
 */
export const encodeUri = (str: string) => {
  const encodedUri = encodeURI(str);
  return encodedUri;
};

/**
 * Decodes a URI string.
 *
 * @param {string} str - The URI string to decode.
 * @returns {string} - The decoded URI string.
 */
export const decodeUri = (str: string) => {
  const decodedUri = decodeURI(str);
  return decodedUri;
};
