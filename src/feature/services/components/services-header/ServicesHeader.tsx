import { Box, Group, SimpleGrid, Stack, Text } from '@mantine/core'
import type { ServicesContent } from '@/types'
import classes from './ServicesHeader.module.css'

type ServiceHeaderProps = {
  service: ServicesContent
}

export const ServicesHeader = ({ service }: ServiceHeaderProps) => {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={{ base: 'sm', md: 'lg' }}>
      <Stack gap="sm">
        <Group>
          <Box className={classes.sectionIndicator} />
          <Text className={classes.sectionEyebrow}>{service.eyebrow}</Text>
        </Group>
        <Text className={classes.title}>{service.title}</Text>
      </Stack>
      <Stack justify="flex-end" align="flex-start">
        <Text className={classes.description}>{service.description}</Text>
      </Stack>
    </SimpleGrid>
  )
}
