export default function ErrorMessage({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="font-lato text-[#8E1616]">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-8 py-2 rounded-lg border border-[#8E1616] font-lato text-sm text-[#8E1616] cursor-pointer transition hover:bg-[#8E1616] hover:text-white"
        >
          Try again
        </button>
      )}
    </div>
  );
}