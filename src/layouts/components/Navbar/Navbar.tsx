import { Group, NavLink } from '@mantine/core'
import { usePortfolio } from '../../../hooks'
import { getIcon } from '../../../utils'
import classes from './Navbar.module.css'

type NavbarProps = {
  activeId?: string
  onNavigate: () => void
}

export const Navbar = ({ activeId, onNavigate }: NavbarProps) => {
  const { navigation } = usePortfolio()
  return (
    <Group gap="xs" px="md">
      {navigation.map((item) => {
        const Icon = getIcon(item.icon)
        return (
          <NavLink
            component="a"
            key={item.id}
            label={item.label}
            href={item.href}
            active={activeId === item.id}
            leftSection={<Icon size={24} />}
            className={classes.navLink}
            onClick={onNavigate}
          />
        )
      })}
    </Group>
  )
}
