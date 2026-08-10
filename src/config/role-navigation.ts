import {
  BarChart3,
  Bell,
  BookCheck,
  BookCopy,
  BookHeart,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Building2,
  CalendarClock,
  CircleDollarSign,
  ClipboardCheck,
  Compass,
  CreditCard,
  FileClock,
  Gauge,
  Heart,
  History,
  Library,
  ListChecks,
  ScanLine,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  UserRoundCog,
  UserRoundSearch,
  WalletCards,
} from "lucide-react"

import type { UserRole } from "@/features/auth/types/auth.types"
import type { NavigationSection } from "@/types/navigation"

const superAdminNavigation: NavigationSection[] = [
  {
    label: "Platforma",
    items: [
      { title: "Umumiy ko‘rinish", url: "/app", icon: Gauge },
      { title: "Kutubxonalar", url: "/app/libraries", icon: Building2 },
      { title: "Foydalanuvchilar", url: "/app/users", icon: Users },
      { title: "Rollar va ruxsatlar", url: "/app/access", icon: ShieldCheck },
    ],
  },
  {
    label: "Boshqaruv",
    items: [
      { title: "Obunalar", url: "/app/subscriptions", icon: CreditCard },
      { title: "To‘lovlar", url: "/app/payments", icon: WalletCards },
      { title: "Audit jurnali", url: "/app/audit", icon: FileClock },
      { title: "Tizim sozlamalari", url: "/app/settings", icon: Settings },
    ],
  },
]

const adminNavigation: NavigationSection[] = [
  {
    label: "Kutubxona",
    items: [
      { title: "Boshqaruv paneli", url: "/app", icon: Gauge },
      { title: "Kutubxona profili", url: "/app/library", icon: Library },
      { title: "Kitoblar katalogi", url: "/app/books", icon: BookCopy },
      { title: "Javonlar", url: "/app/shelves", icon: ListChecks },
    ],
  },
  {
    label: "Jamoa va hisobot",
    items: [
      { title: "Xodimlar", url: "/app/staff", icon: UserRoundCog },
      { title: "A’zolar", url: "/app/members", icon: Users },
      { title: "Berish va qaytarish", url: "/app/borrowings", icon: BookCheck },
      { title: "Rezervlar", url: "/app/reservations", icon: CalendarClock },
      { title: "Analitika", url: "/app/analytics", icon: BarChart3 },
      { title: "Sozlamalar", url: "/app/settings", icon: Settings },
    ],
  },
]

const librarianNavigation: NavigationSection[] = [
  {
    label: "Ish maydoni",
    items: [
      { title: "Bugungi holat", url: "/app", icon: Gauge },
      { title: "Kitob berish", url: "/app/checkout", icon: ScanLine },
      { title: "Kitob qaytarish", url: "/app/returns", icon: BookOpenCheck },
      { title: "Faol ijaralar", url: "/app/borrowings", icon: BookCheck },
    ],
  },
  {
    label: "Kutubxona",
    items: [
      { title: "Kitoblar va nusxalar", url: "/app/books", icon: BookCopy },
      { title: "Rezerv navbati", url: "/app/reservations", icon: CalendarClock },
      { title: "A’zoni topish", url: "/app/members", icon: UserRoundSearch },
      { title: "Javonlar", url: "/app/shelves", icon: ListChecks },
      { title: "Kechikkanlar", url: "/app/overdue", icon: CircleDollarSign },
      { title: "Inventar audit", url: "/app/inventory", icon: ClipboardCheck },
    ],
  },
]

const memberNavigation: NavigationSection[] = [
  {
    label: "Mutolaa",
    items: [
      { title: "Kashf etish", url: "/app", icon: Compass },
      { title: "Kitoblar katalogi", url: "/app/books", icon: BookOpen },
      { title: "Mening kitoblarim", url: "/app/my-books", icon: BookOpen },
      { title: "Rezervlarim", url: "/app/reservations", icon: CalendarClock },
      { title: "Sevimlilar", url: "/app/favorites", icon: Heart },
    ],
  },
  {
    label: "Shaxsiy",
    items: [
      { title: "Shaxsiy kutubxona", url: "/app/personal-library", icon: BookHeart },
      { title: "Mutolaa tarixi", url: "/app/history", icon: History },
      { title: "Faollik", url: "/app/activity", icon: Sparkles },
      { title: "Bildirishnomalar", url: "/app/notifications", icon: Bell },
      { title: "Obuna", url: "/app/subscription", icon: BookMarked },
      { title: "Profil sozlamalari", url: "/app/profile", icon: Settings },
    ],
  },
]

export const ROLE_NAVIGATION: Record<UserRole, NavigationSection[]> = {
  SUPER_ADMIN: superAdminNavigation,
  ADMIN: adminNavigation,
  LIBRARIAN: librarianNavigation,
  MEMBER: memberNavigation,
}
