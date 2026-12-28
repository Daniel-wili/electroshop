# ElectoShop — Mockdata

## Architecture

```text
constant/
├── types/
│   ├── product.ts
│   ├── category.ts
│   ├── brand.ts
│   ├── user.ts
│   ├── order.ts
│   ├── review.ts
│   └── index.ts
└── data/
    ├── products.ts
    ├── categories.ts
    ├── brands.ts
    ├── users.ts
    ├── orders.ts
    ├── reviews.ts
    └── index.ts
```

## Données
- 180 produits
- 6 catégories : Smartphones, Ordinateurs, Tablettes, Audio, Accessoires, Gaming
- 20 marques
- 25 utilisateurs
- 60 commandes
- 45 avis clients

Toutes les images sont des URLs distantes : Unsplash pour les produits et catégories, Simple Icons pour les logos, Pravatar pour les avatars. Les clés des objets sont écrites sans guillemets.

## Imports
```ts
import { Produits, Categories, Brands, Users, Orders, Reviews } from "@/constant/data";
import type { Product } from "@/constant/types";
```

Ajoute `images.unsplash.com`, `cdn.simpleicons.org` et `i.pravatar.cc` à `images.remotePatterns` dans `next.config.ts` si tu utilises `next/image`.


## Chemins locaux des images produits

Les images des produits utilisent maintenant les chemins locaux suivants, avec 4 fichiers par produit (1 couverture + 3 images de galerie) :

| Catégorie | Dossier | Nommage |
|---|---|---|
| Smartphones | `public/tel/` | `tel-01.jpg`, `tel-02.jpg`, ... |
| Ordinateurs | `public/pc/` | `pc-01.jpg`, `pc-02.jpg`, ... |
| Tablettes | `public/tab/` | `tab-01.jpg`, `tab-02.jpg`, ... |
| Audio | `public/audio/` | `audio-01.jpg`, `audio-02.jpg`, ... |
| Accessoires | `public/acc/` | `acc-01.jpg`, `acc-02.jpg`, ... |
| Gaming | `public/gaming/` | `gaming-01.jpg`, `gaming-02.jpg`, ... |

La numérotation recommence à `01` dans chaque dossier et avance de quatre fichiers par produit. Ainsi, `prod-008` utilise `/tel/tel-29.jpg` comme couverture, puis `/tel/tel-30.jpg`, `/tel/tel-31.jpg` et `/tel/tel-32.jpg` dans sa galerie, conformément à l'exemple fourni.

Les miniatures des commandes et des avis reprennent également la couverture locale du produit correspondant.
