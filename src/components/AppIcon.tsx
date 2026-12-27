import type { IconBaseProps } from 'react-icons'
import { AiOutlineMoon, AiOutlineSun } from 'react-icons/ai'
import { FaRegClock } from 'react-icons/fa6'
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import { HiMenu } from 'react-icons/hi'
import { IoMdClose } from 'react-icons/io'
import {
  LuBookOpenText,
  LuBriefcaseBusiness,
  LuCircle,
  LuCodeXml,
  LuCpu,
  LuDiamond,
  LuFolderOpen,
  LuHouse,
  LuLayers,
  LuMail,
  LuMessageCircle,
  LuPanelsTopLeft,
  LuSettings,
  LuSparkles,
  LuUser,
} from 'react-icons/lu'
import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiInstagram,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si'

interface AppIconProps extends IconBaseProps {
  name?: string
}

export const AppIcon = ({ name, ...props }: AppIconProps) => {
  switch (name) {
    case 'home':
      return <LuHouse {...props} />
    case 'user':
      return <LuUser {...props} />
    case 'briefcase-business':
      return <LuBriefcaseBusiness {...props} />
    case 'code':
      return <LuCodeXml {...props} />
    case 'layers':
      return <LuLayers {...props} />
    case 'message-circle':
      return <LuMessageCircle {...props} />
    case 'book-open-text':
      return <LuBookOpenText {...props} />
    case 'mail':
      return <LuMail {...props} />
    case 'folder-open':
      return <LuFolderOpen {...props} />
    case 'tools':
      return <LuCpu {...props} />
    case 'sparkles':
      return <LuSparkles {...props} />
    case 'diamond':
      return <LuDiamond {...props} />
    case 'settings':
      return <LuSettings {...props} />
    case 'panels-top-left':
      return <LuPanelsTopLeft {...props} />
    case 'fi-arrow-up-right':
      return <FiArrowUpRight {...props} />
    case 'menu':
      return <HiMenu {...props} />
    case 'x':
      return <IoMdClose {...props} />
    case 'moon':
      return <AiOutlineMoon {...props} />
    case 'sun':
      return <AiOutlineSun {...props} />
    case 'location':
      return <FiMapPin {...props} />
    case 'clock':
      return <FaRegClock />
    case 'html5':
      return <SiHtml5 color="#E34F26" {...props} />
    case 'css3':
      return <SiCss color="#663399" {...props} />
    case 'javascript':
      return <SiJavascript color="#F7DF1E" {...props} />
    case 'react':
      return <SiReact color="#61DAFB" {...props} />
    case 'nextjs':
      return <SiNextdotjs color="#000000" {...props} />
    case 'typescript':
      return <SiTypescript color="#3178C6" {...props} />
    case 'nodejs':
      return <SiNodedotjs color="#5FA04E" {...props} />
    case 'database':
      return <SiMysql color="#4479A1 " {...props} />
    case 'git':
      return <SiGit color="#F03C2E" {...props} />
    case 'git-hub':
      return <SiGithub color="#181717" {...props} />
    case 'instagram':
      return <SiInstagram color="#FF0069" {...props} />
    default:
      return <LuCircle {...props} />
  }
}
