import type { Product } from "../types/product";

export const products: Product[] = [
  {
    "id": "prod-001",
    "name": "Samsung Galaxy A15",
    "slug": "samsung-galaxy-a15",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 85000,
    "coverImage": "/images/products/samsung-galaxy-a15/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-a15/image-1.webp",
      "/images/products/samsung-galaxy-a15/image-2.webp",
      "/images/products/samsung-galaxy-a15/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Samsung",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-02"
  },
  {
    "id": "prod-002",
    "name": "iPhone 13",
    "slug": "iphone-13",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 420000,
    "coverImage": "/images/products/iphone-13/cover.webp",
    "images": [
      "/images/products/iphone-13/image-1.webp",
      "/images/products/iphone-13/image-2.webp",
      "/images/products/iphone-13/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Apple",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-03"
  },
  {
    "id": "prod-003",
    "name": "Redmi Note 13",
    "slug": "redmi-note-13",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 125000,
    "coverImage": "/images/products/redmi-note-13/cover.webp",
    "images": [
      "/images/products/redmi-note-13/image-1.webp",
      "/images/products/redmi-note-13/image-2.webp",
      "/images/products/redmi-note-13/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Xiaomi",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-04"
  },
  {
    "id": "prod-004",
    "name": "Tecno Camon 30",
    "slug": "tecno-camon-30",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 145000,
    "coverImage": "/images/products/tecno-camon-30/cover.webp",
    "images": [
      "/images/products/tecno-camon-30/image-1.webp",
      "/images/products/tecno-camon-30/image-2.webp",
      "/images/products/tecno-camon-30/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Tecno",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-05"
  },
  {
    "id": "prod-005",
    "name": "Infinix Note 40",
    "slug": "infinix-note-40",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 115000,
    "coverImage": "/images/products/infinix-note-40/cover.webp",
    "images": [
      "/images/products/infinix-note-40/image-1.webp",
      "/images/products/infinix-note-40/image-2.webp",
      "/images/products/infinix-note-40/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Infinix",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-06",
    "oldPrice": 128800
  },
  {
    "id": "prod-006",
    "name": "Samsung Galaxy S24",
    "slug": "samsung-galaxy-s24",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 520000,
    "coverImage": "/images/products/samsung-galaxy-s24/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-s24/image-1.webp",
      "/images/products/samsung-galaxy-s24/image-2.webp",
      "/images/products/samsung-galaxy-s24/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Samsung",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-07"
  },
  {
    "id": "prod-007",
    "name": "iPhone 15",
    "slug": "iphone-15",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 590000,
    "coverImage": "/images/products/iphone-15/cover.webp",
    "images": [
      "/images/products/iphone-15/image-1.webp",
      "/images/products/iphone-15/image-2.webp",
      "/images/products/iphone-15/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Apple",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-08"
  },
  {
    "id": "prod-008",
    "name": "Redmi 13C",
    "slug": "redmi-13c",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 78000,
    "coverImage": "/images/products/redmi-13c/cover.webp",
    "images": [
      "/images/products/redmi-13c/image-1.webp",
      "/images/products/redmi-13c/image-2.webp",
      "/images/products/redmi-13c/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Xiaomi",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-09"
  },
  {
    "id": "prod-009",
    "name": "Tecno Spark 20",
    "slug": "tecno-spark-20",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 90000,
    "coverImage": "/images/products/tecno-spark-20/cover.webp",
    "images": [
      "/images/products/tecno-spark-20/image-1.webp",
      "/images/products/tecno-spark-20/image-2.webp",
      "/images/products/tecno-spark-20/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Tecno",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-10"
  },
  {
    "id": "prod-010",
    "name": "Infinix Hot 40",
    "slug": "infinix-hot-40",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 95000,
    "coverImage": "/images/products/infinix-hot-40/cover.webp",
    "images": [
      "/images/products/infinix-hot-40/image-1.webp",
      "/images/products/infinix-hot-40/image-2.webp",
      "/images/products/infinix-hot-40/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Infinix",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-11",
    "oldPrice": 106400
  },
  {
    "id": "prod-011",
    "name": "Samsung Galaxy A25",
    "slug": "samsung-galaxy-a25",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 155000,
    "coverImage": "/images/products/samsung-galaxy-a25/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-a25/image-1.webp",
      "/images/products/samsung-galaxy-a25/image-2.webp",
      "/images/products/samsung-galaxy-a25/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Samsung",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-12"
  },
  {
    "id": "prod-012",
    "name": "iPhone 14 Pro",
    "slug": "iphone-14-pro",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 610000,
    "coverImage": "/images/products/iphone-14-pro/cover.webp",
    "images": [
      "/images/products/iphone-14-pro/image-1.webp",
      "/images/products/iphone-14-pro/image-2.webp",
      "/images/products/iphone-14-pro/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Apple",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-13"
  },
  {
    "id": "prod-013",
    "name": "Xiaomi 14T",
    "slug": "xiaomi-14t",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 330000,
    "coverImage": "/images/products/xiaomi-14t/cover.webp",
    "images": [
      "/images/products/xiaomi-14t/image-1.webp",
      "/images/products/xiaomi-14t/image-2.webp",
      "/images/products/xiaomi-14t/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Xiaomi",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-14"
  },
  {
    "id": "prod-014",
    "name": "Tecno Phantom V Fold",
    "slug": "tecno-phantom-v-fold",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 650000,
    "coverImage": "/images/products/tecno-phantom-v-fold/cover.webp",
    "images": [
      "/images/products/tecno-phantom-v-fold/image-1.webp",
      "/images/products/tecno-phantom-v-fold/image-2.webp",
      "/images/products/tecno-phantom-v-fold/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Tecno",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-15"
  },
  {
    "id": "prod-015",
    "name": "Infinix Zero 30",
    "slug": "infinix-zero-30",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 185000,
    "coverImage": "/images/products/infinix-zero-30/cover.webp",
    "images": [
      "/images/products/infinix-zero-30/image-1.webp",
      "/images/products/infinix-zero-30/image-2.webp",
      "/images/products/infinix-zero-30/image-3.webp"
    ],
    "category": "cat-001",
    "brand": "Infinix",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-16",
    "oldPrice": 207200
  },
  {
    "id": "prod-016",
    "name": "Samsung Galaxy Tab A9",
    "slug": "samsung-galaxy-tab-a9",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 145000,
    "coverImage": "/images/products/samsung-galaxy-tab-a9/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-tab-a9/image-1.webp",
      "/images/products/samsung-galaxy-tab-a9/image-2.webp",
      "/images/products/samsung-galaxy-tab-a9/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Samsung",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-17"
  },
  {
    "id": "prod-017",
    "name": "iPad 10e génération",
    "slug": "ipad-10e-generation",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 310000,
    "coverImage": "/images/products/ipad-10e-generation/cover.webp",
    "images": [
      "/images/products/ipad-10e-generation/image-1.webp",
      "/images/products/ipad-10e-generation/image-2.webp",
      "/images/products/ipad-10e-generation/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Apple",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-18"
  },
  {
    "id": "prod-018",
    "name": "Redmi Pad SE",
    "slug": "redmi-pad-se",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 135000,
    "coverImage": "/images/products/redmi-pad-se/cover.webp",
    "images": [
      "/images/products/redmi-pad-se/image-1.webp",
      "/images/products/redmi-pad-se/image-2.webp",
      "/images/products/redmi-pad-se/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Xiaomi",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-19"
  },
  {
    "id": "prod-019",
    "name": "Lenovo Tab M10",
    "slug": "lenovo-tab-m10",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 125000,
    "coverImage": "/images/products/lenovo-tab-m10/cover.webp",
    "images": [
      "/images/products/lenovo-tab-m10/image-1.webp",
      "/images/products/lenovo-tab-m10/image-2.webp",
      "/images/products/lenovo-tab-m10/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Lenovo",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-20"
  },
  {
    "id": "prod-020",
    "name": "Huawei MatePad SE",
    "slug": "huawei-matepad-se",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 150000,
    "coverImage": "/images/products/huawei-matepad-se/cover.webp",
    "images": [
      "/images/products/huawei-matepad-se/image-1.webp",
      "/images/products/huawei-matepad-se/image-2.webp",
      "/images/products/huawei-matepad-se/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Huawei",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-21",
    "oldPrice": 168000
  },
  {
    "id": "prod-021",
    "name": "Samsung Galaxy Tab S9 FE",
    "slug": "samsung-galaxy-tab-s9-fe",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 280000,
    "coverImage": "/images/products/samsung-galaxy-tab-s9-fe/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-tab-s9-fe/image-1.webp",
      "/images/products/samsung-galaxy-tab-s9-fe/image-2.webp",
      "/images/products/samsung-galaxy-tab-s9-fe/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Samsung",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-22"
  },
  {
    "id": "prod-022",
    "name": "iPad Air 11 pouces",
    "slug": "ipad-air-11-pouces",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 520000,
    "coverImage": "/images/products/ipad-air-11-pouces/cover.webp",
    "images": [
      "/images/products/ipad-air-11-pouces/image-1.webp",
      "/images/products/ipad-air-11-pouces/image-2.webp",
      "/images/products/ipad-air-11-pouces/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Apple",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-23"
  },
  {
    "id": "prod-023",
    "name": "Tecno Megapad 10",
    "slug": "tecno-megapad-10",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 110000,
    "coverImage": "/images/products/tecno-megapad-10/cover.webp",
    "images": [
      "/images/products/tecno-megapad-10/image-1.webp",
      "/images/products/tecno-megapad-10/image-2.webp",
      "/images/products/tecno-megapad-10/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Tecno",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-24"
  },
  {
    "id": "prod-024",
    "name": "Infinix Xpad",
    "slug": "infinix-xpad",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 125000,
    "coverImage": "/images/products/infinix-xpad/cover.webp",
    "images": [
      "/images/products/infinix-xpad/image-1.webp",
      "/images/products/infinix-xpad/image-2.webp",
      "/images/products/infinix-xpad/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Infinix",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-25"
  },
  {
    "id": "prod-025",
    "name": "Lenovo Tab P12",
    "slug": "lenovo-tab-p12",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 260000,
    "coverImage": "/images/products/lenovo-tab-p12/cover.webp",
    "images": [
      "/images/products/lenovo-tab-p12/image-1.webp",
      "/images/products/lenovo-tab-p12/image-2.webp",
      "/images/products/lenovo-tab-p12/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Lenovo",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-26",
    "oldPrice": 291200
  },
  {
    "id": "prod-026",
    "name": "iPad mini",
    "slug": "ipad-mini",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 390000,
    "coverImage": "/images/products/ipad-mini/cover.webp",
    "images": [
      "/images/products/ipad-mini/image-1.webp",
      "/images/products/ipad-mini/image-2.webp",
      "/images/products/ipad-mini/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Apple",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-27"
  },
  {
    "id": "prod-027",
    "name": "Samsung Galaxy Tab S6 Lite",
    "slug": "samsung-galaxy-tab-s6-lite",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 220000,
    "coverImage": "/images/products/samsung-galaxy-tab-s6-lite/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-tab-s6-lite/image-1.webp",
      "/images/products/samsung-galaxy-tab-s6-lite/image-2.webp",
      "/images/products/samsung-galaxy-tab-s6-lite/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Samsung",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-28"
  },
  {
    "id": "prod-028",
    "name": "Xiaomi Pad 6",
    "slug": "xiaomi-pad-6",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 295000,
    "coverImage": "/images/products/xiaomi-pad-6/cover.webp",
    "images": [
      "/images/products/xiaomi-pad-6/image-1.webp",
      "/images/products/xiaomi-pad-6/image-2.webp",
      "/images/products/xiaomi-pad-6/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Xiaomi",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-29"
  },
  {
    "id": "prod-029",
    "name": "Huawei MatePad 11",
    "slug": "huawei-matepad-11",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 330000,
    "coverImage": "/images/products/huawei-matepad-11/cover.webp",
    "images": [
      "/images/products/huawei-matepad-11/image-1.webp",
      "/images/products/huawei-matepad-11/image-2.webp",
      "/images/products/huawei-matepad-11/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Huawei",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-30"
  },
  {
    "id": "prod-030",
    "name": "Nokia T21",
    "slug": "nokia-t21",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 180000,
    "coverImage": "/images/products/nokia-t21/cover.webp",
    "images": [
      "/images/products/nokia-t21/image-1.webp",
      "/images/products/nokia-t21/image-2.webp",
      "/images/products/nokia-t21/image-3.webp"
    ],
    "category": "cat-002",
    "brand": "Générique",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-12-01",
    "oldPrice": 201600
  },
  {
    "id": "prod-031",
    "name": "HP 250 G9",
    "slug": "hp-250-g9",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 360000,
    "coverImage": "/images/products/hp-250-g9/cover.webp",
    "images": [
      "/images/products/hp-250-g9/image-1.webp",
      "/images/products/hp-250-g9/image-2.webp",
      "/images/products/hp-250-g9/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "HP",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-01"
  },
  {
    "id": "prod-032",
    "name": "MacBook Air M2",
    "slug": "macbook-air-m2",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 780000,
    "coverImage": "/images/products/macbook-air-m2/cover.webp",
    "images": [
      "/images/products/macbook-air-m2/image-1.webp",
      "/images/products/macbook-air-m2/image-2.webp",
      "/images/products/macbook-air-m2/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Apple",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-02"
  },
  {
    "id": "prod-033",
    "name": "Dell Latitude 5420",
    "slug": "dell-latitude-5420",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 420000,
    "coverImage": "/images/products/dell-latitude-5420/cover.webp",
    "images": [
      "/images/products/dell-latitude-5420/image-1.webp",
      "/images/products/dell-latitude-5420/image-2.webp",
      "/images/products/dell-latitude-5420/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Dell",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-03"
  },
  {
    "id": "prod-034",
    "name": "Lenovo ThinkPad E14",
    "slug": "lenovo-thinkpad-e14",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 390000,
    "coverImage": "/images/products/lenovo-thinkpad-e14/cover.webp",
    "images": [
      "/images/products/lenovo-thinkpad-e14/image-1.webp",
      "/images/products/lenovo-thinkpad-e14/image-2.webp",
      "/images/products/lenovo-thinkpad-e14/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Lenovo",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-04"
  },
  {
    "id": "prod-035",
    "name": "Asus VivoBook 15",
    "slug": "asus-vivobook-15",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 350000,
    "coverImage": "/images/products/asus-vivobook-15/cover.webp",
    "images": [
      "/images/products/asus-vivobook-15/image-1.webp",
      "/images/products/asus-vivobook-15/image-2.webp",
      "/images/products/asus-vivobook-15/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Asus",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-05",
    "oldPrice": 392000
  },
  {
    "id": "prod-036",
    "name": "Acer Aspire 5",
    "slug": "acer-aspire-5",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 330000,
    "coverImage": "/images/products/acer-aspire-5/cover.webp",
    "images": [
      "/images/products/acer-aspire-5/image-1.webp",
      "/images/products/acer-aspire-5/image-2.webp",
      "/images/products/acer-aspire-5/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Acer",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-06"
  },
  {
    "id": "prod-037",
    "name": "HP ProBook 450 G10",
    "slug": "hp-probook-450-g10",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 520000,
    "coverImage": "/images/products/hp-probook-450-g10/cover.webp",
    "images": [
      "/images/products/hp-probook-450-g10/image-1.webp",
      "/images/products/hp-probook-450-g10/image-2.webp",
      "/images/products/hp-probook-450-g10/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "HP",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-07"
  },
  {
    "id": "prod-038",
    "name": "MacBook Pro 14 M3",
    "slug": "macbook-pro-14-m3",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 1350000,
    "coverImage": "/images/products/macbook-pro-14-m3/cover.webp",
    "images": [
      "/images/products/macbook-pro-14-m3/image-1.webp",
      "/images/products/macbook-pro-14-m3/image-2.webp",
      "/images/products/macbook-pro-14-m3/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Apple",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-08"
  },
  {
    "id": "prod-039",
    "name": "Dell Inspiron 15",
    "slug": "dell-inspiron-15",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 450000,
    "coverImage": "/images/products/dell-inspiron-15/cover.webp",
    "images": [
      "/images/products/dell-inspiron-15/image-1.webp",
      "/images/products/dell-inspiron-15/image-2.webp",
      "/images/products/dell-inspiron-15/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Dell",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-09"
  },
  {
    "id": "prod-040",
    "name": "Lenovo IdeaPad Slim 3",
    "slug": "lenovo-ideapad-slim-3",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 310000,
    "coverImage": "/images/products/lenovo-ideapad-slim-3/cover.webp",
    "images": [
      "/images/products/lenovo-ideapad-slim-3/image-1.webp",
      "/images/products/lenovo-ideapad-slim-3/image-2.webp",
      "/images/products/lenovo-ideapad-slim-3/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Lenovo",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-10",
    "oldPrice": 347200
  },
  {
    "id": "prod-041",
    "name": "Asus Zenbook 14",
    "slug": "asus-zenbook-14",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 620000,
    "coverImage": "/images/products/asus-zenbook-14/cover.webp",
    "images": [
      "/images/products/asus-zenbook-14/image-1.webp",
      "/images/products/asus-zenbook-14/image-2.webp",
      "/images/products/asus-zenbook-14/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Asus",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-11"
  },
  {
    "id": "prod-042",
    "name": "Acer Nitro 5",
    "slug": "acer-nitro-5",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 680000,
    "coverImage": "/images/products/acer-nitro-5/cover.webp",
    "images": [
      "/images/products/acer-nitro-5/image-1.webp",
      "/images/products/acer-nitro-5/image-2.webp",
      "/images/products/acer-nitro-5/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Acer",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-12"
  },
  {
    "id": "prod-043",
    "name": "HP EliteBook 840 G8",
    "slug": "hp-elitebook-840-g8",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 490000,
    "coverImage": "/images/products/hp-elitebook-840-g8/cover.webp",
    "images": [
      "/images/products/hp-elitebook-840-g8/image-1.webp",
      "/images/products/hp-elitebook-840-g8/image-2.webp",
      "/images/products/hp-elitebook-840-g8/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "HP",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-13"
  },
  {
    "id": "prod-044",
    "name": "Dell XPS 13",
    "slug": "dell-xps-13",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 1050000,
    "coverImage": "/images/products/dell-xps-13/cover.webp",
    "images": [
      "/images/products/dell-xps-13/image-1.webp",
      "/images/products/dell-xps-13/image-2.webp",
      "/images/products/dell-xps-13/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Dell",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-14"
  },
  {
    "id": "prod-045",
    "name": "Lenovo Legion 5",
    "slug": "lenovo-legion-5",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 850000,
    "coverImage": "/images/products/lenovo-legion-5/cover.webp",
    "images": [
      "/images/products/lenovo-legion-5/image-1.webp",
      "/images/products/lenovo-legion-5/image-2.webp",
      "/images/products/lenovo-legion-5/image-3.webp"
    ],
    "category": "cat-003",
    "brand": "Lenovo",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-15",
    "oldPrice": 952000
  },
  {
    "id": "prod-046",
    "name": "HP ProDesk 400 G6",
    "slug": "hp-prodesk-400-g6",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 390000,
    "coverImage": "/images/products/hp-prodesk-400-g6/cover.webp",
    "images": [
      "/images/products/hp-prodesk-400-g6/image-1.webp",
      "/images/products/hp-prodesk-400-g6/image-2.webp",
      "/images/products/hp-prodesk-400-g6/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "HP",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "prod-047",
    "name": "Dell OptiPlex 7090",
    "slug": "dell-optiplex-7090",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 520000,
    "coverImage": "/images/products/dell-optiplex-7090/cover.webp",
    "images": [
      "/images/products/dell-optiplex-7090/image-1.webp",
      "/images/products/dell-optiplex-7090/image-2.webp",
      "/images/products/dell-optiplex-7090/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Dell",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-17"
  },
  {
    "id": "prod-048",
    "name": "Lenovo ThinkCentre M70s",
    "slug": "lenovo-thinkcentre-m70s",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 430000,
    "coverImage": "/images/products/lenovo-thinkcentre-m70s/cover.webp",
    "images": [
      "/images/products/lenovo-thinkcentre-m70s/image-1.webp",
      "/images/products/lenovo-thinkcentre-m70s/image-2.webp",
      "/images/products/lenovo-thinkcentre-m70s/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Lenovo",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-18"
  },
  {
    "id": "prod-049",
    "name": "HP All-in-One 24",
    "slug": "hp-all-in-one-24",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 480000,
    "coverImage": "/images/products/hp-all-in-one-24/cover.webp",
    "images": [
      "/images/products/hp-all-in-one-24/image-1.webp",
      "/images/products/hp-all-in-one-24/image-2.webp",
      "/images/products/hp-all-in-one-24/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "HP",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-19"
  },
  {
    "id": "prod-050",
    "name": "Apple Mac mini M2",
    "slug": "apple-mac-mini-m2",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 510000,
    "coverImage": "/images/products/apple-mac-mini-m2/cover.webp",
    "images": [
      "/images/products/apple-mac-mini-m2/image-1.webp",
      "/images/products/apple-mac-mini-m2/image-2.webp",
      "/images/products/apple-mac-mini-m2/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Apple",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-20",
    "oldPrice": 571200
  },
  {
    "id": "prod-051",
    "name": "Dell Vostro Desktop",
    "slug": "dell-vostro-desktop",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 410000,
    "coverImage": "/images/products/dell-vostro-desktop/cover.webp",
    "images": [
      "/images/products/dell-vostro-desktop/image-1.webp",
      "/images/products/dell-vostro-desktop/image-2.webp",
      "/images/products/dell-vostro-desktop/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Dell",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-21"
  },
  {
    "id": "prod-052",
    "name": "Asus ExpertCenter D5",
    "slug": "asus-expertcenter-d5",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 450000,
    "coverImage": "/images/products/asus-expertcenter-d5/cover.webp",
    "images": [
      "/images/products/asus-expertcenter-d5/image-1.webp",
      "/images/products/asus-expertcenter-d5/image-2.webp",
      "/images/products/asus-expertcenter-d5/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Asus",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-22"
  },
  {
    "id": "prod-053",
    "name": "Acer Veriton X",
    "slug": "acer-veriton-x",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 360000,
    "coverImage": "/images/products/acer-veriton-x/cover.webp",
    "images": [
      "/images/products/acer-veriton-x/image-1.webp",
      "/images/products/acer-veriton-x/image-2.webp",
      "/images/products/acer-veriton-x/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Acer",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-23"
  },
  {
    "id": "prod-054",
    "name": "Lenovo IdeaCentre 3",
    "slug": "lenovo-ideacentre-3",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 330000,
    "coverImage": "/images/products/lenovo-ideacentre-3/cover.webp",
    "images": [
      "/images/products/lenovo-ideacentre-3/image-1.webp",
      "/images/products/lenovo-ideacentre-3/image-2.webp",
      "/images/products/lenovo-ideacentre-3/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Lenovo",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-24"
  },
  {
    "id": "prod-055",
    "name": "HP EliteDesk 800 G5",
    "slug": "hp-elitedesk-800-g5",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 460000,
    "coverImage": "/images/products/hp-elitedesk-800-g5/cover.webp",
    "images": [
      "/images/products/hp-elitedesk-800-g5/image-1.webp",
      "/images/products/hp-elitedesk-800-g5/image-2.webp",
      "/images/products/hp-elitedesk-800-g5/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "HP",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-25",
    "oldPrice": 515200
  },
  {
    "id": "prod-056",
    "name": "Dell Precision 3650",
    "slug": "dell-precision-3650",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 780000,
    "coverImage": "/images/products/dell-precision-3650/cover.webp",
    "images": [
      "/images/products/dell-precision-3650/image-1.webp",
      "/images/products/dell-precision-3650/image-2.webp",
      "/images/products/dell-precision-3650/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Dell",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-26"
  },
  {
    "id": "prod-057",
    "name": "Apple iMac 24",
    "slug": "apple-imac-24",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 950000,
    "coverImage": "/images/products/apple-imac-24/cover.webp",
    "images": [
      "/images/products/apple-imac-24/image-1.webp",
      "/images/products/apple-imac-24/image-2.webp",
      "/images/products/apple-imac-24/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Apple",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-27"
  },
  {
    "id": "prod-058",
    "name": "HP Pavilion Desktop",
    "slug": "hp-pavilion-desktop",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 420000,
    "coverImage": "/images/products/hp-pavilion-desktop/cover.webp",
    "images": [
      "/images/products/hp-pavilion-desktop/image-1.webp",
      "/images/products/hp-pavilion-desktop/image-2.webp",
      "/images/products/hp-pavilion-desktop/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "HP",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-28"
  },
  {
    "id": "prod-059",
    "name": "Lenovo ThinkCentre Neo",
    "slug": "lenovo-thinkcentre-neo",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 440000,
    "coverImage": "/images/products/lenovo-thinkcentre-neo/cover.webp",
    "images": [
      "/images/products/lenovo-thinkcentre-neo/image-1.webp",
      "/images/products/lenovo-thinkcentre-neo/image-2.webp",
      "/images/products/lenovo-thinkcentre-neo/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Lenovo",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-29"
  },
  {
    "id": "prod-060",
    "name": "Asus S500",
    "slug": "asus-s500",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 490000,
    "coverImage": "/images/products/asus-s500/cover.webp",
    "images": [
      "/images/products/asus-s500/image-1.webp",
      "/images/products/asus-s500/image-2.webp",
      "/images/products/asus-s500/image-3.webp"
    ],
    "category": "cat-004",
    "brand": "Asus",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-30",
    "oldPrice": 548800
  },
  {
    "id": "prod-061",
    "name": "Sony WH-CH520",
    "slug": "sony-wh-ch520",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 28000,
    "coverImage": "/images/products/sony-wh-ch520/cover.webp",
    "images": [
      "/images/products/sony-wh-ch520/image-1.webp",
      "/images/products/sony-wh-ch520/image-2.webp",
      "/images/products/sony-wh-ch520/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Sony",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-12-01"
  },
  {
    "id": "prod-062",
    "name": "JBL Tune 510BT",
    "slug": "jbl-tune-510bt",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 30000,
    "coverImage": "/images/products/jbl-tune-510bt/cover.webp",
    "images": [
      "/images/products/jbl-tune-510bt/image-1.webp",
      "/images/products/jbl-tune-510bt/image-2.webp",
      "/images/products/jbl-tune-510bt/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "JBL",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-01"
  },
  {
    "id": "prod-063",
    "name": "Anker Soundcore Q20i",
    "slug": "anker-soundcore-q20i",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 42000,
    "coverImage": "/images/products/anker-soundcore-q20i/cover.webp",
    "images": [
      "/images/products/anker-soundcore-q20i/image-1.webp",
      "/images/products/anker-soundcore-q20i/image-2.webp",
      "/images/products/anker-soundcore-q20i/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Anker",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-02"
  },
  {
    "id": "prod-064",
    "name": "Oraimo BoomPop 2",
    "slug": "oraimo-boompop-2",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 18000,
    "coverImage": "/images/products/oraimo-boompop-2/cover.webp",
    "images": [
      "/images/products/oraimo-boompop-2/image-1.webp",
      "/images/products/oraimo-boompop-2/image-2.webp",
      "/images/products/oraimo-boompop-2/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Oraimo",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-03"
  },
  {
    "id": "prod-065",
    "name": "Apple AirPods Max",
    "slug": "apple-airpods-max",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 390000,
    "coverImage": "/images/products/apple-airpods-max/cover.webp",
    "images": [
      "/images/products/apple-airpods-max/image-1.webp",
      "/images/products/apple-airpods-max/image-2.webp",
      "/images/products/apple-airpods-max/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Apple",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-04",
    "oldPrice": 436800
  },
  {
    "id": "prod-066",
    "name": "Sony WH-1000XM5",
    "slug": "sony-wh-1000xm5",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 230000,
    "coverImage": "/images/products/sony-wh-1000xm5/cover.webp",
    "images": [
      "/images/products/sony-wh-1000xm5/image-1.webp",
      "/images/products/sony-wh-1000xm5/image-2.webp",
      "/images/products/sony-wh-1000xm5/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Sony",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-05"
  },
  {
    "id": "prod-067",
    "name": "JBL Tune 720BT",
    "slug": "jbl-tune-720bt",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 55000,
    "coverImage": "/images/products/jbl-tune-720bt/cover.webp",
    "images": [
      "/images/products/jbl-tune-720bt/image-1.webp",
      "/images/products/jbl-tune-720bt/image-2.webp",
      "/images/products/jbl-tune-720bt/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "JBL",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-06"
  },
  {
    "id": "prod-068",
    "name": "Philips TAH4205",
    "slug": "philips-tah4205",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 25000,
    "coverImage": "/images/products/philips-tah4205/cover.webp",
    "images": [
      "/images/products/philips-tah4205/image-1.webp",
      "/images/products/philips-tah4205/image-2.webp",
      "/images/products/philips-tah4205/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Philips",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-07"
  },
  {
    "id": "prod-069",
    "name": "Logitech Zone Vibe 100",
    "slug": "logitech-zone-vibe-100",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 65000,
    "coverImage": "/images/products/logitech-zone-vibe-100/cover.webp",
    "images": [
      "/images/products/logitech-zone-vibe-100/image-1.webp",
      "/images/products/logitech-zone-vibe-100/image-2.webp",
      "/images/products/logitech-zone-vibe-100/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Logitech",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-08"
  },
  {
    "id": "prod-070",
    "name": "Samsung Buds Headset",
    "slug": "samsung-buds-headset",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 22000,
    "coverImage": "/images/products/samsung-buds-headset/cover.webp",
    "images": [
      "/images/products/samsung-buds-headset/image-1.webp",
      "/images/products/samsung-buds-headset/image-2.webp",
      "/images/products/samsung-buds-headset/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Samsung",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-09",
    "oldPrice": 24640
  },
  {
    "id": "prod-071",
    "name": "Beats Solo 4",
    "slug": "beats-solo-4",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 180000,
    "coverImage": "/images/products/beats-solo-4/cover.webp",
    "images": [
      "/images/products/beats-solo-4/image-1.webp",
      "/images/products/beats-solo-4/image-2.webp",
      "/images/products/beats-solo-4/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Apple",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-10"
  },
  {
    "id": "prod-072",
    "name": "JBL Live 660NC",
    "slug": "jbl-live-660nc",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 95000,
    "coverImage": "/images/products/jbl-live-660nc/cover.webp",
    "images": [
      "/images/products/jbl-live-660nc/image-1.webp",
      "/images/products/jbl-live-660nc/image-2.webp",
      "/images/products/jbl-live-660nc/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "JBL",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-11"
  },
  {
    "id": "prod-073",
    "name": "Anker Space One",
    "slug": "anker-space-one",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 75000,
    "coverImage": "/images/products/anker-space-one/cover.webp",
    "images": [
      "/images/products/anker-space-one/image-1.webp",
      "/images/products/anker-space-one/image-2.webp",
      "/images/products/anker-space-one/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Anker",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-12"
  },
  {
    "id": "prod-074",
    "name": "Sony WH-XB910N",
    "slug": "sony-wh-xb910n",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 125000,
    "coverImage": "/images/products/sony-wh-xb910n/cover.webp",
    "images": [
      "/images/products/sony-wh-xb910n/image-1.webp",
      "/images/products/sony-wh-xb910n/image-2.webp",
      "/images/products/sony-wh-xb910n/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Sony",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-13"
  },
  {
    "id": "prod-075",
    "name": "Edifier W820NB",
    "slug": "edifier-w820nb",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 52000,
    "coverImage": "/images/products/edifier-w820nb/cover.webp",
    "images": [
      "/images/products/edifier-w820nb/image-1.webp",
      "/images/products/edifier-w820nb/image-2.webp",
      "/images/products/edifier-w820nb/image-3.webp"
    ],
    "category": "cat-005",
    "brand": "Générique",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-14",
    "oldPrice": 58240
  },
  {
    "id": "prod-076",
    "name": "Samsung Galaxy Buds FE",
    "slug": "samsung-galaxy-buds-fe",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 65000,
    "coverImage": "/images/products/samsung-galaxy-buds-fe/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-buds-fe/image-1.webp",
      "/images/products/samsung-galaxy-buds-fe/image-2.webp",
      "/images/products/samsung-galaxy-buds-fe/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Samsung",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-15"
  },
  {
    "id": "prod-077",
    "name": "Apple AirPods Pro 2",
    "slug": "apple-airpods-pro-2",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 155000,
    "coverImage": "/images/products/apple-airpods-pro-2/cover.webp",
    "images": [
      "/images/products/apple-airpods-pro-2/image-1.webp",
      "/images/products/apple-airpods-pro-2/image-2.webp",
      "/images/products/apple-airpods-pro-2/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Apple",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "prod-078",
    "name": "Redmi Buds 5",
    "slug": "redmi-buds-5",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 28000,
    "coverImage": "/images/products/redmi-buds-5/cover.webp",
    "images": [
      "/images/products/redmi-buds-5/image-1.webp",
      "/images/products/redmi-buds-5/image-2.webp",
      "/images/products/redmi-buds-5/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Xiaomi",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-17"
  },
  {
    "id": "prod-079",
    "name": "Oraimo FreePods 4",
    "slug": "oraimo-freepods-4",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 22000,
    "coverImage": "/images/products/oraimo-freepods-4/cover.webp",
    "images": [
      "/images/products/oraimo-freepods-4/image-1.webp",
      "/images/products/oraimo-freepods-4/image-2.webp",
      "/images/products/oraimo-freepods-4/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Oraimo",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-18"
  },
  {
    "id": "prod-080",
    "name": "Anker Soundcore R50i",
    "slug": "anker-soundcore-r50i",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 18000,
    "coverImage": "/images/products/anker-soundcore-r50i/cover.webp",
    "images": [
      "/images/products/anker-soundcore-r50i/image-1.webp",
      "/images/products/anker-soundcore-r50i/image-2.webp",
      "/images/products/anker-soundcore-r50i/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Anker",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-19",
    "oldPrice": 20160
  },
  {
    "id": "prod-081",
    "name": "Tecno Buds 3",
    "slug": "tecno-buds-3",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 15000,
    "coverImage": "/images/products/tecno-buds-3/cover.webp",
    "images": [
      "/images/products/tecno-buds-3/image-1.webp",
      "/images/products/tecno-buds-3/image-2.webp",
      "/images/products/tecno-buds-3/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Tecno",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-20"
  },
  {
    "id": "prod-082",
    "name": "Infinix XE23",
    "slug": "infinix-xe23",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 17000,
    "coverImage": "/images/products/infinix-xe23/cover.webp",
    "images": [
      "/images/products/infinix-xe23/image-1.webp",
      "/images/products/infinix-xe23/image-2.webp",
      "/images/products/infinix-xe23/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Infinix",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-21"
  },
  {
    "id": "prod-083",
    "name": "JBL Wave Buds",
    "slug": "jbl-wave-buds",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 45000,
    "coverImage": "/images/products/jbl-wave-buds/cover.webp",
    "images": [
      "/images/products/jbl-wave-buds/image-1.webp",
      "/images/products/jbl-wave-buds/image-2.webp",
      "/images/products/jbl-wave-buds/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "JBL",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-22"
  },
  {
    "id": "prod-084",
    "name": "Huawei FreeBuds SE 2",
    "slug": "huawei-freebuds-se-2",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 35000,
    "coverImage": "/images/products/huawei-freebuds-se-2/cover.webp",
    "images": [
      "/images/products/huawei-freebuds-se-2/image-1.webp",
      "/images/products/huawei-freebuds-se-2/image-2.webp",
      "/images/products/huawei-freebuds-se-2/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Huawei",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-23"
  },
  {
    "id": "prod-085",
    "name": "Sony WF-C500",
    "slug": "sony-wf-c500",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 55000,
    "coverImage": "/images/products/sony-wf-c500/cover.webp",
    "images": [
      "/images/products/sony-wf-c500/image-1.webp",
      "/images/products/sony-wf-c500/image-2.webp",
      "/images/products/sony-wf-c500/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Sony",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-24",
    "oldPrice": 61600
  },
  {
    "id": "prod-086",
    "name": "Xiaomi Redmi Buds 4 Lite",
    "slug": "xiaomi-redmi-buds-4-lite",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 16000,
    "coverImage": "/images/products/xiaomi-redmi-buds-4-lite/cover.webp",
    "images": [
      "/images/products/xiaomi-redmi-buds-4-lite/image-1.webp",
      "/images/products/xiaomi-redmi-buds-4-lite/image-2.webp",
      "/images/products/xiaomi-redmi-buds-4-lite/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Xiaomi",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-25"
  },
  {
    "id": "prod-087",
    "name": "Oraimo FreePods Neo",
    "slug": "oraimo-freepods-neo",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 14000,
    "coverImage": "/images/products/oraimo-freepods-neo/cover.webp",
    "images": [
      "/images/products/oraimo-freepods-neo/image-1.webp",
      "/images/products/oraimo-freepods-neo/image-2.webp",
      "/images/products/oraimo-freepods-neo/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Oraimo",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-26"
  },
  {
    "id": "prod-088",
    "name": "Apple AirPods 3",
    "slug": "apple-airpods-3",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 115000,
    "coverImage": "/images/products/apple-airpods-3/cover.webp",
    "images": [
      "/images/products/apple-airpods-3/image-1.webp",
      "/images/products/apple-airpods-3/image-2.webp",
      "/images/products/apple-airpods-3/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Apple",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-27"
  },
  {
    "id": "prod-089",
    "name": "Samsung Galaxy Buds2 Pro",
    "slug": "samsung-galaxy-buds2-pro",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 105000,
    "coverImage": "/images/products/samsung-galaxy-buds2-pro/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-buds2-pro/image-1.webp",
      "/images/products/samsung-galaxy-buds2-pro/image-2.webp",
      "/images/products/samsung-galaxy-buds2-pro/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Samsung",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-28"
  },
  {
    "id": "prod-090",
    "name": "Anker Liberty 4 NC",
    "slug": "anker-liberty-4-nc",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 85000,
    "coverImage": "/images/products/anker-liberty-4-nc/cover.webp",
    "images": [
      "/images/products/anker-liberty-4-nc/image-1.webp",
      "/images/products/anker-liberty-4-nc/image-2.webp",
      "/images/products/anker-liberty-4-nc/image-3.webp"
    ],
    "category": "cat-006",
    "brand": "Anker",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-29",
    "oldPrice": 95200
  },
  {
    "id": "prod-091",
    "name": "Samsung Galaxy Watch 6",
    "slug": "samsung-galaxy-watch-6",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 125000,
    "coverImage": "/images/products/samsung-galaxy-watch-6/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-watch-6/image-1.webp",
      "/images/products/samsung-galaxy-watch-6/image-2.webp",
      "/images/products/samsung-galaxy-watch-6/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Samsung",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-30"
  },
  {
    "id": "prod-092",
    "name": "Apple Watch SE",
    "slug": "apple-watch-se",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 180000,
    "coverImage": "/images/products/apple-watch-se/cover.webp",
    "images": [
      "/images/products/apple-watch-se/image-1.webp",
      "/images/products/apple-watch-se/image-2.webp",
      "/images/products/apple-watch-se/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Apple",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-12-01"
  },
  {
    "id": "prod-093",
    "name": "Xiaomi Smart Band 8",
    "slug": "xiaomi-smart-band-8",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 25000,
    "coverImage": "/images/products/xiaomi-smart-band-8/cover.webp",
    "images": [
      "/images/products/xiaomi-smart-band-8/image-1.webp",
      "/images/products/xiaomi-smart-band-8/image-2.webp",
      "/images/products/xiaomi-smart-band-8/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Xiaomi",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-01"
  },
  {
    "id": "prod-094",
    "name": "Oraimo Watch 4 Plus",
    "slug": "oraimo-watch-4-plus",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 22000,
    "coverImage": "/images/products/oraimo-watch-4-plus/cover.webp",
    "images": [
      "/images/products/oraimo-watch-4-plus/image-1.webp",
      "/images/products/oraimo-watch-4-plus/image-2.webp",
      "/images/products/oraimo-watch-4-plus/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Oraimo",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-02"
  },
  {
    "id": "prod-095",
    "name": "Huawei Watch Fit 3",
    "slug": "huawei-watch-fit-3",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 85000,
    "coverImage": "/images/products/huawei-watch-fit-3/cover.webp",
    "images": [
      "/images/products/huawei-watch-fit-3/image-1.webp",
      "/images/products/huawei-watch-fit-3/image-2.webp",
      "/images/products/huawei-watch-fit-3/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Huawei",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-03",
    "oldPrice": 95200
  },
  {
    "id": "prod-096",
    "name": "Amazfit GTR Mini",
    "slug": "amazfit-gtr-mini",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 95000,
    "coverImage": "/images/products/amazfit-gtr-mini/cover.webp",
    "images": [
      "/images/products/amazfit-gtr-mini/image-1.webp",
      "/images/products/amazfit-gtr-mini/image-2.webp",
      "/images/products/amazfit-gtr-mini/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Générique",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-04"
  },
  {
    "id": "prod-097",
    "name": "Tecno Watch 2",
    "slug": "tecno-watch-2",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 25000,
    "coverImage": "/images/products/tecno-watch-2/cover.webp",
    "images": [
      "/images/products/tecno-watch-2/image-1.webp",
      "/images/products/tecno-watch-2/image-2.webp",
      "/images/products/tecno-watch-2/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Tecno",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-05"
  },
  {
    "id": "prod-098",
    "name": "Infinix XWatch 3",
    "slug": "infinix-xwatch-3",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 28000,
    "coverImage": "/images/products/infinix-xwatch-3/cover.webp",
    "images": [
      "/images/products/infinix-xwatch-3/image-1.webp",
      "/images/products/infinix-xwatch-3/image-2.webp",
      "/images/products/infinix-xwatch-3/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Infinix",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-06"
  },
  {
    "id": "prod-099",
    "name": "Samsung Galaxy Watch 5 Pro",
    "slug": "samsung-galaxy-watch-5-pro",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 210000,
    "coverImage": "/images/products/samsung-galaxy-watch-5-pro/cover.webp",
    "images": [
      "/images/products/samsung-galaxy-watch-5-pro/image-1.webp",
      "/images/products/samsung-galaxy-watch-5-pro/image-2.webp",
      "/images/products/samsung-galaxy-watch-5-pro/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Samsung",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-07"
  },
  {
    "id": "prod-100",
    "name": "Apple Watch Series 9",
    "slug": "apple-watch-series-9",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 310000,
    "coverImage": "/images/products/apple-watch-series-9/cover.webp",
    "images": [
      "/images/products/apple-watch-series-9/image-1.webp",
      "/images/products/apple-watch-series-9/image-2.webp",
      "/images/products/apple-watch-series-9/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Apple",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-08",
    "oldPrice": 347200
  },
  {
    "id": "prod-101",
    "name": "Redmi Watch 4",
    "slug": "redmi-watch-4",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 65000,
    "coverImage": "/images/products/redmi-watch-4/cover.webp",
    "images": [
      "/images/products/redmi-watch-4/image-1.webp",
      "/images/products/redmi-watch-4/image-2.webp",
      "/images/products/redmi-watch-4/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Xiaomi",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-09"
  },
  {
    "id": "prod-102",
    "name": "Huawei Band 8",
    "slug": "huawei-band-8",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 35000,
    "coverImage": "/images/products/huawei-band-8/cover.webp",
    "images": [
      "/images/products/huawei-band-8/image-1.webp",
      "/images/products/huawei-band-8/image-2.webp",
      "/images/products/huawei-band-8/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Huawei",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-10"
  },
  {
    "id": "prod-103",
    "name": "Oraimo Watch ES 2",
    "slug": "oraimo-watch-es-2",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 30000,
    "coverImage": "/images/products/oraimo-watch-es-2/cover.webp",
    "images": [
      "/images/products/oraimo-watch-es-2/image-1.webp",
      "/images/products/oraimo-watch-es-2/image-2.webp",
      "/images/products/oraimo-watch-es-2/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Oraimo",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-11"
  },
  {
    "id": "prod-104",
    "name": "Amazfit Bip 5",
    "slug": "amazfit-bip-5",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 55000,
    "coverImage": "/images/products/amazfit-bip-5/cover.webp",
    "images": [
      "/images/products/amazfit-bip-5/image-1.webp",
      "/images/products/amazfit-bip-5/image-2.webp",
      "/images/products/amazfit-bip-5/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Générique",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-12"
  },
  {
    "id": "prod-105",
    "name": "Fitbit Versa 4",
    "slug": "fitbit-versa-4",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 115000,
    "coverImage": "/images/products/fitbit-versa-4/cover.webp",
    "images": [
      "/images/products/fitbit-versa-4/image-1.webp",
      "/images/products/fitbit-versa-4/image-2.webp",
      "/images/products/fitbit-versa-4/image-3.webp"
    ],
    "category": "cat-007",
    "brand": "Générique",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-13",
    "oldPrice": 128800
  },
  {
    "id": "prod-106",
    "name": "Samsung Smart TV 43 pouces",
    "slug": "samsung-smart-tv-43-pouces",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 250000,
    "coverImage": "/images/products/samsung-smart-tv-43-pouces/cover.webp",
    "images": [
      "/images/products/samsung-smart-tv-43-pouces/image-1.webp",
      "/images/products/samsung-smart-tv-43-pouces/image-2.webp",
      "/images/products/samsung-smart-tv-43-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Samsung",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-14"
  },
  {
    "id": "prod-107",
    "name": "LG UHD 50 pouces",
    "slug": "lg-uhd-50-pouces",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 390000,
    "coverImage": "/images/products/lg-uhd-50-pouces/cover.webp",
    "images": [
      "/images/products/lg-uhd-50-pouces/image-1.webp",
      "/images/products/lg-uhd-50-pouces/image-2.webp",
      "/images/products/lg-uhd-50-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "LG",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-15"
  },
  {
    "id": "prod-108",
    "name": "Hisense Smart TV 32 pouces",
    "slug": "hisense-smart-tv-32-pouces",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 145000,
    "coverImage": "/images/products/hisense-smart-tv-32-pouces/cover.webp",
    "images": [
      "/images/products/hisense-smart-tv-32-pouces/image-1.webp",
      "/images/products/hisense-smart-tv-32-pouces/image-2.webp",
      "/images/products/hisense-smart-tv-32-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Hisense",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-16"
  },
  {
    "id": "prod-109",
    "name": "TCL QLED 55 pouces",
    "slug": "tcl-qled-55-pouces",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 360000,
    "coverImage": "/images/products/tcl-qled-55-pouces/cover.webp",
    "images": [
      "/images/products/tcl-qled-55-pouces/image-1.webp",
      "/images/products/tcl-qled-55-pouces/image-2.webp",
      "/images/products/tcl-qled-55-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Générique",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-17"
  },
  {
    "id": "prod-110",
    "name": "Samsung Crystal UHD 55 pouces",
    "slug": "samsung-crystal-uhd-55-pouces",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 420000,
    "coverImage": "/images/products/samsung-crystal-uhd-55-pouces/cover.webp",
    "images": [
      "/images/products/samsung-crystal-uhd-55-pouces/image-1.webp",
      "/images/products/samsung-crystal-uhd-55-pouces/image-2.webp",
      "/images/products/samsung-crystal-uhd-55-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Samsung",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-18",
    "oldPrice": 470400
  },
  {
    "id": "prod-111",
    "name": "LG OLED 48 pouces",
    "slug": "lg-oled-48-pouces",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 780000,
    "coverImage": "/images/products/lg-oled-48-pouces/cover.webp",
    "images": [
      "/images/products/lg-oled-48-pouces/image-1.webp",
      "/images/products/lg-oled-48-pouces/image-2.webp",
      "/images/products/lg-oled-48-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "LG",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-19"
  },
  {
    "id": "prod-112",
    "name": "Hisense 4K 50 pouces",
    "slug": "hisense-4k-50-pouces",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 330000,
    "coverImage": "/images/products/hisense-4k-50-pouces/cover.webp",
    "images": [
      "/images/products/hisense-4k-50-pouces/image-1.webp",
      "/images/products/hisense-4k-50-pouces/image-2.webp",
      "/images/products/hisense-4k-50-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Hisense",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-20"
  },
  {
    "id": "prod-113",
    "name": "TCL Android TV 43 pouces",
    "slug": "tcl-android-tv-43-pouces",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 220000,
    "coverImage": "/images/products/tcl-android-tv-43-pouces/cover.webp",
    "images": [
      "/images/products/tcl-android-tv-43-pouces/image-1.webp",
      "/images/products/tcl-android-tv-43-pouces/image-2.webp",
      "/images/products/tcl-android-tv-43-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Générique",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-21"
  },
  {
    "id": "prod-114",
    "name": "Philips Ambilight 55 pouces",
    "slug": "philips-ambilight-55-pouces",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 510000,
    "coverImage": "/images/products/philips-ambilight-55-pouces/cover.webp",
    "images": [
      "/images/products/philips-ambilight-55-pouces/image-1.webp",
      "/images/products/philips-ambilight-55-pouces/image-2.webp",
      "/images/products/philips-ambilight-55-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Philips",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-22"
  },
  {
    "id": "prod-115",
    "name": "Samsung Neo QLED 65 pouces",
    "slug": "samsung-neo-qled-65-pouces",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 1150000,
    "coverImage": "/images/products/samsung-neo-qled-65-pouces/cover.webp",
    "images": [
      "/images/products/samsung-neo-qled-65-pouces/image-1.webp",
      "/images/products/samsung-neo-qled-65-pouces/image-2.webp",
      "/images/products/samsung-neo-qled-65-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Samsung",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-23",
    "oldPrice": 1288000
  },
  {
    "id": "prod-116",
    "name": "LG NanoCell 55 pouces",
    "slug": "lg-nanocell-55-pouces",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 470000,
    "coverImage": "/images/products/lg-nanocell-55-pouces/cover.webp",
    "images": [
      "/images/products/lg-nanocell-55-pouces/image-1.webp",
      "/images/products/lg-nanocell-55-pouces/image-2.webp",
      "/images/products/lg-nanocell-55-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "LG",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-24"
  },
  {
    "id": "prod-117",
    "name": "Hisense A6K 58 pouces",
    "slug": "hisense-a6k-58-pouces",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 410000,
    "coverImage": "/images/products/hisense-a6k-58-pouces/cover.webp",
    "images": [
      "/images/products/hisense-a6k-58-pouces/image-1.webp",
      "/images/products/hisense-a6k-58-pouces/image-2.webp",
      "/images/products/hisense-a6k-58-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Hisense",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": "prod-118",
    "name": "TCL Google TV 65 pouces",
    "slug": "tcl-google-tv-65-pouces",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 590000,
    "coverImage": "/images/products/tcl-google-tv-65-pouces/cover.webp",
    "images": [
      "/images/products/tcl-google-tv-65-pouces/image-1.webp",
      "/images/products/tcl-google-tv-65-pouces/image-2.webp",
      "/images/products/tcl-google-tv-65-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Générique",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-26"
  },
  {
    "id": "prod-119",
    "name": "Sony Bravia 55 pouces",
    "slug": "sony-bravia-55-pouces",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 850000,
    "coverImage": "/images/products/sony-bravia-55-pouces/cover.webp",
    "images": [
      "/images/products/sony-bravia-55-pouces/image-1.webp",
      "/images/products/sony-bravia-55-pouces/image-2.webp",
      "/images/products/sony-bravia-55-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Sony",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-27"
  },
  {
    "id": "prod-120",
    "name": "Samsung Smart TV 32 pouces",
    "slug": "samsung-smart-tv-32-pouces",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 165000,
    "coverImage": "/images/products/samsung-smart-tv-32-pouces/cover.webp",
    "images": [
      "/images/products/samsung-smart-tv-32-pouces/image-1.webp",
      "/images/products/samsung-smart-tv-32-pouces/image-2.webp",
      "/images/products/samsung-smart-tv-32-pouces/image-3.webp"
    ],
    "category": "cat-008",
    "brand": "Samsung",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-28",
    "oldPrice": 184800
  },
  {
    "id": "prod-121",
    "name": "Canon EOS 2000D",
    "slug": "canon-eos-2000d",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 380000,
    "coverImage": "/images/products/canon-eos-2000d/cover.webp",
    "images": [
      "/images/products/canon-eos-2000d/image-1.webp",
      "/images/products/canon-eos-2000d/image-2.webp",
      "/images/products/canon-eos-2000d/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Canon",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-29"
  },
  {
    "id": "prod-122",
    "name": "Sony Alpha A6400",
    "slug": "sony-alpha-a6400",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 650000,
    "coverImage": "/images/products/sony-alpha-a6400/cover.webp",
    "images": [
      "/images/products/sony-alpha-a6400/image-1.webp",
      "/images/products/sony-alpha-a6400/image-2.webp",
      "/images/products/sony-alpha-a6400/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Sony",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-30"
  },
  {
    "id": "prod-123",
    "name": "Canon EOS R50",
    "slug": "canon-eos-r50",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 590000,
    "coverImage": "/images/products/canon-eos-r50/cover.webp",
    "images": [
      "/images/products/canon-eos-r50/image-1.webp",
      "/images/products/canon-eos-r50/image-2.webp",
      "/images/products/canon-eos-r50/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Canon",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-12-01"
  },
  {
    "id": "prod-124",
    "name": "Nikon D3500",
    "slug": "nikon-d3500",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 350000,
    "coverImage": "/images/products/nikon-d3500/cover.webp",
    "images": [
      "/images/products/nikon-d3500/image-1.webp",
      "/images/products/nikon-d3500/image-2.webp",
      "/images/products/nikon-d3500/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Générique",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-01"
  },
  {
    "id": "prod-125",
    "name": "Sony ZV-1",
    "slug": "sony-zv-1",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 520000,
    "coverImage": "/images/products/sony-zv-1/cover.webp",
    "images": [
      "/images/products/sony-zv-1/image-1.webp",
      "/images/products/sony-zv-1/image-2.webp",
      "/images/products/sony-zv-1/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Sony",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-02",
    "oldPrice": 582400
  },
  {
    "id": "prod-126",
    "name": "Canon PowerShot SX540",
    "slug": "canon-powershot-sx540",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 310000,
    "coverImage": "/images/products/canon-powershot-sx540/cover.webp",
    "images": [
      "/images/products/canon-powershot-sx540/image-1.webp",
      "/images/products/canon-powershot-sx540/image-2.webp",
      "/images/products/canon-powershot-sx540/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Canon",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-03"
  },
  {
    "id": "prod-127",
    "name": "Fujifilm X-T30 II",
    "slug": "fujifilm-x-t30-ii",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 780000,
    "coverImage": "/images/products/fujifilm-x-t30-ii/cover.webp",
    "images": [
      "/images/products/fujifilm-x-t30-ii/image-1.webp",
      "/images/products/fujifilm-x-t30-ii/image-2.webp",
      "/images/products/fujifilm-x-t30-ii/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Générique",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-04"
  },
  {
    "id": "prod-128",
    "name": "Nikon Z50",
    "slug": "nikon-z50",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 620000,
    "coverImage": "/images/products/nikon-z50/cover.webp",
    "images": [
      "/images/products/nikon-z50/image-1.webp",
      "/images/products/nikon-z50/image-2.webp",
      "/images/products/nikon-z50/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Nikon",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-05"
  },
  {
    "id": "prod-129",
    "name": "Sony Alpha A7 III",
    "slug": "sony-alpha-a7-iii",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 1250000,
    "coverImage": "/images/products/sony-alpha-a7-iii/cover.webp",
    "images": [
      "/images/products/sony-alpha-a7-iii/image-1.webp",
      "/images/products/sony-alpha-a7-iii/image-2.webp",
      "/images/products/sony-alpha-a7-iii/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Sony",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-06"
  },
  {
    "id": "prod-130",
    "name": "Canon EOS 90D",
    "slug": "canon-eos-90d",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 850000,
    "coverImage": "/images/products/canon-eos-90d/cover.webp",
    "images": [
      "/images/products/canon-eos-90d/image-1.webp",
      "/images/products/canon-eos-90d/image-2.webp",
      "/images/products/canon-eos-90d/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Canon",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-07",
    "oldPrice": 952000
  },
  {
    "id": "prod-131",
    "name": "GoPro Hero 12",
    "slug": "gopro-hero-12",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 390000,
    "coverImage": "/images/products/gopro-hero-12/cover.webp",
    "images": [
      "/images/products/gopro-hero-12/image-1.webp",
      "/images/products/gopro-hero-12/image-2.webp",
      "/images/products/gopro-hero-12/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Générique",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-08"
  },
  {
    "id": "prod-132",
    "name": "DJI Osmo Pocket 3",
    "slug": "dji-osmo-pocket-3",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 480000,
    "coverImage": "/images/products/dji-osmo-pocket-3/cover.webp",
    "images": [
      "/images/products/dji-osmo-pocket-3/image-1.webp",
      "/images/products/dji-osmo-pocket-3/image-2.webp",
      "/images/products/dji-osmo-pocket-3/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Générique",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-09"
  },
  {
    "id": "prod-133",
    "name": "Canon EOS R10",
    "slug": "canon-eos-r10",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 720000,
    "coverImage": "/images/products/canon-eos-r10/cover.webp",
    "images": [
      "/images/products/canon-eos-r10/image-1.webp",
      "/images/products/canon-eos-r10/image-2.webp",
      "/images/products/canon-eos-r10/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Générique",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-10"
  },
  {
    "id": "prod-134",
    "name": "Nikon Coolpix P950",
    "slug": "nikon-coolpix-p950",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 680000,
    "coverImage": "/images/products/nikon-coolpix-p950/cover.webp",
    "images": [
      "/images/products/nikon-coolpix-p950/image-1.webp",
      "/images/products/nikon-coolpix-p950/image-2.webp",
      "/images/products/nikon-coolpix-p950/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Nikon",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-11"
  },
  {
    "id": "prod-135",
    "name": "Sony ZV-E10",
    "slug": "sony-zv-e10",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 560000,
    "coverImage": "/images/products/sony-zv-e10/cover.webp",
    "images": [
      "/images/products/sony-zv-e10/image-1.webp",
      "/images/products/sony-zv-e10/image-2.webp",
      "/images/products/sony-zv-e10/image-3.webp"
    ],
    "category": "cat-009",
    "brand": "Sony",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-12",
    "oldPrice": 627200
  },
  {
    "id": "prod-136",
    "name": "Logitech MX Master 3S",
    "slug": "logitech-mx-master-3s",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 55000,
    "coverImage": "/images/products/logitech-mx-master-3s/cover.webp",
    "images": [
      "/images/products/logitech-mx-master-3s/image-1.webp",
      "/images/products/logitech-mx-master-3s/image-2.webp",
      "/images/products/logitech-mx-master-3s/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Logitech",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-13"
  },
  {
    "id": "prod-137",
    "name": "Clavier Logitech K380",
    "slug": "clavier-logitech-k380",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 22000,
    "coverImage": "/images/products/clavier-logitech-k380/cover.webp",
    "images": [
      "/images/products/clavier-logitech-k380/image-1.webp",
      "/images/products/clavier-logitech-k380/image-2.webp",
      "/images/products/clavier-logitech-k380/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Logitech",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-14"
  },
  {
    "id": "prod-138",
    "name": "Souris HP 150",
    "slug": "souris-hp-150",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 9000,
    "coverImage": "/images/products/souris-hp-150/cover.webp",
    "images": [
      "/images/products/souris-hp-150/image-1.webp",
      "/images/products/souris-hp-150/image-2.webp",
      "/images/products/souris-hp-150/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "HP",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-15"
  },
  {
    "id": "prod-139",
    "name": "SSD externe 1 To Kingston",
    "slug": "ssd-externe-1-to-kingston",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 65000,
    "coverImage": "/images/products/ssd-externe-1-to-kingston/cover.webp",
    "images": [
      "/images/products/ssd-externe-1-to-kingston/image-1.webp",
      "/images/products/ssd-externe-1-to-kingston/image-2.webp",
      "/images/products/ssd-externe-1-to-kingston/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "prod-140",
    "name": "Disque dur externe 2 To Seagate",
    "slug": "disque-dur-externe-2-to-seagate",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 58000,
    "coverImage": "/images/products/disque-dur-externe-2-to-seagate/cover.webp",
    "images": [
      "/images/products/disque-dur-externe-2-to-seagate/image-1.webp",
      "/images/products/disque-dur-externe-2-to-seagate/image-2.webp",
      "/images/products/disque-dur-externe-2-to-seagate/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-17",
    "oldPrice": 64960
  },
  {
    "id": "prod-141",
    "name": "Webcam Logitech C920",
    "slug": "webcam-logitech-c920",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 45000,
    "coverImage": "/images/products/webcam-logitech-c920/cover.webp",
    "images": [
      "/images/products/webcam-logitech-c920/image-1.webp",
      "/images/products/webcam-logitech-c920/image-2.webp",
      "/images/products/webcam-logitech-c920/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-18"
  },
  {
    "id": "prod-142",
    "name": "Hub USB-C Anker 7-en-1",
    "slug": "hub-usb-c-anker-7-en-1",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 42000,
    "coverImage": "/images/products/hub-usb-c-anker-7-en-1/cover.webp",
    "images": [
      "/images/products/hub-usb-c-anker-7-en-1/image-1.webp",
      "/images/products/hub-usb-c-anker-7-en-1/image-2.webp",
      "/images/products/hub-usb-c-anker-7-en-1/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Anker",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-19"
  },
  {
    "id": "prod-143",
    "name": "Support PC réglable",
    "slug": "support-pc-reglable",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 12000,
    "coverImage": "/images/products/support-pc-reglable/cover.webp",
    "images": [
      "/images/products/support-pc-reglable/image-1.webp",
      "/images/products/support-pc-reglable/image-2.webp",
      "/images/products/support-pc-reglable/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-20"
  },
  {
    "id": "prod-144",
    "name": "Routeur TP-Link Archer C6",
    "slug": "routeur-tp-link-archer-c6",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 35000,
    "coverImage": "/images/products/routeur-tp-link-archer-c6/cover.webp",
    "images": [
      "/images/products/routeur-tp-link-archer-c6/image-1.webp",
      "/images/products/routeur-tp-link-archer-c6/image-2.webp",
      "/images/products/routeur-tp-link-archer-c6/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-21"
  },
  {
    "id": "prod-145",
    "name": "Clé USB SanDisk 128 Go",
    "slug": "cle-usb-sandisk-128-go",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 12000,
    "coverImage": "/images/products/cle-usb-sandisk-128-go/cover.webp",
    "images": [
      "/images/products/cle-usb-sandisk-128-go/image-1.webp",
      "/images/products/cle-usb-sandisk-128-go/image-2.webp",
      "/images/products/cle-usb-sandisk-128-go/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-22",
    "oldPrice": 13440
  },
  {
    "id": "prod-146",
    "name": "Écran Dell 24 pouces",
    "slug": "ecran-dell-24-pouces",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 145000,
    "coverImage": "/images/products/ecran-dell-24-pouces/cover.webp",
    "images": [
      "/images/products/ecran-dell-24-pouces/image-1.webp",
      "/images/products/ecran-dell-24-pouces/image-2.webp",
      "/images/products/ecran-dell-24-pouces/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Dell",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-23"
  },
  {
    "id": "prod-147",
    "name": "Clavier mécanique Redragon",
    "slug": "clavier-mecanique-redragon",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 38000,
    "coverImage": "/images/products/clavier-mecanique-redragon/cover.webp",
    "images": [
      "/images/products/clavier-mecanique-redragon/image-1.webp",
      "/images/products/clavier-mecanique-redragon/image-2.webp",
      "/images/products/clavier-mecanique-redragon/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-24"
  },
  {
    "id": "prod-148",
    "name": "Tapis de souris XL",
    "slug": "tapis-de-souris-xl",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 8000,
    "coverImage": "/images/products/tapis-de-souris-xl/cover.webp",
    "images": [
      "/images/products/tapis-de-souris-xl/image-1.webp",
      "/images/products/tapis-de-souris-xl/image-2.webp",
      "/images/products/tapis-de-souris-xl/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-25"
  },
  {
    "id": "prod-149",
    "name": "Onduleur APC 650VA",
    "slug": "onduleur-apc-650va",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 65000,
    "coverImage": "/images/products/onduleur-apc-650va/cover.webp",
    "images": [
      "/images/products/onduleur-apc-650va/image-1.webp",
      "/images/products/onduleur-apc-650va/image-2.webp",
      "/images/products/onduleur-apc-650va/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Générique",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-26"
  },
  {
    "id": "prod-150",
    "name": "Chargeur USB-C 65W Anker",
    "slug": "chargeur-usb-c-65w-anker",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 28000,
    "coverImage": "/images/products/chargeur-usb-c-65w-anker/cover.webp",
    "images": [
      "/images/products/chargeur-usb-c-65w-anker/image-1.webp",
      "/images/products/chargeur-usb-c-65w-anker/image-2.webp",
      "/images/products/chargeur-usb-c-65w-anker/image-3.webp"
    ],
    "category": "cat-010",
    "brand": "Anker",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-27",
    "oldPrice": 31360
  },
  {
    "id": "prod-151",
    "name": "Réfrigérateur Hisense 120L",
    "slug": "refrigerateur-hisense-120l",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 210000,
    "coverImage": "/images/products/refrigerateur-hisense-120l/cover.webp",
    "images": [
      "/images/products/refrigerateur-hisense-120l/image-1.webp",
      "/images/products/refrigerateur-hisense-120l/image-2.webp",
      "/images/products/refrigerateur-hisense-120l/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Hisense",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-28"
  },
  {
    "id": "prod-152",
    "name": "Micro-ondes Samsung 23L",
    "slug": "micro-ondes-samsung-23l",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 95000,
    "coverImage": "/images/products/micro-ondes-samsung-23l/cover.webp",
    "images": [
      "/images/products/micro-ondes-samsung-23l/image-1.webp",
      "/images/products/micro-ondes-samsung-23l/image-2.webp",
      "/images/products/micro-ondes-samsung-23l/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Samsung",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-29"
  },
  {
    "id": "prod-153",
    "name": "Mixeur Philips 500W",
    "slug": "mixeur-philips-500w",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 32000,
    "coverImage": "/images/products/mixeur-philips-500w/cover.webp",
    "images": [
      "/images/products/mixeur-philips-500w/image-1.webp",
      "/images/products/mixeur-philips-500w/image-2.webp",
      "/images/products/mixeur-philips-500w/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Philips",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-30"
  },
  {
    "id": "prod-154",
    "name": "Fer à repasser Philips",
    "slug": "fer-a-repasser-philips",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 18000,
    "coverImage": "/images/products/fer-a-repasser-philips/cover.webp",
    "images": [
      "/images/products/fer-a-repasser-philips/image-1.webp",
      "/images/products/fer-a-repasser-philips/image-2.webp",
      "/images/products/fer-a-repasser-philips/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Philips",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-12-01"
  },
  {
    "id": "prod-155",
    "name": "Climatiseur LG 1.5 CV",
    "slug": "climatiseur-lg-1-5-cv",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 390000,
    "coverImage": "/images/products/climatiseur-lg-1-5-cv/cover.webp",
    "images": [
      "/images/products/climatiseur-lg-1-5-cv/image-1.webp",
      "/images/products/climatiseur-lg-1-5-cv/image-2.webp",
      "/images/products/climatiseur-lg-1-5-cv/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "LG",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-01",
    "oldPrice": 436800
  },
  {
    "id": "prod-156",
    "name": "Ventilateur Binatone 16 pouces",
    "slug": "ventilateur-binatone-16-pouces",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 28000,
    "coverImage": "/images/products/ventilateur-binatone-16-pouces/cover.webp",
    "images": [
      "/images/products/ventilateur-binatone-16-pouces/image-1.webp",
      "/images/products/ventilateur-binatone-16-pouces/image-2.webp",
      "/images/products/ventilateur-binatone-16-pouces/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Générique",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-02"
  },
  {
    "id": "prod-157",
    "name": "Machine à laver Hisense 8kg",
    "slug": "machine-a-laver-hisense-8kg",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 350000,
    "coverImage": "/images/products/machine-a-laver-hisense-8kg/cover.webp",
    "images": [
      "/images/products/machine-a-laver-hisense-8kg/image-1.webp",
      "/images/products/machine-a-laver-hisense-8kg/image-2.webp",
      "/images/products/machine-a-laver-hisense-8kg/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Hisense",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-03"
  },
  {
    "id": "prod-158",
    "name": "Bouilloire électrique 1.7L",
    "slug": "bouilloire-electrique-1-7l",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 15000,
    "coverImage": "/images/products/bouilloire-electrique-1-7l/cover.webp",
    "images": [
      "/images/products/bouilloire-electrique-1-7l/image-1.webp",
      "/images/products/bouilloire-electrique-1-7l/image-2.webp",
      "/images/products/bouilloire-electrique-1-7l/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Générique",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-04"
  },
  {
    "id": "prod-159",
    "name": "Aspirateur Samsung 1800W",
    "slug": "aspirateur-samsung-1800w",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 85000,
    "coverImage": "/images/products/aspirateur-samsung-1800w/cover.webp",
    "images": [
      "/images/products/aspirateur-samsung-1800w/image-1.webp",
      "/images/products/aspirateur-samsung-1800w/image-2.webp",
      "/images/products/aspirateur-samsung-1800w/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Samsung",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-05"
  },
  {
    "id": "prod-160",
    "name": "Congélateur Hisense 200L",
    "slug": "congelateur-hisense-200l",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 290000,
    "coverImage": "/images/products/congelateur-hisense-200l/cover.webp",
    "images": [
      "/images/products/congelateur-hisense-200l/image-1.webp",
      "/images/products/congelateur-hisense-200l/image-2.webp",
      "/images/products/congelateur-hisense-200l/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Hisense",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-06",
    "oldPrice": 324800
  },
  {
    "id": "prod-161",
    "name": "Cuisinière à gaz 4 feux",
    "slug": "cuisiniere-a-gaz-4-feux",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 125000,
    "coverImage": "/images/products/cuisiniere-a-gaz-4-feux/cover.webp",
    "images": [
      "/images/products/cuisiniere-a-gaz-4-feux/image-1.webp",
      "/images/products/cuisiniere-a-gaz-4-feux/image-2.webp",
      "/images/products/cuisiniere-a-gaz-4-feux/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Générique",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-07"
  },
  {
    "id": "prod-162",
    "name": "Air fryer Philips 4.1L",
    "slug": "air-fryer-philips-4-1l",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 95000,
    "coverImage": "/images/products/air-fryer-philips-4-1l/cover.webp",
    "images": [
      "/images/products/air-fryer-philips-4-1l/image-1.webp",
      "/images/products/air-fryer-philips-4-1l/image-2.webp",
      "/images/products/air-fryer-philips-4-1l/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Philips",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-08"
  },
  {
    "id": "prod-163",
    "name": "Distributeur d'eau Midea",
    "slug": "distributeur-d-eau-midea",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 115000,
    "coverImage": "/images/products/distributeur-d-eau-midea/cover.webp",
    "images": [
      "/images/products/distributeur-d-eau-midea/image-1.webp",
      "/images/products/distributeur-d-eau-midea/image-2.webp",
      "/images/products/distributeur-d-eau-midea/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Générique",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-09"
  },
  {
    "id": "prod-164",
    "name": "Grille-pain Moulinex",
    "slug": "grille-pain-moulinex",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 22000,
    "coverImage": "/images/products/grille-pain-moulinex/cover.webp",
    "images": [
      "/images/products/grille-pain-moulinex/image-1.webp",
      "/images/products/grille-pain-moulinex/image-2.webp",
      "/images/products/grille-pain-moulinex/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Moulinex",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-10"
  },
  {
    "id": "prod-165",
    "name": "Climatiseur Hisense 2 CV",
    "slug": "climatiseur-hisense-2-cv",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 520000,
    "coverImage": "/images/products/climatiseur-hisense-2-cv/cover.webp",
    "images": [
      "/images/products/climatiseur-hisense-2-cv/image-1.webp",
      "/images/products/climatiseur-hisense-2-cv/image-2.webp",
      "/images/products/climatiseur-hisense-2-cv/image-3.webp"
    ],
    "category": "cat-011",
    "brand": "Hisense",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-11",
    "oldPrice": 582400
  },
  {
    "id": "prod-166",
    "name": "PlayStation 5 Slim",
    "slug": "playstation-5-slim",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 420000,
    "coverImage": "/images/products/playstation-5-slim/cover.webp",
    "images": [
      "/images/products/playstation-5-slim/image-1.webp",
      "/images/products/playstation-5-slim/image-2.webp",
      "/images/products/playstation-5-slim/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Sony",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-12"
  },
  {
    "id": "prod-167",
    "name": "Xbox Series S",
    "slug": "xbox-series-s",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 260000,
    "coverImage": "/images/products/xbox-series-s/cover.webp",
    "images": [
      "/images/products/xbox-series-s/image-1.webp",
      "/images/products/xbox-series-s/image-2.webp",
      "/images/products/xbox-series-s/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-13"
  },
  {
    "id": "prod-168",
    "name": "Nintendo Switch OLED",
    "slug": "nintendo-switch-oled",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 230000,
    "coverImage": "/images/products/nintendo-switch-oled/cover.webp",
    "images": [
      "/images/products/nintendo-switch-oled/image-1.webp",
      "/images/products/nintendo-switch-oled/image-2.webp",
      "/images/products/nintendo-switch-oled/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-14"
  },
  {
    "id": "prod-169",
    "name": "Manette DualSense PS5",
    "slug": "manette-dualsense-ps5",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 42000,
    "coverImage": "/images/products/manette-dualsense-ps5/cover.webp",
    "images": [
      "/images/products/manette-dualsense-ps5/image-1.webp",
      "/images/products/manette-dualsense-ps5/image-2.webp",
      "/images/products/manette-dualsense-ps5/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Sony",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-15"
  },
  {
    "id": "prod-170",
    "name": "Manette Xbox sans fil",
    "slug": "manette-xbox-sans-fil",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 38000,
    "coverImage": "/images/products/manette-xbox-sans-fil/cover.webp",
    "images": [
      "/images/products/manette-xbox-sans-fil/image-1.webp",
      "/images/products/manette-xbox-sans-fil/image-2.webp",
      "/images/products/manette-xbox-sans-fil/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-16",
    "oldPrice": 42560
  },
  {
    "id": "prod-171",
    "name": "Casque gaming Logitech G435",
    "slug": "casque-gaming-logitech-g435",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 55000,
    "coverImage": "/images/products/casque-gaming-logitech-g435/cover.webp",
    "images": [
      "/images/products/casque-gaming-logitech-g435/image-1.webp",
      "/images/products/casque-gaming-logitech-g435/image-2.webp",
      "/images/products/casque-gaming-logitech-g435/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Logitech",
    "stock": 18,
    "featured": true,
    "createdAt": "2026-11-17"
  },
  {
    "id": "prod-172",
    "name": "Clavier gaming Redragon K552",
    "slug": "clavier-gaming-redragon-k552",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 32000,
    "coverImage": "/images/products/clavier-gaming-redragon-k552/cover.webp",
    "images": [
      "/images/products/clavier-gaming-redragon-k552/image-1.webp",
      "/images/products/clavier-gaming-redragon-k552/image-2.webp",
      "/images/products/clavier-gaming-redragon-k552/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-18"
  },
  {
    "id": "prod-173",
    "name": "Souris gaming Logitech G203",
    "slug": "souris-gaming-logitech-g203",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 18000,
    "coverImage": "/images/products/souris-gaming-logitech-g203/cover.webp",
    "images": [
      "/images/products/souris-gaming-logitech-g203/image-1.webp",
      "/images/products/souris-gaming-logitech-g203/image-2.webp",
      "/images/products/souris-gaming-logitech-g203/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Logitech",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-19"
  },
  {
    "id": "prod-174",
    "name": "Écran gaming Asus 24 pouces",
    "slug": "ecran-gaming-asus-24-pouces",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 210000,
    "coverImage": "/images/products/ecran-gaming-asus-24-pouces/cover.webp",
    "images": [
      "/images/products/ecran-gaming-asus-24-pouces/image-1.webp",
      "/images/products/ecran-gaming-asus-24-pouces/image-2.webp",
      "/images/products/ecran-gaming-asus-24-pouces/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Asus",
    "stock": 4,
    "featured": false,
    "createdAt": "2026-11-20"
  },
  {
    "id": "prod-175",
    "name": "Nintendo Switch Lite",
    "slug": "nintendo-switch-lite",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 145000,
    "coverImage": "/images/products/nintendo-switch-lite/cover.webp",
    "images": [
      "/images/products/nintendo-switch-lite/image-1.webp",
      "/images/products/nintendo-switch-lite/image-2.webp",
      "/images/products/nintendo-switch-lite/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 7,
    "featured": false,
    "createdAt": "2026-11-21",
    "oldPrice": 162400
  },
  {
    "id": "prod-176",
    "name": "Volant Logitech G29",
    "slug": "volant-logitech-g29",
    "description": "Un équipement fiable et performant, adapté à un usage quotidien.",
    "price": 230000,
    "coverImage": "/images/products/volant-logitech-g29/cover.webp",
    "images": [
      "/images/products/volant-logitech-g29/image-1.webp",
      "/images/products/volant-logitech-g29/image-2.webp",
      "/images/products/volant-logitech-g29/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Logitech",
    "stock": 12,
    "featured": false,
    "createdAt": "2026-11-22"
  },
  {
    "id": "prod-177",
    "name": "PlayStation Portal",
    "slug": "playstation-portal",
    "description": "Profitez d'une expérience fluide, d'une conception soignée et de fonctionnalités pratiques.",
    "price": 280000,
    "coverImage": "/images/products/playstation-portal/cover.webp",
    "images": [
      "/images/products/playstation-portal/image-1.webp",
      "/images/products/playstation-portal/image-2.webp",
      "/images/products/playstation-portal/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Sony",
    "stock": 18,
    "featured": false,
    "createdAt": "2026-11-23"
  },
  {
    "id": "prod-178",
    "name": "Xbox Wireless Headset",
    "slug": "xbox-wireless-headset",
    "description": "Un excellent choix pour profiter de la technologie au quotidien, à la maison comme au travail.",
    "price": 85000,
    "coverImage": "/images/products/xbox-wireless-headset/cover.webp",
    "images": [
      "/images/products/xbox-wireless-headset/image-1.webp",
      "/images/products/xbox-wireless-headset/image-2.webp",
      "/images/products/xbox-wireless-headset/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 25,
    "featured": false,
    "createdAt": "2026-11-24"
  },
  {
    "id": "prod-179",
    "name": "SSD WD Black 1 To",
    "slug": "ssd-wd-black-1-to",
    "description": "Conçu pour offrir confort, efficacité et simplicité d'utilisation.",
    "price": 95000,
    "coverImage": "/images/products/ssd-wd-black-1-to/cover.webp",
    "images": [
      "/images/products/ssd-wd-black-1-to/image-1.webp",
      "/images/products/ssd-wd-black-1-to/image-2.webp",
      "/images/products/ssd-wd-black-1-to/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 0,
    "featured": false,
    "createdAt": "2026-11-25"
  },
  {
    "id": "prod-180",
    "name": "Chaise gaming ergonomique",
    "slug": "chaise-gaming-ergonomique",
    "description": "Un produit polyvalent qui associe performances, qualité et bon rapport qualité-prix.",
    "price": 150000,
    "coverImage": "/images/products/chaise-gaming-ergonomique/cover.webp",
    "images": [
      "/images/products/chaise-gaming-ergonomique/image-1.webp",
      "/images/products/chaise-gaming-ergonomique/image-2.webp",
      "/images/products/chaise-gaming-ergonomique/image-3.webp"
    ],
    "category": "cat-012",
    "brand": "Générique",
    "stock": 4,
    "featured": true,
    "createdAt": "2026-11-26",
    "oldPrice": 168000
  }
];
