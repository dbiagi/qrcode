import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { Box, Container, IconButton, Paper, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import { QRCodeGenerator } from '@/components/qrcode/QRCodeGenerator.tsx'
import { useColorMode } from '@/theme/colorMode.ts'

export function Home() {
  const { t } = useTranslation()
  const { mode, toggleColorMode } = useColorMode()

  return (
    <>
      <title>{t('title')}</title>

      <Box component="header" sx={{ display: 'flex', justifyContent: 'flex-end', pt: 2 }}>
        <IconButton
          onClick={toggleColorMode}
          aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Box>

      <Typography variant="h1" align="center" sx={{ mb: 2 }}>
        {t('title')}
      </Typography>

      <main id="center">
        <Container id="app-container" maxWidth="md" sx={{ px: { xs: 1, md: 3 } }}>
          <Paper elevation={3} variant="outlined" sx={{ borderRadius: 3, p: { xs: 2, sm: 4 }, mt: 2 }}>
            <QRCodeGenerator />
          </Paper>
        </Container>
      </main>
    </>
  )
}
