import { Paper, Stack, Text } from '@mantine/core'
import { AppIcon } from '@/components'
import type { Highlight } from '@/types'
import classes from './AboutHighlightCard.module.css'

type AboutHighlightCardProps = {
  highlight: Highlight
}

export const AboutHighlightCard = ({ highlight }: AboutHighlightCardProps) => {
  return (
    <Paper withBorder radius="lg" p="lg">
      <Stack gap="sm">
        <AppIcon size={24} className={classes.highlightIcon} name={highlight.icon} />
        <Text className={classes.highlightValue}>{highlight.value}</Text>
        <Text className={classes.highlightLabel}>{highlight.label}</Text>
      </Stack>
    </Paper>
  )
}
