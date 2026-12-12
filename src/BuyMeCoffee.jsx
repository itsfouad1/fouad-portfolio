import { safeUrl } from "./ProjectDetail";
import { pick } from "./portfolioCopy";

export function BuyMeCoffee({ url, language }) {
  const href = safeUrl(url);
  if (!href.startsWith("https://")) return null;
  const label = pick(language, "Buy Me a Coffee", "ادعمني بفنجان قهوة");

  return (
    <a
      className="buy-me-coffee"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 8h14v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
        <path d="M18 10h1a3 3 0 1 1 0 6h-2" />
        <path d="M8 3c0 2 2 2 2 4M13 3c0 2 2 2 2 4" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
