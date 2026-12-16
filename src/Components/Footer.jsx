import { Link } from "react-router-dom";
import logo from "../assets/icons/Logo.svg"; 

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Inventories", to: "/units" },
  { label: "Zones", to: "/zones" },
  { label: "Developers", to: "/developers" },
  { label: "Contact Us", to: "/contact-us" },
];

const aboutLinks = [
  { label: "Grand Atlas", to: "/" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Legal", to: "/legal" },
  { label: "Help", to: "/help" },
  { label: "Support", to: "/support" },
];

const socials = [
  { label: "in", href: "#", name: "LinkedIn" },
  { label: "f", href: "#", name: "Facebook" },
  { label: "t", href: "#", name: "Twitter" },
];

function LinkColumn({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 text-base h-4.75 font-lato  text-slate-800">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              className="text-sm h-[19px] self-stretch opacity-65 font-lato text-[#0a142f] transition-colors hover:text-red-800"
            >
              {l.label}
            </Link>
          </li> 
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full mt-20 bg-[#EBEBEB]">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-9 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.4fr] lg:gap-8">
          {/* اللوجو والتواصل */}
          <div className="flex flex-col items-start gap-3">
            <img src={logo} alt="Grand Atlas" className="h-20 w-auto object-contain" />
            <a href="tel:+201288169390" className="text-sm text-slate-800 hover:text-red-800">
              +20 128 816 9390
            </a>
            <a
              href="mailto:Grand.Atlas.Support@gmail.com"
              className="text-sm text-slate-800 hover:text-red-800"
            >
              Grand.Atlas.Support@gmail.com
            </a>
          </div>

          <LinkColumn title="Quick Links" links={quickLinks} />
          <LinkColumn title="About" links={aboutLinks} />

          {/* التواصل والسوشيال */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-800">Get in touch</h4>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-sm overflow-hidden rounded border border-red-800"
            >
              <input
                type="email"
                required
                placeholder="Get product updates"
                className="min-w-0 flex-1 px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 bg-white"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex w-11 shrink-0 items-center justify-center bg-red-800 text-white transition-colors hover:bg-red-900"
              >
                →
              </button>
            </form>

            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-red-300 text-xs font-bold text-red-800 transition-colors hover:bg-red-800 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* الخط الفاصل والحقوق */}
        <div className="mt-10 font-lato border-t border-slate-300 pt-6 text-center text-xs text-slate-600 sm:text-sm">
          © 2026 Grand Atlas. All rights reserved
        </div>
      </div>
    </footer>
  );
}