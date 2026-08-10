# Varaqla Frontend

Varaqla — “Kitobni top. Ol. Varaqla.” ekotizimining React frontend ilovasi. Hozirgi bosqichda backend bilan to‘liq mos auth oqimi, 4 ta role uchun navigatsiya va keyingi modullarni kengaytirishga tayyor arxitektura mavjud.

## Stack

- React 19 + TypeScript 6 + Vite 8
- Tailwind CSS 4
- shadcn/ui uslubidagi Radix komponentlari
- Motion animatsiyalari
- React Router 8
- Zustand auth/session state
- TanStack Query server state poydevori
- Axios API client va refresh interceptor
- React Hook Form + Zod
- Sonner notificationlar

## Ishga tushirish

Talablar: Node.js 22.22.0 yoki yangi versiya (React Router 8 talabi).

    npm install
    npm run dev

Frontend odatda http://localhost:5173 da ishlaydi. Vite /api so‘rovlarini development rejimida http://localhost:3001 backendga proxy qiladi.

Production API manzili uchun .env.example dan .env yarating:

    VITE_API_BASE_URL=https://api.example.com/api/v1

## Tekshiruvlar

    npm run lint
    npm run build
    npm audit --omit=dev

## Tuzilma

    src/
    ├── app/                    # Providerlar va router
    ├── assets/brand/           # Optimallashtirilgan logo
    ├── components/
    │   ├── brand/              # BrandLogo
    │   └── ui/                 # shadcn/Radix bazaviy komponentlar
    ├── config/                 # Brand, environment va role navigation
    ├── features/
    │   ├── auth/
    │   │   ├── components/
    │   │   ├── hooks/
    │   │   ├── pages/
    │   │   ├── schemas/
    │   │   ├── services/
    │   │   ├── store/
    │   │   └── types/
    │   └── dashboard/
    │       ├── components/
    │       └── pages/
    ├── hooks/                  # Umumiy reusable hooklar
    ├── lib/
    │   └── api/                # Axios client va token refresh
    └── types/                  # Umumiy TypeScript tiplari

## Auth xavfsizlik modeli

- Access token faqat Zustand RAM state’da saqlanadi.
- Refresh token JavaScriptga ochilmaydi; backendning HttpOnly vrq_rt cookie’sida qoladi.
- Ilova ochilganda POST /auth/refresh orqali sessiya tiklanadi.
- Parallel 401 javoblari bitta refresh promise orqali navbatlanadi.
- Refresh muvaffaqiyatli bo‘lsa original request yangi bearer token bilan qaytariladi.
- Refresh muvaffaqiyatsiz bo‘lsa session tozalanib login sahifasiga qaytiladi.
- Login/register Zod validatsiyasi backend DTO limitlariga mos.
- Logout backend sessiyasini revoke qiladi va frontend xotirasini har qanday holatda tozalaydi.

## Role navigatsiya

Bitta responsive sidebar component quyidagi mustaqil konfiguratsiyalarni render qiladi:

- SUPER_ADMIN — platforma, kutubxonalar, users, access, subscriptions, payments, audit.
- ADMIN — library, catalog, shelves, staff, members, borrowings, reservations, analytics.
- LIBRARIAN — checkout, return, active loans, books, reservations, members, shelves, overdue, inventory.
- MEMBER — discover, catalog, my books, reservations, favorites, personal library, activity, subscription.

Backend auth auditi: [docs/backend-auth-audit.md](docs/backend-auth-audit.md).
# Varoqla-Front
