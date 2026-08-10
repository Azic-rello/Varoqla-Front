# Backend auth audit

Audit qilingan loyiha: qo‘shni varaqla-backend NestJS loyihasi.

## Amaldagi kontrakt

| Endpoint | Auth | Frontenddagi foydalanish |
| --- | --- | --- |
| POST /api/v1/auth/register | Public | fullName, phone, password; yangi user MEMBER va ACTIVE |
| POST /api/v1/auth/login | Public | Body’da access token + user; vrq_rt HttpOnly cookie o‘rnatiladi |
| POST /api/v1/auth/refresh | HttpOnly cookie | Refresh rotation; yangi access token + user |
| POST /api/v1/auth/logout | HttpOnly cookie | Session revoke, cookie clear, 204 |
| GET /api/v1/auth/me | Bearer bo‘lishi kerak | Hozir frontend bu endpointga tayanmaydi |

Refresh cookie sozlamasi: httpOnly, sameSite=lax, /api/v1/auth path, productionda secure=true.

## Kritik backend topilmasi

AppModule’da global guard sifatida ThrottlerGuard va RolesGuard bor, ammo JwtAuthGuard yo‘q. RolesGuard esa endpointda @Roles topilmasa true qaytaradi. Shu sabab /auth/me hamda @Roles qo‘yilmagan boshqa endpointlar @Public bo‘lmasa ham kutilgan bearer tekshiruvdan o‘tmasligi mumkin.

Tavsiya:

1. JwtAuthGuard’ni APP_GUARD sifatida RolesGuard’dan oldin ro‘yxatdan o‘tkazish.
2. @Public metadata oqimini JwtAuthGuard orqali saqlash.
3. /auth/me uchun valid, expired, revoked va yo‘q token E2E testlarini qo‘shish.
4. Barcha controllerlarni public, authenticated-only va role-only toifalarda audit qilish.

Frontend bu topilmani chetlab o‘tish uchun startup sessionni /auth/refresh response orqali tiklaydi va /auth/me ga bog‘lanmaydi. Bu frontendni ishlatadi, ammo backenddagi access-control nuqtasini tuzatish o‘rnini bosmaydi.

## Qo‘shimcha production tavsiyalari

- APP_ORIGIN vergul bilan bir nechta origin qabul qilsa, Nest CORSga string emas, array uzatish.
- Auth uchun login/register/refresh rotation/reuse/logout E2E testlarini yozish.
- Prisma’da mavjud verification modellari uchun phone verification va password reset endpointlarini yakunlash.
- Frontend va backend turli site’larda joylashsa, cookie SameSite/domain siyosatini deployment domenlariga mos tekshirish.
