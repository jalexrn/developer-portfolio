import { AppShell } from '@mantine/core'
import { useDisclosure, useScrollSpy } from '@mantine/hooks'
import type { ReactNode } from 'react'
import { HEADER_HEIGHT, SCROLL_SPY_OFFSET } from '../constants'
import { useResponsive } from '../hooks'
import { Header, Navbar } from './components'
import classes from './MainLayout.module.css'

type MainLayoutProps = {
  children: ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const [opened, { toggle, close }] = useDisclosure()
  const { isMobile } = useResponsive()

  const headerHeight = isMobile ? HEADER_HEIGHT.mobile : HEADER_HEIGHT.desktop
  const scrollSpyOffset = isMobile ? SCROLL_SPY_OFFSET.mobile : SCROLL_SPY_OFFSET.desktop

  const spy = useScrollSpy({
    selector: 'section[data-title]',
    getValue: (node) => node.getAttribute('data-title') ?? '',
    offset: scrollSpyOffset,
  })

  const handleNavigate = () => {
    if (opened) {
      close()
    }
  }

  const activeId = spy.data[spy.active]?.value

  return (
    <AppShell
      padding="md"
      header={{ height: headerHeight }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { desktop: true, mobile: !opened } }}
    >
      <AppShell.Header className={classes.header}>
        <Header opened={opened} toggle={toggle} activeId={activeId} />
      </AppShell.Header>

      <AppShell.Navbar className={classes.navbar}>
        <Navbar activeId={activeId} onNavigate={handleNavigate} />
      </AppShell.Navbar>

      <AppShell.Main className={classes.main}>{children}</AppShell.Main>
    </AppShell>
  )
}
