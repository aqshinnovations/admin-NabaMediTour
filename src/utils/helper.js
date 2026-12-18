export const truncateDescription = (text, wordLimit = 15) => {
  if (!text) return "";

  // First, decode HTML entities and strip HTML tags
  const decodedText = text
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const words = decodedText.split(/\s+/);

  if (words.length <= wordLimit) {
    return decodedText;
  }

  return words.slice(0, wordLimit).join(" ") + "...";
};
