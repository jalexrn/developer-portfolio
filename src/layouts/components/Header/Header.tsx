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
import { useNavIndicator, usePortfolio } from '../../../hooks'
import classes from './Header.module.css'

type HeaderProps = {
  activeId?: string
  opened: boolean
  toggle: () => void
}

export const Header = ({ opened, toggle, activeId }: HeaderProps) => {
  const { navigation } = usePortfolio()
  const { getLinkProps, indicatorProps } = useNavIndicator(navigation, activeId)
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

          <Group gap="md" visibleFrom="sm">
            <span className={classes.indicator} {...indicatorProps} />
            {navigation.map((item) => (
              <Anchor
                key={item.id}
                href={item.href}
                className={classes.link}
                {...getLinkProps(item.id)}
              >
                {item.label}
              </Anchor>
            ))}
          </Group>

          <Group gap="xs">
            <Button component="a" href="#contacto" variant="gradient" visibleFrom="sm" h={50}>
              Hablemos ↗
            </Button>

            <ActionIcon
              size="lg"
              variant="default"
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
