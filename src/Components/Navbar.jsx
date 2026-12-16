import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/icons/Logo.svg";

const links = [
  { name: "Home", to: "/" },
  { name: "Units", to: "/units" },
  { name: "Zones", to: "/zones" },
  { name: "Developers", to: "/developers" },
  { name: "Contact Us", to: "/contact-us" },
];

const linkClass =
  "transition-colors hover:text-[#8E1616] hover:underline underline-offset-4";

const registerClass =
  "px-6 py-2 font-lato text-white rounded-[5px] bg-linear-to-r from-[#8E1616] to-[#C34B4B] cursor-pointer";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-50 w-full h-[70px] md:h-26.25 bg-white flex items-center justify-between px-4 sm:px-6">
      <Link to="/" onClick={() => setOpen(false)} className="shrink-0">
        <img
          src={logo}
          alt="logo"
          className="h-14 md:h-24 w-auto object-contain"
        />
      </Link>

      {/* Desktop / Tablet links */}
      <div className="hidden md:flex font-lato gap-6 lg:gap-10 text-[#847D7D]">
        {links.map(({ name, to }) => (
          <Link key={name} to={to} className={linkClass}>
            {name}
          </Link>
        ))}
      </div>

      {/* Desktop / Tablet button */}
      <button className={`hidden md:block ${registerClass}`}>Register</button>

      {/* Hamburger (mobile) */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
        aria-expanded={open}
        className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
      >
        <span
          className={`block w-6 h-0.5 bg-[#8E1616] transition-transform duration-300 ${
            open ? "translate-y-2 rotate-45" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-[#8E1616] transition-opacity duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-[#8E1616] transition-transform duration-300 ${
            open ? "-translate-y-2 -rotate-45" : ""
          }`}
        />
      </button>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 overflow-hidden transition-all duration-300 ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-5 py-6 font-lato text-[#847D7D]">
          {links.map(({ name, to }) => (
            <Link
              key={name}
              to={to}
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {name}
            </Link>
          ))}
          <button
            onClick={() => setOpen(false)}
            className={`w-full max-w-64 ${registerClass}`}
          >
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;