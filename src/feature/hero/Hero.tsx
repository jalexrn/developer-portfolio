import { SimpleGrid } from '@mantine/core'
import { Section } from '@/feature/components'
import { usePortfolio } from '@/hooks'
import { HeroContent, HeroImage } from './components'

export const Hero = () => {
  const { profile, socialLinks } = usePortfolio()
  return (
    <Section id="home">
      <SimpleGrid
        cols={{ base: 1, sm: 2 }}
        spacing={{ base: 'md', md: 42 }}
        style={{ alignItems: 'center' }}
      >
        <HeroContent profile={profile} socialLinks={socialLinks} />
        <HeroImage profile={profile} />
      </SimpleGrid>
    </Section>
  )
}
