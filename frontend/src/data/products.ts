/**
 * Catálogo de productos profesionales utilizados en el salón.
 * Imágenes en src/assets/productos/
 */
import avvynaTratamientos from "@/assets/productos/avvyna-tratamientos.jpg";
import avvynaSprays from "@/assets/productos/avvyna-sprays.jpg";
import avvynaPigmentos from "@/assets/productos/avvyna-pigmentos.jpg";
import avvynaAnqoos from "@/assets/productos/avvyna-anqoos.jpg";
import elBarbaro from "@/assets/productos/el-barbaro.jpg";
import pravanaTintes from "@/assets/productos/pravana-tintes.jpg";
import tecItalyHidratacion from "@/assets/productos/tec-italy-hidratacion.jpg";
import tecItalyAceite from "@/assets/productos/tec-italy-aceite.jpg";
import tecItalySilkSystem from "@/assets/productos/tec-italy-silk-system.jpg";

export type ProductBrand = "avvyna" | "pravana" | "tec-italy" | "el-barbaro";

export type SalonProduct = {
  id: string;
  brand: ProductBrand;
  brandLabel: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
};

export const productBrands: { id: ProductBrand | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "avvyna", label: "AVYNA" },
  { id: "pravana", label: "Pravana" },
  { id: "tec-italy", label: "Tec Italy" },
  { id: "el-barbaro", label: "El Bárbaro" },
];

export const salonProducts: SalonProduct[] = [
  {
    id: "avvyna-tratamientos",
    brand: "avvyna",
    brandLabel: "AVYNA",
    title: "Línea de Tratamientos Profesionales",
    description:
      "Mascarillas, shampoos y reconstructor platino con queratina vegetal para reparar, nutrir y devolver brillo de salón.",
    highlights: ["Ricostruttore Platino", "Maschera di Argan", "Maschera hialurónico"],
    image: avvynaTratamientos,
  },
  {
    id: "avvyna-sprays",
    brand: "avvyna",
    brandLabel: "AVYNA",
    title: "Sprays & Tratamientos Bifásicos",
    description:
      "Fórmulas ligeras de acabado inmediato: alisado, hidratación y protección con aceite de argán, goji e ácido hialurónico.",
    highlights: ["Liss di Lino", "Bifásico di Argan", "Bifásico hialurónico"],
    image: avvynaSprays,
  },
  {
    id: "avvyna-pigmentos",
    brand: "avvyna",
    brandLabel: "AVYNA",
    title: "Pigmentos de Color & Reconstrucción",
    description:
      "Mascarillas pigmentadas para matizar y personalizar tonos, junto con tratamientos reconstructor de uso profesional.",
    highlights: ["Pigmento Marrone", "Pigmento Blu", "Pigmento Acciaio"],
    image: avvynaPigmentos,
  },
  {
    id: "avvyna-anqoos",
    brand: "avvyna",
    brandLabel: "AVYNA · Anqoos",
    title: "Hidratación & Cabello Rizado",
    description:
      "Tratamientos con colágeno, keratina y extractos naturales para rizos definidos, suaves y con movimiento.",
    highlights: ["Maschera hialurónico", "Mask Avo Curly", "Colágeno & Keratina"],
    image: avvynaAnqoos,
  },
  {
    id: "pravana-tintes",
    brand: "pravana",
    brandLabel: "Pravana",
    title: "Tintes Pravana",
    description:
      "Color profesional de alta fidelidad para lograr tonos intensos, luminosos y de larga duración, con sistemas de cuidado que protegen la fibra capilar.",
    highlights: ["Color profesional", "Perfect Blonde", "Intense Therapy"],
    image: pravanaTintes,
  },
  {
    id: "tec-italy-hidratacion",
    brand: "tec-italy",
    brandLabel: "Tec Italy",
    title: "Hidratación Profunda",
    description:
      "Tratamientos de hidratación profunda para cabellos procesados: revitalizan, sellan y aportan brillo sin resecar la hebra.",
    highlights: ["Balsami Presto", "Silk System Shine", "Gellini Styling"],
    image: tecItalyHidratacion,
  },
  {
    id: "tec-italy-aceite",
    brand: "tec-italy",
    brandLabel: "Tec Italy",
    title: "Essential Oil Treatment",
    description:
      "Aceite concentrado con argán, macadamia y buriti para finalizar, nutrir y dar luminosidad a cabellos tratados o dañados.",
    highlights: ["Argan Oil", "Macadamia Oil", "Buriti Oil"],
    image: tecItalyAceite,
  },
  {
    id: "tec-italy-silk-system",
    brand: "tec-italy",
    brandLabel: "Tec Italy",
    title: "Silk System Shine Styling",
    description:
      "Serum leave-in que aporta brillo, suavidad y acabado sedoso; ideal para finalizar peinados en cabellos tratados o con frizz.",
    highlights: ["Brillo y suavidad", "Leave-in", "Animal test-free"],
    image: tecItalySilkSystem,
  },
  {
    id: "el-barbaro",
    brand: "el-barbaro",
    brandLabel: "El Bárbaro",
    title: "Cuidado Masculino Premium",
    description:
      "Productos especializados para cabello y barba: fortalecimiento, acabado mate y ritual de afeitado con ingredientes naturales.",
    highlights: ["Shampoo Fortalecedor", "Aceite para Barba", "Cera Mate"],
    image: elBarbaro,
  },
];
