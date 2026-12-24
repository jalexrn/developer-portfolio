import { Box, Container, Stack, Text, Title } from '@mantine/core'
import { SCROLL_SPY_OFFSET } from '../constants'
import { Hero } from '../feature'
import { usePortfolio } from '../hooks'
import { MainLayout } from '../layouts'

export const App = () => {
  return (
    <MainLayout>
      <Hero />
      <LandingConScrollSpy />
    </MainLayout>
  )
}

const LandingConScrollSpy = () => {
  const { navigation } = usePortfolio()
  return (
    <Box>
      <Container size="lg" py="xl">
        <Stack gap={60}>
          {navigation.map((item) => (
            <Box
              key={item.id}
              component="section"
              id={item.id}
              data-title={item.id}
              mih="80vh"
              style={{ scrollMarginTop: SCROLL_SPY_OFFSET.desktop }}
            >
              <Title order={2}>{item.label}</Title>
              <Text mt="md">{item.label}</Text>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}
