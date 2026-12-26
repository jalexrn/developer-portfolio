import { SimpleGrid, Stack } from '@mantine/core'
import { Section } from '@/feature/components'
import { usePortfolio } from '@/hooks'
import { ProjectCard, ProjectsHeader } from './components'

export const Projects = () => {
  const { projects } = usePortfolio()

  return (
    <Section id="projects">
      <Stack gap="lg">
        <ProjectsHeader
          eyebrow={projects.eyebrow}
          title={projects.title}
          description={projects.description}
        />
        <SimpleGrid cols={{ base: 1, xs: 2, sm: 3 }} spacing={18}>
          {projects.items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </SimpleGrid>
      </Stack>
    </Section>
  )
}
