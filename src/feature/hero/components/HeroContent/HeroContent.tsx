import { ActionIcon, Box, Button, Flex, Stack, Text, Title } from '@mantine/core'
import classes from './HeroContent.module.css'

const socials = [
  { label: 'GitHub', text: 'GH', href: '#contacto' },
  { label: 'LinkedIn', text: 'in', href: '#contacto' },
  { label: 'Instagram', text: '◎', href: '#contacto' },
  { label: 'X', text: '𝕏', href: '#contacto' },
]

export const HeroContent = () => {
  return (
    <Stack gap={0} className={classes.content}>
      <Text component="span" className={classes.eyebrow}>
        Desarrollador web full stack
      </Text>

      <Title
        fz={{ base: 'clamp(2.55rem, 11vw, 4rem)', sm: 'clamp(2.65rem, 5.4vw, 5rem)' }}
        className={classes.title}
      >
        <Text component="span" inherit display="block" fz="0.57em" lts="-0.035em" mb={12}>
          Hola, soy
        </Text>
        <Text component="span" inherit className={classes.name}>
          Alex.
        </Text>
        <Text component="span" inherit className={classes.textTitle}>
          Creo experiencias
        </Text>
        <Text component="span" inherit className={classes.textTitle}>
          digitales para la web.
        </Text>
      </Title>

      <Text c="dimmed" className={classes.description}>
        Desarrollo aplicaciones web modernas, rápidas y adaptables. Combino diseño intuitivo, código
        limpio y soluciones que resuelven problemas reales.
      </Text>

      <Flex wrap="wrap" gap={12} justify={{ base: 'center', sm: 'flex-start' }}>
        <Button component="a" href="#proyectos" variant="gradient" size="md">
          Ver mis proyectos ↗
        </Button>
        <Button component="a" href="#contacto" variant="default" size="md">
          Contactarme ✉
        </Button>
      </Flex>

      <Flex gap={10} mt={27} justify={{ base: 'center', sm: 'flex-start' }}>
        {socials.map((s) => (
          <ActionIcon
            key={s.label}
            component="a"
            href={s.href}
            variant="default"
            size={39}
            radius="md"
            aria-label={s.label}
            className={classes.social}
            fw={800}
            fz="0.85rem"
          >
            {s.text}
          </ActionIcon>
        ))}
      </Flex>

      <Flex align="center" gap={8} mt={22}>
        <Box className={classes.dot} />
        <Text c="dimmed" fz="0.8rem">
          Disponible para nuevos proyectos
        </Text>
      </Flex>
    </Stack>
  )
}
