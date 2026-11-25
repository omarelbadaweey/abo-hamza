export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#f7f4ec]">
      <div className="flex gap-2">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="h-3 w-3 animate-bounce rounded-full bg-[#c9a227]"
            style={{ animationDelay: `${index * 0.12}s` }}
          />
        ))}
      </div>
      <p className="text-sm font-bold text-[#6c7c72]">جارٍ تحميل الأسعار...</p>
    </div>
  );
}
