import CategoryPage from "../components/CategoryPage";
import { catalog } from "../data/catalog";

export const metadata = {
  title: "أسعار الأكواب الورقية والبولات",
  description:
    "قائمة أسعار الأكواب الورقية وبولات الآيس كريم والشوربة والفشار لعام 2027 بأسعار الكرتونة و10 و25 كرتونة.",
};

export default function PaperPage() {
  return <CategoryPage category={catalog.paper} />;
}
