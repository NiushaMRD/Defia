import Brandss from "@/components/Brandss";

export const metadata = {
  title: "برندها | دیفیا",
  description: "برندهای محبوب و معتبر دیفیا",
};

export default function BrandsPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FCFAFB]"
    >
      <Brandss />
    </main>
  );
}