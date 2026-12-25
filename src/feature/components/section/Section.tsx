import type { BoxProps, ContainerProps } from '@mantine/core'
import { Box, Container } from '@mantine/core'
import { SCROLL_SPY_OFFSET } from '@/constants'
import { useResponsive } from '@/hooks'

interface SectionProps extends BoxProps {
  id: string
  containerProps?: ContainerProps
  children: React.ReactNode
}

export const Section = ({ id, children, containerProps, ...boxProps }: SectionProps) => {
  const { isMobile } = useResponsive()
  const scrollSpyOffset = isMobile ? SCROLL_SPY_OFFSET.mobile : SCROLL_SPY_OFFSET.desktop

  return (
    <Box
      id={id}
      component="section"
      py={{ base: 50, sm: 70 }}
      style={{ scrollMarginTop: scrollSpyOffset }}
      {...boxProps}
    >
      <Container pos="relative" {...containerProps}>
        {children}
      </Container>
    </Box>
  )
}
