import { Box, Button, Group, Stack, Text, Title } from '@mantine/core'
import { AppIcon } from '@/components'
import type { SkillsContent } from '@/types'
import classes from './SkillsHeader.module.css'

type SkillsHeaderProps = Pick<
  SkillsContent,
  'eyebrow' | 'title' | 'description' | 'buttonText' | 'buttonHref'
>

export const SkillsHeader = ({
  eyebrow,
  title,
  description,
  buttonText,
  buttonHref,
}: SkillsHeaderProps) => {
  return (
    <Stack gap="md">
      <Group>
        <Box className={classes.sectionIndicator} />
        <Text className={classes.sectionEyebrow}>{eyebrow}</Text>
      </Group>
      <Title className={classes.title}>{title}</Title>
      <Text className={classes.description}>{description}</Text>
      <Button
        size="md"
        component="a"
        w="fit-content"
        href={buttonHref}
        variant="default"
        rightSection={<AppIcon size={18} name="fi-arrow-up-right" />}
      >
        {buttonText}
      </Button>
    </Stack>
  )
}
