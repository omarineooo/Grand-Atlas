export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20">
      <div className="w-10 h-10 border-4 border-[#CEC7C7] border-t-[#8E1616] rounded-full animate-spin" />
      <p className="font-lato text-sm text-[#847D7D]">{text}</p>
    </div>
  );
}