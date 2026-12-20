import '@mantine/core/styles.layer.css'
import { MantineProvider } from '@mantine/core'
import { type ReactNode } from 'react'
import { cssVariablesResolver, theme } from '../../theme/theme'

type AppProvidersProps = {
  children: ReactNode
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <MantineProvider
      theme={theme}
      defaultColorScheme="auto"
      cssVariablesResolver={cssVariablesResolver}
    >
      {children}
    </MantineProvider>
  )
}
