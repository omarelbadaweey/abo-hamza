import CategoryPage from "../components/CategoryPage";
import { catalog } from "../data/catalog";

export const metadata = {
  title: "أسعار الأكواب البلاستيكية",
  description:
    "قائمة أسعار الأكواب البلاستيكية والأغطية والكانزات لعام 2026 بجميع المقاسات والألوان.",
};

export default function PlasticPage() {
  return <CategoryPage category={catalog.plastic} />;
}
