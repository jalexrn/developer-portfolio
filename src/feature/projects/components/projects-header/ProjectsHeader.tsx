import { Box, Group, SimpleGrid, Stack, Text } from '@mantine/core'
import classes from './ProjectsHeader.module.css'

type ProjectsHeaderProps = {
  eyebrow: string
  title: string
  description: string
}

export const ProjectsHeader = ({ eyebrow, title, description }: ProjectsHeaderProps) => {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={{ base: 'sm', md: 'lg' }}>
      <Stack gap="sm">
        <Group>
          <Box className={classes.sectionIndicator} />
          <Text className={classes.sectionEyebrow}>{eyebrow}</Text>
        </Group>
        <Text className={classes.title}>{title}</Text>
      </Stack>
      <Stack justify="flex-end" align="flex-start">
        <Text className={classes.description}>{description}</Text>
      </Stack>
    </SimpleGrid>
  )
}
