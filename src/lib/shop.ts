// Placeholder catalog data. Real products, photos, and pricing to replace this file.
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "product-1",
    name: "Product Name 1",
    category: "Системи теплоізоляції",
    price: 450,
    unit: "м²",
    description: "Опис товару буде додано найближчим часом. Тут з'явиться детальна інформація про склад, товщину та застосування.",
  },
  {
    id: "product-2",
    name: "Placeholder Material",
    category: "Системи теплоізоляції",
    price: 620,
    unit: "м²",
    description: "Опис товару буде додано найближчим часом. Тут з'явиться детальна інформація про склад, товщину та застосування.",
  },
  {
    id: "product-3",
    name: "Sample Product 3",
    category: "Шпаклівки",
    price: 380,
    unit: "уп.",
    description: "Опис товару буде додано найближчим часом. Тут з'явиться інформація про призначення, витрату та спосіб застосування.",
  },
  {
    id: "product-4",
    name: "Demo Item 4",
    category: "Штукатурки",
    price: 990,
    unit: "шт",
    description: "Опис товару буде додано найближчим часом. Тут з'явиться інформація про фактуру, колір та витрату матеріалу.",
  },
  {
    id: "product-5",
    name: "Product Name 5",
    category: "Ґрунтовки",
    price: 275,
    unit: "м²",
    description: "Опис товару буде додано найближчим часом. Тут з'явиться інформація про призначення та сумісні поверхні.",
  },
  {
    id: "product-6",
    name: "Placeholder Material 6",
    category: "Штукатурки",
    price: 540,
    unit: "уп.",
    description: "Опис товару буде додано найближчим часом. Тут з'явиться інформація про фактуру, колір та витрату матеріалу.",
  },
];
