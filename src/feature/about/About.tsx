import { SimpleGrid } from '@mantine/core'
import { Section } from '@/feature/components'
import { usePortfolio } from '@/hooks'
import { AboutContent, AboutHighlights } from './components'

export const About = () => {
  const { about } = usePortfolio()
  return (
    <Section id="about">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={{ base: 'sm', md: 'lg' }}>
        <AboutContent about={about} />
        <AboutHighlights highlights={about.highlights} />
      </SimpleGrid>
    </Section>
  )
}
