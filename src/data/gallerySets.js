// صور جاليري جاهزة للاستخدام في صفحات المشاريع
//
// كل فولدر في src/assets/properties/gallery/u01 … u22 فيه 5 صور:
// 01-living / 02-kitchen / 03-bedroom / 04-bathroom / 05-exterior
// عايز تغيّر صورة؟ استبدل الملف بنفس الاسم.
const modules = import.meta.glob("../assets/properties/gallery/*/*.jpg", {
  eager: true,
  import: "default",
});

const BY_UNIT = {};
for (const [path, src] of Object.entries(modules)) {
  const match = path.match(/\/gallery\/u(\d+)\//);
  if (!match) continue;
  (BY_UNIT[Number(match[1])] ||= []).push(src);
}

// الوحدات اللي فيها صورة بحر كخامس صورة (Hacienda Bay / Marassi / IL Monte Galala)
export const SEA_UNITS = [3, 7, 22];

// باقي الوحدات
export const INLAND_UNITS = [
  1, 2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
];

export const isCoastal = (location = "") =>
  /north coast|ras el hekma|ain sokhna|sidi|galala|marassi|d-bay/i.test(location);

// يرجع 5 صور لوحدة معيّنة (أو [] لو الفولدر مش موجود)
export const galleryFor = (unitId) => BY_UNIT[unitId] || [];

// يختار مجموعة صور مناسبة لكل مشروع بشكل ثابت (نفس المشروع = نفس الصور)
export const pickSet = (seed, coastal = false) => {
  const pool = coastal ? SEA_UNITS : INLAND_UNITS;
  return pool[Math.abs(seed) % pool.length];
};

// جاليري كامل: صورة الكارت (الكبيرة) + 5 صور صغيرة
export const buildGallery = (cover, seed, location) => [
  ...(cover ? [cover] : []),
  ...galleryFor(pickSet(seed, isCoastal(location))),
];
