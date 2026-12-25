import { Paper, Stack, Text, Title } from '@mantine/core'
import type { About } from '@/types'
import classes from './AboutContent.module.css'

type AboutContentProps = {
  about: About
}

export const AboutContent = ({ about }: AboutContentProps) => {
  return (
    <Paper withBorder radius="xl" p="xl">
      <Stack gap="lg">
        <Text className={classes.eyebrow}>
          <span aria-hidden="true" className={classes.eyebrowLine} />
          {about.eyebrow}
        </Text>

        <Title order={2} className={classes.title}>
          {about.title}
        </Title>

        <Stack gap="md">
          {about.paragraphs.map((paragraph) => (
            <Text key={paragraph} className={classes.paragraph}>
              {paragraph}
            </Text>
          ))}
        </Stack>
      </Stack>
    </Paper>
  )
}
