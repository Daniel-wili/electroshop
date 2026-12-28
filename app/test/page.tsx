
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Headphones,
  Laptop,
  Menu,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Tablet,
  Truck,
  Zap,
  Cable,
  Gamepad2,
  Mail,
  Heart,
  Search,
  Headset,
} from "lucide-react";
import { Produits } from "@/constant/data";


// =====================================================
// CONFIGURATION
// =====================================================

const categories = [
  { name: "Smartphones", slug: "smartphones", icon: Smartphone },
  { name: "Ordinateurs", slug: "ordinateurs", icon: Laptop },
  { name: "Tablettes", slug: "tablettes", icon: Tablet },
  { name: "Audio", slug: "audio", icon: Headphones },
  { name: "Accessoires", slug: "accessoires", icon: Cable },
  { name: "Gaming", slug: "gaming", icon: Gamepad2 },
];

const brands = [
  "Apple",
  "Samsung",
  "HP",
  "Lenovo",
  "ASUS",
  "Huawei",
  "Xiaomi",
];

const benefits = [
  {
    title: "Livraison rapide",
    description: "Recevez vos produits partout au Cameroun.",
    icon: Truck,
  },
  {
    title: "Paiement sécurisé",
    description: "Achetez en toute confiance.",
    icon: ShieldCheck,
  },
  {
    title: "Support réactif",
    description: "Une équipe disponible pour vous accompagner.",
    icon: Headset,
  },
  {
    title: "Qualité garantie",
    description: "Des produits fiables et durables.",
    icon: BadgeCheck,
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fr-FR").format(price) + " FCFA";

// =====================================================
// SECTION TITLE
// =====================================================

function SectionTitle({
  title,
  description,
  href,
  linkLabel,
}: {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <span className="h-8 w-1.5 rounded-full bg-yellow-500" />
          <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {title}
          </h2>
        </div>

        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          {description}
        </p>
      </div>

      {href && (
        <Link
          href={href}
          className="hidden items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-yellow-600 sm:flex"
        >
          {linkLabel}
          <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}

// =====================================================
// HERO SECTION
// =====================================================

function HeroSection() {
  const heroProducts = Produits.slice(0, 3);

  return (
    <section className="relative isolate overflow-hidden bg-slate-950">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950 to-yellow-500/70" />

      <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-yellow-400/20 blur-[120px]" />

      <div className="mx-auto grid min-h-[480px] max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div className="relative z-10 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-wide text-slate-950">
            <Zap size={15} fill="currentColor" />
            Votre boutique high-tech
          </span>

          <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            La technologie qui vous rapproche de{" "}
            <span className="text-yellow-400">
              l'essentiel.
            </span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            Découvrez des smartphones, ordinateurs et accessoires
            sélectionnés pour vous offrir plus de performance,
            plus de confort et un meilleur quotidien.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/produits"
              className="inline-flex h-13 items-center justify-center gap-3 rounded-full bg-yellow-400 px-7 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-yellow-400/20 transition hover:-translate-y-1 hover:bg-yellow-300"
            >
              Découvrir la boutique
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/promotions"
              className="inline-flex h-13 items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-slate-950"
            >
              Nos promotions
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <ShieldCheck className="text-yellow-400" size={18} />
              Achat en confiance
            </span>
            <span className="flex items-center gap-2">
              <BadgeCheck className="text-yellow-400" size={18} />
              Qualité au rendez-vous
            </span>
          </div>
        </div>

        <div className="relative flex min-h-[320px] items-center justify-center">
          <div className="absolute h-72 w-72 rounded-full bg-yellow-400/20 blur-[90px]" />

          <div className="relative z-10 grid w-full grid-cols-2 items-center gap-3">
            {heroProducts.map((product, index) => (
              <Link
                key={product.id}
                href={`/produits/${product.slug}`}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white p-4 shadow-2xl transition hover:-translate-y-2 ${
                  index === 0
                    ? "col-span-2 mx-auto w-[75%]"
                    : "col-span-1"
                }`}
              >
                <div className={`relative ${index === 0 ? "h-48" : "h-32"}`}>
                  <Image
                    src={product.coverImage}
                    alt={product.name}
                    fill
                    unoptimized
                    className="object-contain transition duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 45vw, 300px"
                  />
                </div>
                <p className="mt-2 truncate text-center text-xs font-bold text-slate-800">
                  {product.name}
                </p>
              </Link>
            ))}
          </div>

          <div className="absolute right-0 top-3 z-20 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full border-4 border-white bg-yellow-400 text-center text-slate-950 shadow-xl sm:right-4">
            <span className="text-xs font-black">ELECTRO</span>
            <span className="text-xl font-black">SHOP</span>
            <span className="text-[9px] font-bold">HIGH-TECH</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================
// CATEGORIES SECTION
// =====================================================

function CategoriesSection() {
  return (
    <section className="space-y-7">
      <SectionTitle
        title="Explorez nos catégories"
        description="Tout ce qu'il vous faut, réuni au même endroit."
        href="/categories"
        linkLabel="Toutes les catégories"
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map(({ name, slug, icon: Icon }) => (
          <Link
            key={slug}
            href={`/produits?categorie=${slug}`}
            className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg sm:p-6"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 transition group-hover:bg-yellow-400 group-hover:text-slate-950">
              <Icon size={30} strokeWidth={1.7} />
            </div>

            <div className="flex items-center gap-1 text-center text-sm font-bold text-slate-800">
              {name}
              <ChevronRight
                size={14}
                className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// =====================================================
// PRODUCT CARD
// =====================================================

function ProductCard({
  product,
}: {
  product: (typeof Produits)[number];
}) {
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : null;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <Link
          href={`/produits/${product.slug}`}
          className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-50 p-5"
        >
          {discount !== null && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-yellow-400 px-3 py-1.5 text-xs font-black text-slate-950">
              -{discount}%
            </span>
          )}

          <Image
            src={product.coverImage}
            alt={product.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-5 transition duration-500 group-hover:scale-110"
          />
        </Link>

        <button
          type="button"
          aria-label="Ajouter aux favoris"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:bg-yellow-400 hover:text-slate-950"
        >
          <Heart size={18} />
        </button>
      </div>

      <div className="space-y-3 p-4">
        <Link href={`/produits/${product.slug}`}>
          <h3 className="line-clamp-1 font-bold text-slate-950 transition hover:text-yellow-700">
            {product.name}
          </h3>
        </Link>

        <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-slate-500">
          {product.description}
        </p>

        {product.featured && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-yellow-600">
            <Star size={14} fill="currentColor" />
            Sélection ElectroShop
          </span>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-lg font-black text-yellow-700">
            {formatPrice(product.price)}
          </span>

          {product.oldPrice && (
            <span className="text-xs text-slate-400 line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        <Link
          href={`/produits/${product.slug}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-3 text-sm font-black text-slate-950 transition hover:bg-yellow-300"
        >
          <ShoppingCart size={17} />
          Découvrir ce produit
        </Link>
      </div>
    </article>
  );
}

// =====================================================
// FEATURED PRODUCTS SECTION
// =====================================================

function FeaturedProducts() {
  const featuredProducts = Produits.filter(
    (product) => product.featured
  ).slice(0, 4);

  const displayedProducts =
    featuredProducts.length > 0
      ? featuredProducts
      : Produits.slice(0, 4);

  return (
    <section className="space-y-7">
      <SectionTitle
        title="Nos produits incontournables"
        description="Découvrez les équipements qui méritent votre attention."
        href="/produits"
        linkLabel="Voir toute la boutique"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center sm:hidden">
        <Link
          href="/produits"
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white"
        >
          Explorer tous les produits
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

// =====================================================
// PROMOTION SECTION
// =====================================================

function PromotionSection() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 sm:px-10 lg:px-14">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-900 to-yellow-500/80" />

      <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-yellow-400/30 blur-[100px]" />

      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400 text-slate-950">
            <Zap size={30} fill="currentColor" />
          </div>

          <h2 className="max-w-lg text-3xl font-black leading-tight text-white sm:text-4xl">
            Faites-vous plaisir avec{" "}
            <span className="text-yellow-400">
              nos offres !
            </span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Le moment idéal pour renouveler vos équipements
            et découvrir de nouvelles technologies.
          </p>

          <Link
            href="/promotions"
            className="inline-flex items-center gap-3 rounded-full bg-yellow-400 px-7 py-3.5 text-sm font-black text-slate-950 transition hover:bg-yellow-300"
          >
            Profiter des offres
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {Produits.slice(4, 7).map((product) => (
            <Link
              key={product.id}
              href={`/produits/${product.slug}`}
              className="relative flex h-40 items-center justify-center rounded-2xl bg-white p-3 transition hover:-translate-y-2 sm:h-48"
            >
              <Image
                src={product.coverImage}
                alt={product.name}
                fill
                unoptimized
                className="object-contain p-3"
                sizes="180px"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================================================
// BRANDS SECTION
// =====================================================

function BrandsSection() {
  return (
    <section className="space-y-6">
      <SectionTitle
        title="Les marques que vous aimez"
        description="Retrouvez les grandes références de la technologie."
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {brands.map((brand) => (
          <div
            key={brand}
            className="flex h-20 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 px-3 transition hover:border-yellow-400 hover:bg-yellow-50"
          >
            <span className="text-lg font-black tracking-tight text-slate-700">
              {brand}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// =====================================================
// BENEFITS SECTION
// =====================================================

function BenefitsSection() {
  return (
    <section className="space-y-7">
      <SectionTitle
        title="Pourquoi choisir ElectroShop ?"
        description="Bien plus qu'une boutique : une expérience pensée pour vous."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ title, description, icon: Icon }) => (
          <div
            key={title}
            className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5 transition hover:bg-yellow-50"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-slate-950">
              <Icon size={25} />
            </div>

            <div>
              <h3 className="font-black text-slate-950">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =====================================================
// NEWSLETTER SECTION
// =====================================================

function NewsletterSection() {
  return (
    <section className="rounded-3xl bg-slate-950 px-6 py-9 sm:px-10">
      <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-slate-950">
            <Mail size={27} />
          </div>

          <div>
            <h2 className="text-xl font-black text-white">
              Ne manquez aucune opportunité !
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Recevez nos nouveautés et nos offres directement par email.
            </p>
          </div>
        </div>

        <form
          action="#"
          method="get"
          className="flex w-full max-w-md gap-2 rounded-full bg-white p-1.5"
        >
          <input
            type="email"
            name="email"
            required
            placeholder="Votre adresse email..."
            aria-label="Votre adresse email"
            className="min-w-0 flex-1 bg-transparent px-4 text-sm text-slate-950 outline-none placeholder:text-slate-400"
          />

          <button
            type="submit"
            className="shrink-0 rounded-full bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-yellow-300"
          >
            S'abonner
          </button>
        </form>
      </div>
    </section>
  );
}

// =====================================================
// MAIN HOME PAGE
// =====================================================

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <HeroSection />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <CategoriesSection />

        <FeaturedProducts />

        <PromotionSection />

        <BrandsSection />

        <BenefitsSection />

        <NewsletterSection />
      </div>
    </main>
  );
}
