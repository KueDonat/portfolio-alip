"use client";

interface NavbarProps {
  onScrollTo: (id: string) => void;
}

export default function Navbar({ onScrollTo }: NavbarProps) {
  const links = [
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="dark-nav">
      <button className="nav-logo" onClick={() => onScrollTo("hero")}>
        alip<span>.</span>
      </button>

      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.id}>
            <button className="nav-link-btn" onClick={() => onScrollTo(link.id)}>
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      <button className="nav-cta" onClick={() => onScrollTo("contact")}>
        Let&apos;s Talk
      </button>
    </nav>
  );
}
