import { Box } from '@mui/material'

import loadingImage from '@/assets/images/loading.gif'

export function Loading() {
  return (
    <Box sx={{ position: 'fixed', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <img src={loadingImage} alt="Loading" width={64} height={64} />
    </Box>
  )
}
