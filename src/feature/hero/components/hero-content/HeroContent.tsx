import { ActionIcon, Box, Button, Flex, Stack, Text, Title } from '@mantine/core'
import { AppIcon } from '@/components'
import type { Profile, SocialLink } from '@/types'
import classes from './HeroContent.module.css'

type HeroContendProps = {
  profile: Profile
  socialLinks: SocialLink[]
}

export const HeroContent = ({ profile, socialLinks }: HeroContendProps) => {
  return (
    <Stack gap={0} className={classes.content}>
      <Text component="span" className={classes.eyebrow}>
        {profile.role}
      </Text>

      <Title
        fz={{ base: 'clamp(2.55rem, 11vw, 4rem)', sm: 'clamp(2.65rem, 5.4vw, 5rem)' }}
        className={classes.title}
      >
        <Text component="span" inherit display="block" fz="0.57em" lts="-0.035em" mb={12}>
          {profile.greeting}
        </Text>
        <Text component="span" inherit className={classes.name}>
          {profile.name}.
        </Text>
        {profile.headline.map((line) => (
          <Text key={line} component="span" inherit className={classes.textTitle}>
            {line}
          </Text>
        ))}
      </Title>

      <Text c="dimmed" className={classes.description}>
        {profile.description}
      </Text>

      <Flex wrap="wrap" gap={12} justify={{ base: 'center', sm: 'flex-start' }}>
        <Button
          component="a"
          href="#projects"
          variant="gradient"
          size="md"
          rightSection={<AppIcon size={18} name="fi-arrow-up-right" />}
        >
          {profile.projectsButtonText}
        </Button>
        <Button
          component="a"
          href="#contact"
          variant="default"
          size="md"
          rightSection={<AppIcon size={18} name="mail" />}
        >
          {profile.contactButtonText}
        </Button>
      </Flex>

      <Flex gap={10} mt={27} justify={{ base: 'center', sm: 'flex-start' }}>
        {socialLinks.map((social) => (
          <ActionIcon component="a" key={social.label} href={social.url} className={classes.social}>
            {social.label}
          </ActionIcon>
        ))}
      </Flex>

      <Flex align="center" gap={8} mt={22}>
        <Box className={classes.dot} />
        <Text c="dimmed" fz="0.8rem">
          {profile.contactButtonText}
        </Text>
      </Flex>
    </Stack>
  )
}
