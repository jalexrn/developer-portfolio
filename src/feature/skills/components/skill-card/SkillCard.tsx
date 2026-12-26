import { Group, Paper, Progress, Stack, Text } from '@mantine/core'
import { AppIcon } from '@/components'
import type { Skill } from '@/types'
import classes from './SkillCard.module.css'

type SkillCardProps = {
  skill: Skill
}

export const SkillCard = ({ skill }: SkillCardProps) => {
  return (
    <Paper
      p="md"
      radius="xl"
      withBorder
      h="100%"
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      <Group wrap="nowrap" mb="sm">
        <AppIcon name={skill.icon} size={30} />
        <Text fw={700}>{skill.name}</Text>
      </Group>

      <Stack mt="auto" gap="sm" align="stretch">
        <Text className={classes.description}>{skill.description}</Text>

        <Progress
          value={skill.level}
          size="xs"
          radius="xl"
          color="violet"
          aria-label={`${skill.name} proficiency`}
        />
      </Stack>
    </Paper>
  )
}
