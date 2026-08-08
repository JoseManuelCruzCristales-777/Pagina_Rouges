/**
 * Catálogo de productos profesionales utilizados en el salón.
 * Imágenes en src/assets/productos/
 */
import avvynaTratamientos from "@/assets/productos/avvyna-tratamientos.jpg";
import avvynaSprays from "@/assets/productos/avvyna-sprays.jpg";
import avvynaPigmentos from "@/assets/productos/avvyna-pigmentos.jpg";
import avvynaAnqoos from "@/assets/productos/avvyna-anqoos.jpg";
import ilSaloneAvvyna from "@/assets/productos/il-salone-avvyna.jpg";
import elBarbaro from "@/assets/productos/el-barbaro.jpg";

export type ProductBrand = "avvyna" | "il-salone" | "el-barbaro";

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
  { id: "il-salone", label: "Il Salone Milano" },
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
    id: "il-salone-avvyna",
    brand: "il-salone",
    brandLabel: "Il Salone Milano",
    title: "Colección Bond Rebuilder",
    description:
      "Línea legendaria de Alfaparf Group: aceite, mascarilla y shampoo que reconstruyen la fibra capilar desde el interior.",
    highlights: ["Olio Bond Rebuilder", "Maschera Bond", "Shampoo Bond"],
    image: ilSaloneAvvyna,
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
