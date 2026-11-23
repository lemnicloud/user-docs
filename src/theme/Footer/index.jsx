export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="docs-footer">
      <div className="docs-footer__inner">
        <span className="docs-footer__copy">© {year} angelcloud</span>
        <nav className="docs-footer__links" aria-label="Footer">
          <a href="/">Home</a>
          <a href="/app/">Console</a>
          <a href="/privacy">Privacy</a>
          <a href="/tos">Terms</a>
        </nav>
      </div>
    </footer>
  );
}
