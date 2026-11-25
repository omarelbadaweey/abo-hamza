import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-5 text-center">
      <h1 className="text-6xl font-black text-[#c9a227]">404</h1>
      <p className="text-xl font-bold text-[#12352d]">الصفحة غير موجودة</p>
      <p className="text-[#6c7c72]">يمكنك العودة للرئيسية وتصفح قائمة الأسعار.</p>
      <Link
        href="/"
        className="rounded-xl bg-[#12352d] px-6 py-3 font-bold text-white"
      >
        الرئيسية
      </Link>
    </main>
  );
}
