import type { LucideIcon } from "lucide-react"

export interface NavigationItem {
  title: string
  url: string
  icon: LucideIcon
  description?: string
}

export interface NavigationSection {
  label: string
  items: NavigationItem[]
}
