export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="
        sr-only focus:not-sr-only
        focus:absolute focus:left-4 focus:top-4 focus:z-50
        focus:rounded-md focus:bg-ink focus:px-3 focus:py-2
        focus:text-sm focus:font-semibold focus:text-paper
        focus:shadow-lifted
      "
    >
      Saltar al contenido principal
    </a>
  );
}
