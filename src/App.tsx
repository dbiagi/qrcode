import './index.css'
import './i18n/i18n.ts'

import { createTheme, CssBaseline, ThemeProvider } from '@mui/material'
import { StrictMode, Suspense, useMemo, useState } from 'react'

import { Loading } from '@/components/Loading.tsx'
import { Home } from '@/pages/Home.tsx'
import { COLOR_MODE_STORAGE_KEY, type ColorMode, ColorModeContext } from '@/theme/colorMode.ts'

function getInitialColorMode(): ColorMode {
  if (typeof localStorage !== 'undefined') {
    const stored = localStorage.getItem(COLOR_MODE_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') {
      return stored
    }
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

function App() {
  const [mode, setMode] = useState<ColorMode>(getInitialColorMode)

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => {
        setMode((prev) => {
          const next = prev === 'light' ? 'dark' : 'light'
          localStorage.setItem(COLOR_MODE_STORAGE_KEY, next)
          return next
        })
      },
    }),
    [mode],
  )

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
        typography: {
          fontFamily: 'Segoe UI, Roboto, sans-serif',
          h1: { fontSize: 'clamp(2rem, 5vw + 1rem, 3rem)', fontWeight: 500 },
          h2: { fontSize: 'clamp(1.5rem, 5vw + 1rem, 2rem)', fontWeight: 500 },
          h3: { fontSize: 'clamp(1.2rem, 5vw + 1rem, 1.5rem)', fontWeight: 500 },
        },
      }),
    [mode],
  )

  return (
    <StrictMode>
      <ColorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        </ThemeProvider>
      </ColorModeContext.Provider>
    </StrictMode>
  )
}

export default App
