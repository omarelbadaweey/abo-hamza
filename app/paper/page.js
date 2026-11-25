import CategoryPage from "../components/CategoryPage";
import { catalog } from "../data/catalog";

export const metadata = {
  title: "أسعار الأكواب الكرتونية",
  description:
    "قائمة أسعار الأكواب الكرتونية لعام 2026: سادة، طباعة خاصة، طباعة مباشرة، دبل وول سلوفان وتقفيل أولتراسونيك.",
};

export default function PaperPage() {
  return <CategoryPage category={catalog.paper} />;
}
