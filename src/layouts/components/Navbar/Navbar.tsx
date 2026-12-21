import { Group, NavLink } from '@mantine/core'
import { usePortfolio } from '../../../hooks'

type NavbarProps = {
  activeId?: string
}

export const Navbar = ({ activeId }: NavbarProps) => {
  const { navigation } = usePortfolio()
  return (
    <Group gap="sm" pl="md">
      {navigation.map((item) => (
        <NavLink
          component="a"
          key={item.id}
          label={item.label}
          href={item.href}
          active={activeId === item.id}
        />
      ))}
    </Group>
  )
}
