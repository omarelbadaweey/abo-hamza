import CategoryPage from "../components/CategoryPage";
import { catalog } from "../data/catalog";

export const metadata = {
  title: "أسعار مستلزمات التغليف",
  description:
    "أسعار الستلير والشاليموه والمناديل والكوستر والهولدر والسكر لعام 2026 مع أقل الكميات وتكلفة تجهيز الطباعة.",
};

export default function ExtrasPage() {
  return <CategoryPage category={catalog.extras} />;
}
