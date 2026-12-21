import { Box, Center, Image, Paper, Text } from '@mantine/core'
import classes from './HeroImage.module.css'

export const HeroImage = () => {
  return (
    <Center pos="relative" mih={{ base: 315, xs: 350, sm: 390, md: 440 }}>
      <Box className={classes.orbit} w={{ base: 260, xs: 300, sm: 'min(390px, 90%)' }} />

      <Box
        className={classes.portrait}
        pos="relative"
        w={{ base: 225, xs: 255, sm: 'min(310px, 75%)' }}
        h={{ base: 275, xs: 310, sm: 365 }}
      >
        <Image
          src=""
          alt="Retrato de perfil profesional"
          h="100%"
          w="100%"
          fit="cover"
          style={{ objectPosition: 'center 25%', filter: 'saturate(.82)' }}
        />
      </Box>

      <Paper
        className={classes.floatCard}
        withBorder
        radius="lg"
        p={{ base: 'xs', sm: 'sm' }}
        pos="absolute"
        left={{ base: '4%', sm: '1%' }}
        bottom={{ base: 20, xs: 35, sm: 66 }}
      >
        <Text fw={800} fz="1.18rem" lh={1.3}>
          +3 años
        </Text>
        <Text c="dimmed" fz="0.73rem">
          Experiencia creando
        </Text>
        <Text c="dimmed" fz="0.73rem">
          soluciones web
        </Text>
      </Paper>

      <Paper
        className={classes.floatCard}
        withBorder
        radius="lg"
        p={{ base: 'xs', sm: 'sm' }}
        pos="absolute"
        right={{ base: '4%', sm: 0 }}
        top={{ base: 30, xs: 45, sm: 75 }}
      >
        <Text fw={900} fz="1.35rem" c="violet.3" lh={1.3}>
          &lt;/&gt;
        </Text>
        <Text c="dimmed" fz="0.73rem">
          Código limpio
        </Text>
        <Text c="dimmed" fz="0.73rem">
          Diseño moderno
        </Text>
      </Paper>
    </Center>
  )
}
