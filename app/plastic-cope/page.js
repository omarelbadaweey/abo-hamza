import CategoryPage from "../components/CategoryPage";
import { catalog } from "../data/catalog";

export const metadata = {
  title: "أسعار الأكواب البلاستيكية",
  description:
    "قائمة أسعار الأكواب البلاستيكية والكانزات وأغطية الأكواب الكرتون لعام 2027 بجميع المقاسات.",
};

export default function PlasticPage() {
  return <CategoryPage category={catalog.plastic_cope} />;
}
