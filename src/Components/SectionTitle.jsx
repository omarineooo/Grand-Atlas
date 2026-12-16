export default function SectionTitle({ title, lineWidth = "w-41" }) {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-center text-[32px] font-semibold font-playfair text-black">
        {title}
      </h2>

      <div className={`${lineWidth} h-1.5 mt-2 rounded-[2px] bg-[#C34B4B]`}></div>
    </div>
  )
}