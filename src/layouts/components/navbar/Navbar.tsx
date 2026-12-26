import { Group, NavLink } from '@mantine/core'
import { AppIcon } from '@/components'
import { usePortfolio } from '@/hooks'
import classes from './Navbar.module.css'

type NavbarProps = {
  activeId?: string
  onNavigate: () => void
}

export const Navbar = ({ activeId, onNavigate }: NavbarProps) => {
  const { navigation } = usePortfolio()
  return (
    <Group gap="xs" px="md">
      {navigation.map((item) => (
        <NavLink
          component="a"
          key={item.id}
          label={item.label}
          href={item.href}
          active={activeId === item.id}
          leftSection={<AppIcon size={24} name={item.icon} />}
          className={classes.navLink}
          onClick={onNavigate}
        />
      ))}
    </Group>
  )
}
