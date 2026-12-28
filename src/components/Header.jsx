import Button from "./Button";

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
        <Button href="#contact">Let's talk</Button>
      </nav>
    </header>
  );
}

export default Header;
