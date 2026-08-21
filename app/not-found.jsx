import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="flex min-h-[70vh] items-center justify-center bg-[#FCFAFB] px-5"
    >
      <div className="text-center">
        <p className="text-sm font-bold text-[#D96C8A]">۴۰۴</p>

        <h1 className="mt-3 text-3xl font-black text-[#111111]">
          صفحه پیدا نشد
        </h1>

        <p className="mt-4 text-[#444444]">
          این آدرس در فروشگاه دافولی وجود ندارد.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#D96C8A] px-6 py-3 font-bold text-white transition hover:bg-[#c85c7a]"
        >
          <ArrowRight size={18} />
          بازگشت به خانه
        </Link>
      </div>
    </main>
  );
}
