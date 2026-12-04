import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [hamburgerOpen, setHamburgerOpen] = useState(false);

  function toggleHamburger() {
    setHamburgerOpen(!hamburgerOpen);
  }

  return (
    <header>
      <h2>
        <a href="#Home">Haley Sorensen</a>
      </h2>

      <button
        className="mobile-nav-toggle"
        aria-controls="primary-navigation"
        aria-expanded={hamburgerOpen ? "true" : "false"}
        onClick={toggleHamburger}
      >
        {hamburgerOpen ? (
          <X aria-hidden="true" size={32} />
        ) : (
          <Menu aria-hidden="true" size={32} />
        )}
      </button>

      <nav>
        <ul
          id="primary-navigation"
          data-visible={hamburgerOpen ? "true" : "false"}
          className={`primary-navigation ${hamburgerOpen ? "open" : "close"}`}
        >
          <li>
            <ThemeToggle />
          </li>
          <li>
            <a
              className="header-link"
              href="#projects"
              onClick={toggleHamburger}
            >
              Projects
            </a>
          </li>
          <li>
            <a className="header-link" href="#about" onClick={toggleHamburger}>
              About
            </a>
          </li>
          <li>
            <a className="header-link" href="#skills" onClick={toggleHamburger}>
              Skills
            </a>
          </li>
          <li>
            <a
              className="header-link contact"
              href="#contact"
              onClick={toggleHamburger}
            >
              Get in Touch
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
