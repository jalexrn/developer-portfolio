import { Box, Paper, Stack, Text, Title } from '@mantine/core'
import { AppIcon } from '@/components'
import type { Service } from '@/types'
import classes from './ServiceCard.module.css'

type ServiceCardProps = {
  service: Service
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <Paper p="md" radius="xl">
      <Stack gap="sm" h="100%">
        <Box className={classes.icon}>
          <AppIcon name={service.icon} size={24} />
        </Box>
        <Title className={classes.title}>{service.title}</Title>
        <Text className={classes.description}>{service.description}</Text>
      </Stack>
    </Paper>
  )
}
