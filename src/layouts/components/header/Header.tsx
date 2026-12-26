import {
  ActionIcon,
  Anchor,
  Button,
  Container,
  Group,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core'
import { AppIcon } from '@/components'
import { useNavIndicator, usePortfolio } from '@/hooks'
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
      <Group h="100%" justify="space-between" wrap="nowrap">
        <Anchor href="#" className={classes.gradient}>
          Alex
        </Anchor>

        <Group gap="md" visibleFrom="sm" wrap="nowrap">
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

        <Group gap="sm" wrap="nowrap">
          <Button component="a" href="#contacto" variant="gradient" visibleFrom="md" size="md">
            Hablemos ↗
          </Button>

          <ActionIcon
            size="xl"
            variant="default"
            aria-label="Cambiar tema"
            onClick={() => setColorScheme(computed === 'dark' ? 'light' : 'dark')}
          >
            {computed === 'dark' ? (
              <AppIcon size={24} name="sun" />
            ) : (
              <AppIcon size={24} name="moon" />
            )}
          </ActionIcon>

          <ActionIcon
            size="xl"
            hiddenFrom="sm"
            onClick={toggle}
            variant="default"
            aria-label={opened ? 'Cerrar menú' : 'Abrir menú'}
          >
            {opened ? <AppIcon size={26} name="x" /> : <AppIcon size={26} name="menu" />}
          </ActionIcon>
        </Group>
      </Group>
    </Container>
  )
}
