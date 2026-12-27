import { Box, SimpleGrid } from '@mantine/core'
import { Section } from '@/feature/components'
import { usePortfolio } from '@/hooks'
import { ContactForm, ContactInfo } from './components'

export const Contact = () => {
  const { contact } = usePortfolio()
  return (
    <Section id="contact">
      <SimpleGrid cols={{ base: 1, sm: 5 }} spacing="lg">
        <Box style={{ gridColumn: 'span 2' }}>
          <ContactInfo contact={contact} />
        </Box>
        <Box style={{ gridColumn: 'span 3' }}>
          <ContactForm />
        </Box>
      </SimpleGrid>
    </Section>
  )
}
