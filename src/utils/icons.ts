import type { LucideIcon } from 'lucide-react'
import {
  BookOpenText,
  BriefcaseBusiness,
  Circle,
  CodeXml,
  House,
  Layers,
  Mail,
  MessageCircle,
  User,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  home: House,
  user: User,
  'briefcase-business': BriefcaseBusiness,
  code: CodeXml,
  layers: Layers,
  'message-circle': MessageCircle,
  'book-open-text': BookOpenText,
  mail: Mail,
}

export const getIcon = (name?: string): LucideIcon => {
  return name ? (ICONS[name] ?? Circle) : Circle
}
