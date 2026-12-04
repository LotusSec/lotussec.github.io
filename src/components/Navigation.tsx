const links = [
  ["About", "#about"],
  ["Focus", "#focus"],
  ["Projects", "#projects"],
  ["Stack", "#stack"],
  ["Contact", "#contact"],
];

export default function Navigation() {
  return (
    <header className="nav">
      <a className="wordmark" href="#top" aria-label="Custódio — Home">Custódio</a>
      <nav aria-label="Primary navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
