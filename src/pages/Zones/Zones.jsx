import Hero from '../../Components/Hero'
import heroZones from '../../assets/heroZones.webp'
import one from "../../assets/zonesImg/1.webp"
import two from "../../assets/zonesImg/2.webp"
import three from "../../assets/zonesImg/3.webp"
import four from "../../assets/zonesImg/4.webp"
import { Link } from "react-router-dom";


export default function Zones() {
  return (
    <div>
    <Hero
      image={heroZones}
      title="Destinations Defined by Distinction"
      description="From the quiet pulse of the shoreline to the vibrant energy of the metropolitan center,
       explore our guide to the neighborhoods that mirror your ambition and your aesthetic."
      showSocials
    />
   <section className="w-full px-9.25 mt-21.75 mb-21.5 flex flex-col gap-8">

  <div className="flex flex-wrap gap-5">
    <img src={one} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
    <img src={two} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
    <img src={three} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
    <img src={four} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
  </div>


  <div className="flex flex-wrap gap-5">
    <img src={one} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
    <img src={two} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
    <img src={three} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
    <img src={four} alt="" className="flex-1 min-w-[200px] h-[200px] object-cover rounded-lg  shadow-[0_2px_10px_rgba(0,0,0,0.18)]" />
  </div>
  
  <div className="flex justify-center mt-6">
  <Link
    to="/zones/projects"
    className="w-64.5 h-11.75 flex items-center justify-center rounded-lg bg-linear-to-r from-[#8E1616] to-[#C34B4B] font-lato text-white cursor-pointer hover:opacity-90 transition"
  >
    Go Zone Projects
  </Link>
</div>
</section>
    </div>
  )
  
}