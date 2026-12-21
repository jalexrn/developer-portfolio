import { Box, Container, SimpleGrid } from '@mantine/core'
import { HeroContent, HeroImage } from './components'
import classes from './Hero.module.css'

export const Hero = () => {
  return (
    <Box component="section" id="inicio" className={classes.hero} py={{ base: 56, sm: 78 }}>
      <Container pos="relative">
        <SimpleGrid
          cols={{ base: 1, sm: 2 }}
          spacing={{ base: 'md', md: 42 }}
          style={{ alignItems: 'center' }}
        >
          <HeroContent />
          <HeroImage />
        </SimpleGrid>
      </Container>
    </Box>
  )
}
