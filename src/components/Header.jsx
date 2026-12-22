const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
];

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line h-20 px-6 md:px-12 lg:px-18">
      <a href="#" className="text-2xl font-extrabold tracking-[-0.08em]">
        CS<span className="text-blue">.</span>
      </a>
      <nav className="flex items-center gap-8 text-[13px] font-semibold">
        <ul className="flex gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-blue transition duration-250 hover:underline underline-offset-8"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="inline-flex items-center py-[13px] px-[18px] bg-ink text-white hover:bg-blue hover:-translate-y-0.5 transition duration-250 gap-4 group"
        >
          Let's talk
          <span
            aria-hidden="true"
            className="group-hover:translate-x-1 transition duration-250"
          >
            →
          </span>
        </a>
      </nav>
    </header>
  );
}

export default Header;
