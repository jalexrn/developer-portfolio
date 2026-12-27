import { Box, Center, Image, Paper, Text } from '@mantine/core'
import type { Profile } from '@/types'
import classes from './HeroImage.module.css'

type HeroImageProps = {
  profile: Profile
}

export const HeroImage = ({ profile }: HeroImageProps) => {
  return (
    <Center pos="relative" mih={{ base: 315, xs: 350, sm: 390, md: 440 }}>
      <Box className={classes.orbit} w={{ base: 260, xs: 300, sm: 'min(390px, 90%)' }} />

      <Box
        className={classes.portrait}
        pos="relative"
        w={{ base: 225, xs: 255, sm: 'min(310px, 75%)' }}
        h={{ base: 275, xs: 310, sm: 365 }}
      >
        <Image
          src={profile.portrait}
          alt={profile.name}
          h="100%"
          w="100%"
          fit="cover"
          style={{ objectPosition: 'center 25%', filter: 'saturate(.82)' }}
        />
      </Box>

      <Paper
        className={classes.floatCard}
        withBorder
        radius="lg"
        p={{ base: 'xs', sm: 'sm' }}
        pos="absolute"
        left={{ base: '4%', sm: '1%' }}
        bottom={{ base: 20, xs: 35, sm: 66 }}
      >
        <Text fw={800} fz="1.18rem" lh={1.3}>
          {profile.yearsExperience}
        </Text>
        {profile.experienceCaption.map((caption) => (
          <Text key={caption} c="dimmed" fz="0.73rem">
            {caption}
          </Text>
        ))}
      </Paper>

      <Paper
        className={classes.floatCard}
        withBorder
        radius="lg"
        p={{ base: 'xs', sm: 'sm' }}
        pos="absolute"
        right={{ base: '4%', sm: 0 }}
        top={{ base: 30, xs: 45, sm: 75 }}
      >
        <Text fw={900} fz="1.35rem" c="violet.3" lh={1.3}>
          &lt;/&gt;
        </Text>
        <Text c="dimmed" fz="0.73rem">
          {profile.codeQualityTitle}
        </Text>
        <Text c="dimmed" fz="0.73rem">
          {profile.designTitle}
        </Text>
      </Paper>
    </Center>
  )
}
