import Hero from "../../Components/Hero";
import heroContact from "../../assets/heroContact.webp";
import { useState } from "react";

const EMPTY = { name: "", email: "", phone: "", message: "" };

const HOURS = [
  { day: "Saturday", time: "9:00AM - 5:00 PM" },
  { day: "Sunday", time: "9:00AM - 5:00 PM" },
  { day: "Monday", time: "9:00AM - 5:00 PM" },
  { day: "Tuesday", time: "9:00AM - 5:00 PM" },
  { day: "Wednesday", time: "9:00AM - 5:00 PM" },
];

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const PinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" {...stroke}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const MobileIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" {...stroke}>
    <rect x="7" y="2" width="10" height="20" rx="2" />
    <path d="M11 18h2" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" {...stroke}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M14 8V6.5c0-.8.2-1.2 1.3-1.2H17V2.1C16.700 2.100 15.800 2 14.800 2 12.400 2 11 3.400 11 6v2H8v3.500h3V22h3v-10.500h2.700L17 8h-3z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M17.800 3h3l-6.500 7.500L22 21h-6l-4.700-6.100L5.900 21h-3l7-8L2.500 3h6.100l4.200 5.600L17.800 3zm-1 16.200h1.700L7.700 4.700H5.900l10.900 14.500z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" {...stroke}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.500" cy="6.500" r="0.800" fill="currentColor" />
  </svg>
);

const TiktokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" {...stroke}>
    <path d="M14 3v11.500a3.500 3.500 0 1 1-3.500-3.500" />
    <path d="M14 3c.5 2.500 2 4 4.500 4.200" />
  </svg>
);

const SOCIALS = [
  { name: "Facebook", href: "#", Icon: FacebookIcon },
  { name: "X", href: "#", Icon: XIcon },
  { name: "Instagram", href: "#", Icon: InstagramIcon },
  { name: "TikTok", href: "#", Icon: TiktokIcon },
];

const inputClass =
  "w-full rounded-lg border border-[#CEC7C7] bg-[#F7F7F7] px-4 outline-none font-lato"

export default function ContactUs() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setForm(EMPTY);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <>
    <Hero
      image={heroContact}
      title="Connected Globally. Available Locally."
      description="With experts positioned in the world’s most influential markets, we are never more than a conversation away. Reach out to our team to experience a new standard of real estate advisory."
    />
     <section className="w-full px-4 sm:px-9.25 mt-24 mb-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
     
          <div>
            <h2 className="font-playfair text-[32px] font-semibold text-black">
              Contact Information
            </h2>

            <p className="mt-5 font-lato text-lg leading-6 text-[#847D7D] max-w-[660px]">
              Our team is available for private consultations and off-market
              inquiries. We operate with absolute discretion to ensure your real
              estate objectives are met with precision.
            </p>

            <ul className="mt-10 space-y-5 font-lato text-lg text-[#8E1616]">
              <li className="flex items-center gap-2">
                <PinIcon />
                Minusio, Lake Maggiore, Switzerland — ref. LOC1771
              </li>
              <li className="flex items-center gap-2">
                <MailIcon />
                <a href="mailto:Grand.Atlas.Support@gmail.com" className="hover:underline">
                  Grand .Atlas.Support@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MobileIcon />
                <a href="tel:01247859622" className="hover:underline">01247859622</a>
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon />
                <a href="tel:035987124" className="hover:underline">035987124</a>
              </li>
            </ul>

            <h3 className="mt-12 font-playfair text-xl font-semibold text-[#847D7D]">
              Follow us on social media
            </h3>

            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-10.5 h-10.5 flex items-center justify-center rounded-full border-2 border-[#8E1616] text-[#8E1616] transition hover:bg-[#8E1616] hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>

            <h3 className="mt-12 font-playfair text-xl font-semibold text-[#847D7D]">
              Working Hours
            </h3>

            <ul className="mt-5 space-y-2.5 font-lato text-lg">
              {HOURS.map((h) => (
                <li key={h.day} className="flex gap-3">
                  <span className="w-28 text-[#8E1616]">{h.day} :</span>
                  <span className="text-[#847D7D]">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== فورم الرسالة ===== */}
          <form
            onSubmit={handleSubmit}
            className="min-w-max  rounded-3xl bg-white p-7.5 shadow-[0_2px_10px_rgba(0,0,0,0.25)] border border-[#EEE]"
          >
            <h2 className="font-playfair text-[28px] font-semibold text-black">
              Send us a message
            </h2>

          <label className="block mt-8 font-playfair text-[20px]  text-black" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className={`${inputClass} mt-2 h-14.5`}
            />

            <label className="block mt-6 font-playfair text-[20px text-black" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className={`${inputClass} mt-2 h-14.5`}
            />

            <label className="block mt-6 font-playfair text-[20px] text-black" htmlFor="phone">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              className={`${inputClass} mt-2 h-14.5`}
            />

            <label className="block mt-6 font-playfair text-[20px] text-black" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              value={form.message}
              onChange={handleChange}
              className={`${inputClass} mt-2 h-35 py-3 resize-none`}
            />

            <button
              type="submit"
              className="mt-10 w-full h-12 rounded-md bg-linear-to-r from-[#8E1616] to-[#C34B4B] font-playfair text-lg text-white cursor-pointer hover:opacity-90 transition"
            >
              Send Message
            </button>

            {sent && (
              <p className="mt-4 text-center font-lato text-sm text-green-600">
                Thank you! Your message has been sent.
              </p>
            )}
          </form>
        </div>
      </section>

    


    </>
  );
}