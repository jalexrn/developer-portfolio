import { type CSSVariablesResolver, createTheme, type MantineColorsTuple, rem } from '@mantine/core'

const violet: MantineColorsTuple = [
  '#f1efff',
  '#e3dfff',
  '#c7beff',
  '#a99bff',
  '#8f7eff',
  '#7664ff',
  '#6652e6',
  '#5642c7',
  '#4635a1',
  '#352879',
]

const sky: MantineColorsTuple = [
  '#e6f9ff',
  '#c9f1ff',
  '#a3e7ff',
  '#7fdcff',
  '#63d5ff',
  '#3fc3f2',
  '#27a8d6',
  '#1b88ad',
  '#156884',
  '#0d4a5e',
]

const dark: MantineColorsTuple = [
  '#f5f7ff',
  '#c3c9df',
  '#b6bed5',
  '#858eac',
  '#596080',
  '#252c44',
  '#11182d',
  '#0d1224',
  '#080b18',
  '#070a16',
]

export const theme = createTheme({
  colors: { violet, sky, dark },
  primaryColor: 'violet',
  primaryShade: { light: 6, dark: 5 },
  white: '#ffffff',
  black: '#070a16',

  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyMonospace:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
  headings: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontWeight: '800',
    sizes: {
      h1: { fontSize: 'clamp(2.65rem, 5.4vw, 5rem)', lineHeight: '1.02' },
      h2: { fontSize: 'clamp(1.8rem, 3.3vw, 2.65rem)', lineHeight: '1.12' },
      h3: { fontSize: rem(28), lineHeight: '1.2' },
      h4: { fontSize: rem(20), lineHeight: '1.3' },
      h5: { fontSize: rem(16), lineHeight: '1.4' },
      h6: { fontSize: rem(14), lineHeight: '1.4' },
    },
  },

  defaultRadius: 'md',
  radius: {
    xs: rem(6),
    sm: rem(10),
    md: rem(12),
    lg: rem(18),
    xl: rem(22),
  },

  spacing: {
    xs: rem(8),
    sm: rem(12),
    md: rem(18),
    lg: rem(26),
    xl: rem(40),
  },

  shadows: {
    xs: '0 2px 8px rgba(0, 0, 0, 0.12)',
    sm: '0 9px 28px rgba(101, 89, 243, 0.2)',
    md: '0 13px 35px rgba(101, 89, 243, 0.33)',
    lg: '0 18px 50px rgba(0, 0, 0, 0.25)',
    xl: '0 30px 90px rgba(0, 0, 0, 0.5)',
  },

  breakpoints: {
    xs: '30em',
    sm: '47.5em',
    md: '62.5em',
    lg: '74em',
    xl: '90em',
  },

  fontSizes: {
    md: rem(16),
  },

  lineHeights: {
    md: '1.6',
  },

  defaultGradient: { from: '#5b62f6', to: '#8c59ff', deg: 110 },

  other: {
    maxWidth: 1180,
    headerHeight: 76,
    textGradient: 'linear-gradient(110deg, #ffffff 10%, #bdb2ff 54%, #7aabff)',
    textGradientLight: 'linear-gradient(110deg, #3b2fb8 10%, #7664ff 54%, #3b82f6)',
  },

  components: {
    Container: {
      defaultProps: { size: 1180 },
    },

    Button: {
      defaultProps: {
        radius: 'md',
        fw: 700,
      },
      styles: {
        root: {
          transition: 'transform .2s ease, box-shadow .2s ease, background .2s ease',
        },
      },
    },

    ActionIcon: {
      defaultProps: { radius: 'md', variant: 'subtle' },
    },

    Paper: {
      defaultProps: { radius: 'xl', withBorder: true },
      styles: {
        root: {
          backgroundColor: 'var(--pf-panel)',
          borderColor: 'var(--pf-line)',
        },
      },
    },

    Card: {
      defaultProps: { radius: 'lg', withBorder: true, padding: 'lg' },
      styles: {
        root: {
          backgroundColor: 'var(--pf-panel)',
          borderColor: 'var(--pf-line)',
          transition: 'transform .25s ease, border-color .25s ease',
        },
      },
    },

    TextInput: {
      defaultProps: { radius: 'md', size: 'md' },
      styles: {
        input: {
          backgroundColor: 'var(--pf-input-bg)',
          borderColor: 'var(--pf-input-border)',
          color: 'var(--pf-text)',
        },
        label: {
          fontSize: rem(13),
          color: 'var(--pf-label)',
          marginBottom: rem(6),
        },
      },
    },

    PasswordInput: {
      defaultProps: { radius: 'md', size: 'md' },
      styles: {
        input: {
          backgroundColor: 'var(--pf-input-bg)',
          borderColor: 'var(--pf-input-border)',
        },
        label: {
          fontSize: rem(13),
          color: 'var(--pf-label)',
          marginBottom: rem(6),
        },
      },
    },

    Textarea: {
      defaultProps: { radius: 'md', size: 'md', minRows: 5, autosize: true },
      styles: {
        input: {
          backgroundColor: 'var(--pf-input-bg)',
          borderColor: 'var(--pf-input-border)',
          color: 'var(--pf-text)',
        },
        label: {
          fontSize: rem(13),
          color: 'var(--pf-label)',
          marginBottom: rem(6),
        },
      },
    },

    Select: {
      defaultProps: { radius: 'md', size: 'md' },
      styles: {
        input: {
          backgroundColor: 'var(--pf-input-bg)',
          borderColor: 'var(--pf-input-border)',
        },
      },
    },

    Badge: {
      defaultProps: { radius: 'sm', variant: 'light', fw: 800 },
    },

    Anchor: {
      defaultProps: { underline: 'never' },
    },

    Title: {
      styles: { root: { letterSpacing: '-0.045em' } },
    },

    Progress: {
      defaultProps: { radius: 'xl', size: 'sm' },
      styles: {
        root: { backgroundColor: 'var(--pf-progress-bg)' },
      },
    },

    Tooltip: {
      defaultProps: { radius: 'sm', withArrow: true },
    },

    Modal: {
      defaultProps: {
        radius: 'xl',
        centered: true,
        overlayProps: { blur: 6, opacity: 0.55 },
      },
    },

    Drawer: {
      defaultProps: { overlayProps: { blur: 6, opacity: 0.55 } },
    },

    Menu: {
      defaultProps: { radius: 'md', shadow: 'lg' },
    },

    Tabs: {
      defaultProps: { radius: 'md' },
    },

    Burger: {
      defaultProps: { size: 'sm' },
    },

    NavLink: {
      defaultProps: { variant: 'filled' },
    },
  },
})

export const cssVariablesResolver: CSSVariablesResolver = (t) => ({
  variables: {
    '--pf-max-width': `${t.other.maxWidth}px`,
    '--pf-header-height': `${t.other.headerHeight}px`,
  },

  light: {
    '--mantine-color-body': '#f6f7fd',
    '--mantine-color-text': '#12162f',
    '--mantine-color-dimmed': '#5b6282',
    '--mantine-color-default-border': 'rgba(118, 100, 255, 0.2)',
    '--mantine-color-default-hover': 'rgba(118, 100, 255, 0.07)',

    '--pf-bg': '#f6f7fd',
    '--pf-panel': '#ffffff',
    '--pf-panel-2': '#eef0fb',
    '--pf-line': 'rgba(118, 100, 255, 0.18)',
    '--pf-text': '#12162f',
    '--pf-muted': '#5b6282',
    '--pf-label': '#3a4163',
    '--pf-accent': '#7664ff',
    '--pf-accent-2': '#8c59ff',
    '--pf-cyan': '#1b88ad',
    '--pf-input-bg': '#ffffff',
    '--pf-input-border': 'rgba(18, 22, 47, 0.16)',
    '--pf-progress-bg': '#e1e4f5',
    '--pf-header-bg': 'rgba(246, 247, 253, 0.86)',
    '--pf-glass': 'linear-gradient(135deg, rgba(255,255,255,.9), rgba(255,255,255,.6))',
    '--pf-glow': 'radial-gradient(circle at 75% 5%, rgba(118,100,255,.16), transparent 30%)',
    '--pf-text-gradient': t.other.textGradientLight,
    '--pf-shadow': '0 18px 50px rgba(60, 50, 140, 0.1)',
    '--pf-active-bg': 'rgba(118, 100, 255, 0.12)',
    '--pf-active-hover': 'rgba(118, 100, 255, 0.18)',
    '--pf-active-color': '#5642c7',
  },

  dark: {
    '--mantine-color-body': '#070a16',
    '--mantine-color-text': '#f5f7ff',
    '--mantine-color-dimmed': '#b6bed5',
    '--mantine-color-default-border': 'rgba(157, 169, 255, 0.16)',
    '--mantine-color-default-hover': 'rgba(255, 255, 255, 0.05)',

    '--pf-bg': '#070a16',
    '--pf-panel': '#0d1224',
    '--pf-panel-2': '#11182d',
    '--pf-line': 'rgba(157, 169, 255, 0.16)',
    '--pf-text': '#f5f7ff',
    '--pf-muted': '#b6bed5',
    '--pf-label': '#c6cce0',
    '--pf-accent': '#7664ff',
    '--pf-accent-2': '#a18bff',
    '--pf-cyan': '#63d5ff',
    '--pf-input-bg': '#080c1a',
    '--pf-input-border': 'rgba(255, 255, 255, 0.09)',
    '--pf-progress-bg': '#252c44',
    '--pf-header-bg': 'rgba(8, 11, 24, 0.86)',
    '--pf-glass': 'linear-gradient(135deg, rgba(255,255,255,.035), rgba(255,255,255,.012))',
    '--pf-glow': 'radial-gradient(circle at 75% 5%, rgba(92,65,218,.14), transparent 28%)',
    '--pf-text-gradient': t.other.textGradient,
    '--pf-shadow': '0 18px 50px rgba(0, 0, 0, 0.1)',
    '--pf-active-bg': 'rgba(118, 100, 255, 0.18)',
    '--pf-active-hover': 'rgba(118, 100, 255, 0.26)',
    '--pf-active-color': '#c4b8ff',
  },
})
