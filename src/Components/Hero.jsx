import { Link } from 'react-router-dom'
import facebook from '../assets/icons/facebook.svg'
import x from '../assets/icons/x.svg'
import instagram from '../assets/icons/instagram.svg'
import tiktok from '../assets/icons/tiktok.svg'

const socials = [
  { name: 'Facebook', icon: facebook, to: '/facebook' },
  { name: 'X', icon: x, to: '/x' },
  { name: 'Instagram', icon: instagram, to: '/instagram' },
  { name: 'TikTok', icon: tiktok, to: '/tiktok' },
]

export default function Hero({
  image,
  title,
  description,
  showSocials = false,
  buttonText,
  onButtonClick,
}) {
  return (
    <section
      className="relative w-full md:pl-9.25 flex flex-col min-h-[calc(100dvh-70px)] md:min-h-[calc(100dvh-105px)] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${image})` }}
    >
     

      <div
        className={`
          relative z-10 flex-1 flex flex-col items-center justify-center
          gap-4 sm:gap-6 text-center
          py-10
          pl-[max(1rem,env(safe-area-inset-left))]
          pr-[max(1rem,env(safe-area-inset-right))]
          sm:px-8
          ${showSocials ? 'md:pl-24 md:pr-8' : ''}
        `}
      >
        <h1 className="max-w-xl break-words font-playfair font-bold text-white text-[clamp(1.75rem,1.2rem+3vw,3rem)] leading-tight">
          {title}
        </h1>

        <p className="max-w-247 break-words font-lato text-white text-[clamp(0.95rem,0.85rem+0.6vw,1.25rem)] leading-relaxed">
          {description}
        </p>

        {buttonText && (
          <button
            onClick={onButtonClick}
            className="w-full max-w-64 h-12 mt-2 sm:mt-4 font-lato text-white rounded-[5px] bg-linear-to-r from-[#8E1616] to-[#C34B4B] cursor-pointer"
          >
            {buttonText}
          </button>
        )}

      
        {showSocials && (
          <div className="mt-4 flex md:hidden flex-row flex-wrap justify-center gap-4">
            {socials.map(({ name, icon, to }) => (
              <SocialLink key={name} name={name} icon={icon} to={to} />
            ))}
          </div>
        )}
      </div>

      {showSocials && (
        <div className="hidden md:flex absolute z-20 left-6 lg:left-9 top-1/2 -translate-y-1/2 flex-col gap-6 lg:gap-9">
          {socials.map(({ name, icon, to }) => (
            <SocialLink key={name} name={name} icon={icon} to={to} />
          ))}
        </div>
      )}
    </section>
  )
}

function SocialLink({ name, icon, to }) {
  return (
    <Link
      to={to}
      aria-label={name}
      className="w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-full border-2 lg:border-3 border-white flex items-center justify-center hover:bg-white/20 transition"
    >
      <img src={icon} alt="" className="w-5 h-5 lg:w-7 lg:h-7" />
    </Link>
  )
}