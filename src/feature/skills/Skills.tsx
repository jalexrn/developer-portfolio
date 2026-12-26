import { SimpleGrid, Stack } from '@mantine/core'
import { Section } from '@/feature/components'
import { usePortfolio } from '@/hooks'
import { SkillCard, SkillsHeader } from './components'

export const Skills = () => {
  const { skills } = usePortfolio()
  return (
    <Section id="skills">
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing={{ base: 'lg', lg: 40 }}>
        <SkillsHeader
          title={skills.title}
          description={skills.description}
          eyebrow={skills.eyebrow}
          buttonText={skills.buttonText}
          buttonHref={skills.buttonHref}
        />

        <Stack gap="md" style={{ gridColumn: 'span 2' }}>
          <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="md">
            {skills.items.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </SimpleGrid>
        </Stack>
      </SimpleGrid>
    </Section>
  )
}
