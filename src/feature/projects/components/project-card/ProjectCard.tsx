import { Anchor, Badge, Box, Flex, Image, Paper, Stack, Text } from '@mantine/core'
import { AppIcon } from '@/components'
import type { Project } from '@/types'
import classes from './ProjectCard.module.css'

type ProjectCardProps = {
  project: Project
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Paper className={classes.card} shadow="sm">
      <Box className={classes.imageWrapper}>
        <Image
          src={project.image}
          alt={project.title}
          className={classes.image}
          h={{ base: 200, xs: 155, sm: 160, md: 190 }}
        />
      </Box>

      <Stack p={{ base: 16, sm: 'md' }} gap="sm" flex={1}>
        <Badge className={classes.descriptionBadge}>{project.category}</Badge>

        <Stack gap="xs">
          <Text className={classes.title}>{project.title}</Text>
          <Text className={classes.description}>{project.description}</Text>
        </Stack>

        <Flex wrap="wrap" gap="xs">
          {project.technologies.map((technology) => (
            <Badge key={technology} className={classes.technologiesBadge} fw={500} tt="none">
              {technology}
            </Badge>
          ))}
        </Flex>

        <Box mt="auto" pt="sm">
          <Anchor className={classes.viewDetails}>
            View details
            <AppIcon name="fi-arrow-up-right" size={18} />
          </Anchor>
        </Box>
      </Stack>
    </Paper>
  )
}
