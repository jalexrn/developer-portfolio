export interface Profile {
  name: string
  role: string
  greeting: string
  headline: string[]
  description: string
  location: string
  email: string
  availability: string
  yearsExperience: string
  portrait: string
  resumeUrl: string
  projectsButtonText: string
  contactButtonText: string
  experienceCaption: string[]
  codeQualityTitle: string
  designTitle: string
}

export interface NavigationItem {
  id: string
  label: string
  href: string
  icon?: string
}

export interface SocialLink {
  name: string
  url: string
  label: string
}

export interface Highlight {
  value: string
  label: string
  icon: string
}

export interface About {
  eyebrow: string
  title: string
  paragraphs: string[]
  highlights: Highlight[]
}

export interface Service {
  id: string
  icon: string
  title: string
  description: string
}

export interface ServicesContent {
  eyebrow: string
  title: string
  description: string
  items: Service[]
}

export interface Skill {
  id: string
  name: string
  icon: string
  description: string
  level: number
}

export interface SkillsContent {
  eyebrow: string
  title: string
  description: string
  buttonText: string
  buttonHref: string
  items: Skill[]
}

interface ProjectsContent {
  eyebrow: string
  title: string
  description: string
  items: Project[]
}

export interface Project {
  id: string
  number: string
  title: string
  category: string
  description: string
  image: string
  alt: string
  technologies: string[]
  liveUrl: string
  repositoryUrl: string
  featured: boolean
}

export interface Stat {
  value: string
  label: string
}

export interface ProcessStep {
  step: string
  title: string
  description: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  avatar: string
}

export interface BlogPost {
  id: string
  category: string
  readingTime: string
  title: string
  excerpt: string
  image: string
  url: string
}

export interface Contact {
  eyebrow: string
  title: string
  description: string
  email: string
  location: string
  availability: string
  formEndpoint: string
}

export interface Footer {
  copyright: string
  note: string
}

export interface Portfolio {
  profile: Profile
  navigation: NavigationItem[]
  socialLinks: SocialLink[]
  about: About
  services: ServicesContent
  skills: SkillsContent
  projects: ProjectsContent
  stats: Stat[]
  process: ProcessStep[]
  testimonials: Testimonial[]
  blogPosts: BlogPost[]
  contact: Contact
  footer: Footer
}
