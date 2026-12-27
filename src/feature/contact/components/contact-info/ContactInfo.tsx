import { ActionIcon, Box, Group, Paper, Stack, Text } from '@mantine/core'
import { AppIcon } from '@/components'
import type { Contact } from '@/types'
import classes from './ContactInfo.module.css'

const socialLinks = [
  {
    label: 'GitHub',
    text: 'GH',
    href: 'https://github.com/',
  },
  {
    label: 'LinkedIn',
    text: 'in',
    href: 'https://www.linkedin.com/',
  },
  {
    label: 'Instagram',
    text: '◎',
    href: 'https://www.instagram.com/',
  },
]

type ContactInfoProps = {
  contact: Contact
}

export const ContactInfo = ({ contact }: ContactInfoProps) => {
  return (
    <Paper h="100%" p={{ base: 'lg', md: 32 }}>
      <Stack gap="lg" h="100%">
        <Stack gap="md">
          <Stack gap="sm">
            <Group>
              <Box className={classes.sectionIndicator} />
              <Text className={classes.sectionEyebrow}>{contact.eyebrow}</Text>
            </Group>
            <Text className={classes.title}>{contact.title}</Text>
          </Stack>
          <Text className={classes.description}>{contact.description}</Text>
        </Stack>

        <Stack gap="md">
          <Group gap="md" wrap="nowrap">
            <Box className={classes.contactIcon}>
              <AppIcon name="mail" size={18} />
            </Box>
            <Stack gap={1}>
              <Text className={classes.contactLabel}>Correo electrónico</Text>
              <Text className={classes.contactValue}>{contact.email}</Text>
            </Stack>
          </Group>

          <Group gap="md" wrap="nowrap">
            <Box className={classes.contactIcon}>
              <AppIcon name="location" size={18} />
            </Box>
            <Stack gap={1}>
              <Text className={classes.contactLabel}>Ubicación</Text>
              <Text className={classes.contactValue}>{contact.location}</Text>
            </Stack>
          </Group>

          <Group gap="md" wrap="nowrap">
            <Box className={classes.contactIcon}>
              <AppIcon name="clock" size={18} />
            </Box>
            <Stack gap={1}>
              <Text className={classes.contactLabel}>Disponibilidad</Text>
              <Text className={classes.contactValue}>{contact.availability}</Text>
            </Stack>
          </Group>
        </Stack>

        <Group gap="sm" mt="auto">
          {socialLinks.map((social) => (
            <ActionIcon
              component="a"
              key={social.label}
              href={social.href}
              className={classes.social}
            >
              {social.text}
            </ActionIcon>
          ))}
        </Group>
      </Stack>
    </Paper>
  )
}
