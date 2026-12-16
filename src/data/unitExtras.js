// تفاصيل إضافية لكل وحدة (بالـ id)
//
// صور الجاليري بتتقرأ أوتوماتيك من src/assets/properties/gallery/u01 … u22
// كل فولدر فيه 5 صور: 01-living / 02-kitchen / 03-bedroom / 04-bathroom / 05-exterior
// عايز تغيّر صورة؟ استبدل الملف بنفس الاسم. عايز تشيل جاليري وحدة؟ امسح الفولدر بتاعها.
const galleryModules = import.meta.glob("../assets/properties/gallery/*/*.jpg", {
  eager: true,
  import: "default",
});

const GALLERY = {};
for (const [path, src] of Object.entries(galleryModules)) {
  const match = path.match(/\/gallery\/u(\d+)\//);
  if (!match) continue;
  const id = Number(match[1]);
  (GALLERY[id] ||= []).push(src);
}

const EXTRAS = {
  1:  { plot: 210,  living: 165, livingRooms: 1, wc: 1, parking: "1, covered",  images: GALLERY[1],
        overview: "Set in the heart of Palm Hills New Cairo, this modern apartment offers bright, well-planned living spaces and a quiet balcony overlooking landscaped greens. Residents enjoy clubs, trails and 24/7 security, all minutes from the Ring Road." },
  2:  { plot: 750,  living: 520, livingRooms: 3, wc: 2, parking: "4, covered",  images: GALLERY[2],
        overview: "A standalone villa in Palm Hills New Cairo with generous living areas, a private garden and room for a pool. Designed for families who want privacy, space and a premium gated community." },
  3:  { plot: 110,  living: 110, livingRooms: 1, wc: 1, parking: "1, open",     images: GALLERY[3],
        overview: "A relaxed seaside chalet at Hacienda Bay with a terrace facing the Mediterranean. Ideal as a summer retreat steps from the beach and the marina." },
  4:  { plot: 320,  living: 260, livingRooms: 2, wc: 1, parking: "2, covered",  images: GALLERY[4],
        overview: "A spacious townhouse in Badya, 6th of October, surrounded by green spaces and community facilities. A great fit for families looking for a calm, self-contained neighborhood." },
  5:  { plot: 120,  living: 120, livingRooms: 1, wc: 1, parking: "1, covered",  images: GALLERY[5],
        overview: "An elegant apartment in Uptown Cairo on the Mokattam heights, with open city views and cooler air. Close to major roads and surrounded by lush landscaping." },
  6:  { plot: 420,  living: 350, livingRooms: 2, wc: 1, parking: "2, covered",  images: GALLERY[6],
        overview: "A refined twin house in Mivida with wide, light-filled interiors and a private garden. Mivida's lakes, parks and boulevards give the community a resort feel." },
  7:  { plot: 520,  living: 380, livingRooms: 2, wc: 2, parking: "3, covered",  images: GALLERY[7],
        overview: "A luxury villa in Marassi on the North Coast, built around sea views and outdoor living. Direct access to the beach, marina and golf makes it a true coastal lifestyle home." },
  8:  { plot: 150,  living: 150, livingRooms: 1, wc: 1, parking: "1, covered",  images: GALLERY[8],
        overview: "A smart, modern apartment in Mountain View iCity with efficient layouts and plenty of natural light. Parks, cycling paths and a lively community center are right at your door." },
  9:  { plot: 260,  living: 210, livingRooms: 2, wc: 1, parking: "2, covered",  images: GALLERY[9],
        overview: "A comfortable townhouse in Chill Out Park with a private garden and open green surroundings. Built for relaxed family living with clubs and recreation nearby." },
  10: { plot: 190,  living: 190, livingRooms: 2, wc: 1, parking: "2, covered",  images: GALLERY[10],
        overview: "A spacious apartment in Hyde Park New Cairo with high-quality finishes and wide terraces. The community is known for its central park, schools and shopping." },
  11: { plot: 280,  living: 280, livingRooms: 2, wc: 2, parking: "2, covered",  images: GALLERY[11],
        overview: "A generous duplex in Hyde Park New Cairo with double-height spaces and a private roof terrace. A premium choice for families who want room to grow." },
  12: { plot: 125,  living: 125, livingRooms: 1, wc: 1, parking: "1, covered",  images: GALLERY[12],
        overview: "A practical, well-designed apartment in SODIC East, New Heliopolis, close to the airport and major highways. Calm streets, open spaces and modern amenities." },
  13: { plot: 600,  living: 450, livingRooms: 3, wc: 2, parking: "3, covered",  images: GALLERY[13],
        overview: "A striking villa in Villette with a contemporary design, large garden and expansive living areas. Villette's boulevards and parks create a polished, family-friendly setting." },
  14: { plot: 130,  living: 130, livingRooms: 1, wc: 1, parking: "1, covered",  images: GALLERY[14],
        overview: "A bright apartment in Westown, Sheikh Zayed, minutes from the city's cafes, shops and business hubs. A walkable, lively address with a modern feel." },
  15: { plot: 160,  living: 160, livingRooms: 1, wc: 1, parking: "2, covered",  images: GALLERY[15],
        overview: "A sleek apartment in ZED East with floor-to-ceiling glazing and a modern layout. Part of a mixed-use community with dining, retail and green walkways." },
  16: { plot: 420,  living: 330, livingRooms: 2, wc: 2, parking: "2, covered",  images: GALLERY[16],
        overview: "A spacious villa in Solana West, Sheikh Zayed, with a private garden and calm, tree-lined streets. Designed for families who value space and privacy." },
  17: { plot: 140,  living: 140, livingRooms: 1, wc: 1, parking: "1, open",     images: GALLERY[17],
        overview: "A practical apartment in Madinaty, a complete city with schools, hospitals, malls and clubs. A great value choice for families who want everything within reach." },
  18: { plot: 400,  living: 300, livingRooms: 2, wc: 2, parking: "2, covered",  images: GALLERY[18],
        overview: "A roomy villa in Madinaty with a private garden and easy access to the city's services and green parks. Comfortable, secure and well connected." },
  19: { plot: 155,  living: 155, livingRooms: 1, wc: 1, parking: "1, covered",  images: GALLERY[19],
        overview: "A contemporary apartment in Taj City close to the airport and Suez Road. Wide streets, landscaped areas and modern facilities make daily life easy." },
  20: { plot: 290,  living: 240, livingRooms: 2, wc: 1, parking: "2, covered",  images: GALLERY[20],
        overview: "A well-planned townhouse in Sarai with a private garden and generous bedrooms. Sarai's lagoons and parks give it a calm, resort-like atmosphere." },
  21: { plot: 118,  living: 118, livingRooms: 1, wc: 1, parking: "1, covered",  images: GALLERY[21],
        overview: "A fresh apartment in Bloomfields, Mostakbal City, in one of the fastest-growing areas of East Cairo. Great for buyers looking for modern living at an accessible price." },
  22: { plot: 105,  living: 105, livingRooms: 1, wc: 1, parking: "1, open",     images: GALLERY[22],
        overview: "A sea-view chalet in IL Monte Galala on the Ain Sokhna mountain, with a terrace overlooking the Red Sea. A perfect weekend getaway close to Cairo." },
};

export const UNIT_EXTRAS = EXTRAS;

export const DEFAULT_EXTRAS = {
  plot: null, living: null, livingRooms: 1, wc: 1, parking: "1",
  images: [], overview: "",
};