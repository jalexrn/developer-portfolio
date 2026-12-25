import type { LucideProps } from 'lucide-react'
import {
  BookOpenText,
  BriefcaseBusiness,
  Circle,
  CodeXml,
  Cpu,
  Diamond,
  FolderOpen,
  House,
  Layers,
  Mail,
  MessageCircle,
  PanelsTopLeft,
  Settings,
  Sparkles,
  User,
} from 'lucide-react'

interface AppIconProps extends LucideProps {
  name?: string
}

export const AppIcon = ({ name, ...props }: AppIconProps) => {
  switch (name) {
    case 'home':
      return <House {...props} />
    case 'user':
      return <User {...props} />
    case 'briefcase-business':
      return <BriefcaseBusiness {...props} />
    case 'code':
      return <CodeXml {...props} />
    case 'layers':
      return <Layers {...props} />
    case 'message-circle':
      return <MessageCircle {...props} />
    case 'book-open-text':
      return <BookOpenText {...props} />
    case 'mail':
      return <Mail {...props} />
    case 'folder-open':
      return <FolderOpen {...props} />
    case 'tools':
      return <Cpu {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
    case 'diamond':
      return <Diamond {...props} />
    case 'settings':
      return <Settings {...props} />
    case 'panels-top-left':
      return <PanelsTopLeft {...props} />
    default:
      return <Circle {...props} />
  }
}
