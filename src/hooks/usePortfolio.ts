import type { Portfolio, Skill } from '../app/types'
import portfolioData from '../data/portfolio.json'

const portfolio: Portfolio = portfolioData

const skillsByCategory = portfolio.skills.reduce<Record<string, Skill[]>>((groups, skill) => {
  ;(groups[skill.category] ??= []).push(skill)
  return groups
}, {})

const data = {
  ...portfolio,
  skillsByCategory,
  featuredProjects: portfolio.projects.filter((project) => project.featured),
  otherProjects: portfolio.projects.filter((project) => !project.featured),
}

export type PortfolioData = typeof data

export const usePortfolio = (): PortfolioData => {
  return data
}
