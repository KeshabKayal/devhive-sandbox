/**
 * Converts a given text into a URL-friendly slug.
 * 
 * @param {string} text - The input text to slugify.
 * @returns {string} The resulting slug.
 * 
 * @example
 * // Returns "hello-world"
 * slugify("Hello World!");
 *
 * @example
 * // Returns "foo-bar-baz"
 * slugify("  Foo -- Bar & Baz?  ");
 */
export function slugify(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }

  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove all non-word characters except spaces and hyphens
    .replace(/[\s_-]+/g, '-')    // Replace spaces, underscores, and multiple hyphens with a single hyphen
    .replace(/^-+|-+$/g, '');   // Remove leading and trailing hyphens
}
