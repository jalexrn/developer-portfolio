import { SimpleGrid, Stack } from '@mantine/core'
import { Section } from '@/feature/components'
import { usePortfolio } from '@/hooks'
import { ServiceCard, ServicesHeader } from './components'

export const Services = () => {
  const { services } = usePortfolio()
  return (
    <Section id="services">
      <Stack gap="md">
        <ServicesHeader service={services} />
        <SimpleGrid cols={{ base: 1, xs: 2, sm: 3, xl: 4 }} spacing={{ base: 'sm', md: 'lg' }}>
          {services.items.map((item) => (
            <ServiceCard key={item.id} service={item} />
          ))}
        </SimpleGrid>
      </Stack>
    </Section>
  )
}
