import portfolioData from '@/data/portfolio.json'
import type { Portfolio, Skill } from '@/types'

const portfolio: Portfolio = portfolioData

const skillsByCategory = portfolio.skills.items.reduce<Record<string, Skill[]>>((groups, skill) => {
  ;(groups[skill.name] ??= []).push(skill)
  return groups
}, {})

const data = {
  ...portfolio,
  skillsByCategory,
  featuredProjects: portfolio.projects.items.filter((project) => project.featured),
  otherProjects: portfolio.projects.items.filter((project) => !project.featured),
}

export type PortfolioData = typeof data

export const usePortfolio = (): PortfolioData => {
  return data
}
