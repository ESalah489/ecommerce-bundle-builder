export default function HighlightWord({ text, word, className = "text-Active" }) {
  const regex = new RegExp(`(${word})`, "i");
  return text.split(regex).map((part, i) =>
    part.toLowerCase() === word.toLowerCase() ? (
      <span key={i} className={className}>{part}</span>
    ) : (
      part
    )
  );
}