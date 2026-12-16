import { buildGallery, isCoastal } from "./gallerySets";

// بيانات المطورين ومشاريعهم
// الصور: assets/properties/dev-01..09 (صورة كارت المطور) و dev-project-01..44 (صور المشاريع)
// ملاحظة: أسماء المطورين والمشاريع حقيقية، أما الأرقام (عدد الوحدات/الجيم/المساحة)
// فهي أرقام تقريبية للعرض فقط.

const cardImages = import.meta.glob("../assets/properties/dev-0*.jpg", {
  eager: true,
  import: "default",
});
const projectImages = import.meta.glob("../assets/properties/dev-project-*.jpg", {
  eager: true,
  import: "default",
});

const cardImg = (i) =>
  cardImages[`../assets/properties/dev-${String(i).padStart(2, "0")}.jpg`];

let projectIndex = 0;
const projectImg = () =>
  projectImages[
    `../assets/properties/dev-project-${String(++projectIndex).padStart(2, "0")}.jpg`
  ];

// أول جملة من الوصف تظهر في الكارت، والوصف كامل في صفحة المشروع
const short = (text) => `${text.split(". ")[0]}.`;

const p = (title, location, units, gyms, area, overview) => ({
  title,
  location,
  units,
  gyms,
  area,
  overview,
  desc: short(overview),
  ref: `GA-${1000 + projectIndex + 1}`,
  img: projectImg(),
});

export const DEFAULT_PROJECT_EXTRAS = {
  images: [],
  plot: 15000,
  living: 9000,
  lakes: 2,
  playgrounds: 3,
  schools: 2,
  location: "New Cairo",
  ref: "GA-0001",
  overview: "",
};

const developersData = [
  {
    slug: "palm-hills",
    name: "Palm Hills Developments",
    dev: "Palm Hills Developments",
    area: "New Cairo",
    img: cardImg(1),
    logo: "",
    projects: [
      p(
        "Palm Hills New Cairo",
        "New Cairo",
        3800,
        6,
        "1,600 acres",
        "Palm Hills' flagship community in New Cairo, built around landscaped greens, a club and a retail spine. Apartments, duplexes and villas share wide streets and 24/7 security, minutes from the Ring Road."
      ),
      p(
        "Badya",
        "6th of October",
        12000,
        9,
        "3,000 acres",
        "Badya is Palm Hills' largest city, spread over 3,000 acres in the heart of 6th of October. It mixes residential districts with schools, a university and a business park, linked to East and West Cairo by the new corridors."
      ),
      p(
        "97 Hills",
        "New Cairo",
        1400,
        4,
        "220 acres",
        "A hillside community in New Cairo with terraced villas and apartments looking over open green. Quiet streets, a central park and a short drive to the Ring Road."
      ),
      p(
        "Village Gate",
        "Sheikh Zayed",
        2100,
        5,
        "300 acres",
        "Palm Hills' Sheikh Zayed address: a gated community of apartments and townhouses around a club and a retail plaza. Direct access from the 26th of July Corridor."
      ),
      p(
        "Hacienda Ras El Hekma",
        "North Coast",
        900,
        3,
        "450 acres",
        "A beachfront Hacienda at Ras El Hekma, with chalets and villas stepping down to the water. Pools, lagoons and a beach club anchor the summer season."
      ),
    ],
  },
  {
    slug: "emaar-misr",
    name: "Emaar Misr",
    dev: "Emaar Misr for Development",
    area: "New Cairo",
    img: cardImg(2),
    logo: "",
    projects: [
      p(
        "Mivida",
        "New Cairo",
        5000,
        8,
        "890 acres",
        "Mivida is Emaar Misr's lakeside community in New Cairo, organised around a central park, a business park and international schools. Wide boulevards and man-made lakes give it the feel of a city built around green."
      ),
      p(
        "Uptown Cairo",
        "Mokattam",
        4200,
        7,
        "1,000 acres",
        "Built on the Mokattam heights, Uptown Cairo looks over the whole city from a cooler, greener plateau. Villas and apartments sit beside a golf course, a club and a retail district."
      ),
      p(
        "Marassi",
        "North Coast",
        6000,
        9,
        "1,500 acres",
        "Emaar's coastal destination at Sidi Abdel Rahman, with white-sand beaches, a marina and a championship golf course. Every home is planned around sea views and outdoor living."
      ),
      p(
        "Cairo Gate",
        "Sheikh Zayed",
        3200,
        6,
        "290 acres",
        "A gated community at the entrance of Sheikh Zayed, with apartments and villas around a central park. Close to the 26th of July Corridor and the city's business hubs."
      ),
      p(
        "Belle Vie",
        "Sheikh Zayed",
        1800,
        4,
        "500 acres",
        "Belle Vie brings a resort layout to West Cairo: low-rise homes, lagoons and long green walkways. Designed for families who want space without leaving the city."
      ),
    ],
  },
  {
    slug: "mountain-view",
    name: "Mountain View",
    dev: "Mountain View Developments",
    area: "New Cairo",
    img: cardImg(3),
    logo: "",
    projects: [
      p(
        "iCity New Cairo",
        "New Cairo",
        3500,
        5,
        "500 acres",
        "iCity is Mountain View's smart community in the Fifth Settlement, built so cars run below and people walk above. A giant central park and a club sit at its heart."
      ),
      p(
        "iCity October",
        "6th of October",
        2600,
        4,
        "300 acres",
        "The West Cairo edition of iCity, bringing the same raised pedestrian streets to 6th of October. Parks, cycle paths and community facilities run through the whole site."
      ),
      p(
        "Chillout Park",
        "6th of October",
        1900,
        3,
        "170 acres",
        "A relaxed family community in 6th of October with private gardens and open green surroundings. Clubs and recreation sit within walking distance."
      ),
      p(
        "Aliva",
        "Mostakbal City",
        3000,
        5,
        "600 acres",
        "Aliva is Mountain View's newest city in Mostakbal City, planned around experiences rather than plots. Parks, plazas and a walkable spine connect the residential districts."
      ),
      p(
        "Kingsway",
        "Sheikh Zayed",
        1500,
        3,
        "200 acres",
        "A polo-club inspired community in Sheikh Zayed, with one-storey villas and wide green avenues. Quiet, low-rise and built around equestrian facilities."
      ),
    ],
  },
  {
    slug: "sodic",
    name: "SODIC",
    dev: "Six of October Development & Investment",
    area: "New Cairo",
    img: cardImg(4),
    logo: "",
    projects: [
      p(
        "Villette",
        "New Cairo",
        2400,
        5,
        "370 acres",
        "SODIC's signature development in New Cairo, with contemporary villas and apartments along tree-lined boulevards. Parks and a central plaza hold the neighbourhood together."
      ),
      p(
        "Allegria",
        "Sheikh Zayed",
        3000,
        6,
        "1,200 acres",
        "Allegria is built around a golf course in West Cairo, with villas set back from wide fairways. A clubhouse, sports facilities and schools serve the whole community."
      ),
      p(
        "Westown",
        "Sheikh Zayed",
        2200,
        4,
        "450 acres",
        "A walkable district in Sheikh Zayed with apartments above retail streets. Offices, cafes and schools sit inside the same grid, so most errands happen on foot."
      ),
      p(
        "Forty West",
        "Sheikh Zayed",
        1200,
        3,
        "60 acres",
        "A mixed-use complex of finished apartments and offices at the entrance of Sheikh Zayed. Its plaza is one of the busiest retail addresses in West Cairo."
      ),
      p(
        "Eastown",
        "New Cairo",
        2000,
        4,
        "190 acres",
        "SODIC's East Cairo community, with apartments and villas around a retail and business district. Positioned on the Ring Road, close to the American University in Cairo."
      ),
    ],
  },
  {
    slug: "hyde-park",
    name: "Hyde Park Developments",
    dev: "Hyde Park Developments",
    area: "New Cairo",
    img: cardImg(5),
    logo: "",
    projects: [
      p(
        "Hyde Park New Cairo",
        "New Cairo",
        6000,
        10,
        "1,500 acres",
        "Hyde Park's main community in New Cairo, spread over six million square metres of parks, lakes and residential districts. A central park, schools and a business district serve the whole city."
      ),
      p(
        "Hyde Park Central",
        "New Cairo",
        2500,
        5,
        "220 acres",
        "A denser, more urban part of Hyde Park opposite the Ring Road, with apartments and duplexes around a landscaped spine. Shops and offices sit on the ground floors."
      ),
      p(
        "One Hyde Park",
        "New Cairo",
        1800,
        4,
        "150 acres",
        "A newer phase built around serviced apartments and a private club. Designed for buyers who want hotel-level facilities inside a gated community."
      ),
      p(
        "Tawny",
        "6th of October",
        2200,
        4,
        "260 acres",
        "Hyde Park's West Cairo community, with villas and townhouses around open parks. A calmer, greener alternative to the New Cairo side."
      ),
      p(
        "Hyde Park North Coast",
        "North Coast",
        1400,
        3,
        "300 acres",
        "A coastal extension of the Hyde Park brand, with chalets, pools and a private beach. Built for long summer stays rather than weekend visits."
      ),
    ],
  },
  {
    slug: "tmg",
    name: "Talaat Moustafa Group",
    dev: "Talaat Moustafa Group Holding",
    area: "New Cairo",
    img: cardImg(6),
    logo: "",
    projects: [
      p(
        "Madinaty",
        "New Cairo",
        120000,
        40,
        "8,000 acres",
        "Madinaty is a complete city east of Cairo with schools, hospitals, malls, clubs and parks inside one master plan. Its neighbourhoods are organised around green spines and a full service network."
      ),
      p(
        "Al Rehab City",
        "New Cairo",
        65000,
        25,
        "3,000 acres",
        "One of Egypt's first fully planned cities, with residential districts, a commercial core and its own utilities. Al Rehab set the template TMG later scaled at Madinaty."
      ),
      p(
        "Celia",
        "New Administrative Capital",
        20000,
        12,
        "500 acres",
        "TMG's address in the New Administrative Capital, with apartments and villas around a central park. Positioned close to the government district and the Green River."
      ),
      p(
        "San Stefano",
        "Alexandria",
        1200,
        4,
        "40 acres",
        "A landmark address on the Alexandria corniche, combining residences with a hotel and retail. Sea views and a walkable waterfront define the scheme."
      ),
      p(
        "Eden Al Rehab",
        "New Cairo",
        3500,
        6,
        "180 acres",
        "A serviced luxury district inside Al Rehab, with hotel-style management and private gardens. Aimed at buyers who want city services without the city noise."
      ),
    ],
  },
  {
    slug: "ora-developers",
    name: "Ora Developers",
    dev: "Ora Developers",
    area: "New Cairo",
    img: cardImg(7),
    logo: "",
    projects: [
      p(
        "ZED East",
        "New Cairo",
        4700,
        8,
        "360 acres",
        "Ora's ZED East sits at the end of South 90th Street, with apartments, villas and townhouses around more than 50% green space. A central park and a retail spine run through the site."
      ),
      p(
        "ZED West",
        "Sheikh Zayed",
        4700,
        8,
        "420 acres",
        "The West Cairo half of the ZED pair, built around a 65-feddan central park. High-rise towers face the park, with villas and townhouses behind them."
      ),
      p(
        "Solana New Zayed",
        "Sheikh Zayed",
        2600,
        5,
        "170 acres",
        "A low-rise community in New Zayed with contemporary villas and townhouses. Landscaped streets and a club keep the density low."
      ),
      p(
        "Solana East",
        "New Cairo",
        1900,
        4,
        "120 acres",
        "The East Cairo edition of Solana, with finished homes and a compact, walkable plan. Close to the New Cairo business districts."
      ),
      p(
        "Silversands",
        "North Coast",
        1100,
        3,
        "250 acres",
        "A North Coast resort by Ora with chalets stepping down to a private beach. Pools, a marina and a beach club serve the summer season."
      ),
    ],
  },
  {
    slug: "madinet-masr",
    name: "Madinet Masr",
    dev: "Madinet Masr for Housing & Development",
    area: "New Cairo",
    img: cardImg(8),
    logo: "",
    projects: [
      p(
        "Taj City",
        "New Cairo",
        9000,
        12,
        "1,000 acres",
        "One of Madinet Masr's largest developments, on Suez Road in New Cairo. It combines apartments, duplexes and villas with schools, a club and a commercial district."
      ),
      p(
        "Sarai",
        "New Cairo",
        7500,
        10,
        "1,350 acres",
        "Sarai spreads over 5.5 million square metres on the Cairo-Suez Road, organised around lagoons and parks. A resort-like layout with a full services core."
      ),
      p(
        "Nasayem",
        "New Cairo",
        2600,
        4,
        "300 acres",
        "A greener, lower-density community in New Cairo with villas and townhouses around open parks. Built for families who want space close to the city."
      ),
      p(
        "Serrano",
        "Mostakbal City",
        3100,
        5,
        "350 acres",
        "Madinet Masr's Mostakbal City project, with contemporary apartments and townhouses around a central green. Positioned in one of East Cairo's fastest-growing districts."
      ),
    ],
  },
  {
    slug: "tatweer-misr",
    name: "Tatweer Misr",
    dev: "Tatweer Misr",
    area: "Ain Sokhna",
    img: cardImg(9),
    logo: "",
    projects: [
      p(
        "IL Monte Galala",
        "Ain Sokhna",
        3000,
        6,
        "1,000 acres",
        "Tatweer Misr's flagship resort climbs the Sokhna mountain, with homes terraced down to the Red Sea. A marina, a beach club and a mountain park sit inside the site."
      ),
      p(
        "Fouka Bay",
        "Ras El Hekma",
        2200,
        5,
        "320 acres",
        "A coastal community on the Mediterranean at Ras El Hekma, built around a bay and a lagoon. Chalets and villas face the water from a raised plateau."
      ),
      p(
        "Bloomfields",
        "Mostakbal City",
        2600,
        5,
        "415 acres",
        "Tatweer Misr's first mixed-use development in Mostakbal City, with residential districts, offices and a retail core. Designed around walkable green streets."
      ),
      p(
        "Rivers",
        "New Zayed",
        2400,
        4,
        "300 acres",
        "A community in New Zayed organised around a water spine, with apartments and villas facing the water. Parks and a club fill the space between districts."
      ),
      p(
        "D-Bay",
        "North Coast",
        1600,
        3,
        "250 acres",
        "A North Coast destination at Kilo 165, fifteen minutes from Sidi Abdel Rahman. Beachfront chalets, pools and a marina for the summer season."
      ),
    ],
  },
];

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// المساحة مكتوبة في الداتا بالأكر، والـ plot بالمتر المربع
const acresOf = (area) => Number(String(area).replace(/[^0-9.]/g, "")) || 120;

// كل مشروع بياخد id (1..5 جوه المطور) و slug للرابط، وجاليري 6 صور،
// وأرقام إضافية مشتقة من عدد الوحدات والمساحة (تقديرية للعرض زي باقي الأرقام)
const normalizeProject = (project, seed, index) => {
  const plot = Math.round((acresOf(project.area) * 4047) / 100) * 100;

  return {
    ...project,
    id: index + 1,
    slug: slugify(project.title),
    plot,
    living: Math.round((plot * 0.42) / 100) * 100,
    lakes: clamp(Math.round(project.units / 4000), 1, 6),
    playgrounds: clamp(Math.round(project.units / 900), 2, 12),
    schools: clamp(Math.round(project.units / 2500), 1, 8),
    images: buildGallery(project.img, seed, project.location),
    coastal: isCoastal(project.location),
  };
};

export const developers = developersData.map((developer, devIndex) => ({
  ...developer,
  projects: developer.projects.map((project, index) =>
    normalizeProject(project, devIndex * 5 + index, index)
  ),
}));
