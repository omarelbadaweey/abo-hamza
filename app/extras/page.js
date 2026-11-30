import CategoryPage from "../components/CategoryPage";
import { catalog } from "../data/catalog";

export const metadata = {
  title: "أسعار مستلزمات التغليف",
  description:
    "أسعار استيكر الخشب المستورد والاستيكر البلاستيك والكوستر لعام 2027 مع أقل كميات الطباعة وتكلفة التجهيز.",
};

export default function ExtrasPage() {
  return <CategoryPage category={catalog.extras} />;
}
