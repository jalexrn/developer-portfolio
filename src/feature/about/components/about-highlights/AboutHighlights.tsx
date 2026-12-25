import { Paper, SimpleGrid } from '@mantine/core'
import { AboutHighlightCard } from '@/feature/about/components/about-highlight-card'
import type { Highlight } from '@/types'

type AboutHighlightsProps = {
  highlights: Highlight[]
}

export const AboutHighlights = ({ highlights }: AboutHighlightsProps) => {
  return (
    <Paper withBorder radius="xl" p="xl">
      <SimpleGrid cols={{ base: 2 }} spacing="md" h="100%">
        {highlights.map((highlight) => (
          <AboutHighlightCard key={highlight.label} highlight={highlight} />
        ))}
      </SimpleGrid>
    </Paper>
  )
}
