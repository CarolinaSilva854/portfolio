function Header() {
  return (
    <header>
      <a href="#">
        CS<span>.</span>
      </a>
      <nav>
        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#journey">Journey</a>
          </li>
        </ul>
        <a href="#contact" className="cta">
          Let's talk
        </a>
      </nav>
    </header>
  );
}

export default Header;
