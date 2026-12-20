import {
  ActionIcon,
  Anchor,
  Burger,
  Button,
  Container,
  Group,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core'
import classes from './Header.module.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

type HeaderProps = {
  opened: boolean
  toggle: () => void
}

export const Header = ({ opened, toggle }: HeaderProps) => {
  const { setColorScheme } = useMantineColorScheme()

  const computed = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  })

  return (
    <Container h="100%">
      <Group h="100%" wrap="nowrap">
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
        
        <Group justify="space-between" style={{ flex: 1 }} wrap="nowrap">
          <Anchor href="#" className={classes.gradient}>
            Alex
          </Anchor>

          <Group gap="lg" visibleFrom="sm">
            {navLinks.map((link) => (
              <Anchor key={link.href} href={link.href} className={classes.link}>
                {link.label}
              </Anchor>
            ))}
          </Group>

          <Group gap="xs">
            <Button component="a" href="#contacto" variant="gradient" visibleFrom="sm">
              Hablemos ↗
            </Button>
            <ActionIcon
              variant="default"
              size="lg"
              aria-label="Cambiar tema"
              onClick={() => setColorScheme(computed === 'dark' ? 'light' : 'dark')}
            >
              {computed === 'dark' ? '☀' : '☾'}
            </ActionIcon>
          </Group>
        </Group>
      </Group>
    </Container>
  )
}
