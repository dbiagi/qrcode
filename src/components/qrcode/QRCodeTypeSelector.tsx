import ImageIcon from '@mui/icons-material/Image'
import LinkIcon from '@mui/icons-material/Link'
import TextFieldsIcon from '@mui/icons-material/TextFields'
import WifiIcon from '@mui/icons-material/Wifi'
import { ToggleButton, ToggleButtonGroup } from '@mui/material'

import type { QRCodeInputType } from '@/components/qrcode/index.ts'

type QRCodeTypeSelectorProps = {
  selectType?: QRCodeInputType
  onChange?: (value: QRCodeInputType) => void
}

export function QRCodeTypeSelector({ selectType = 'text', onChange }: QRCodeTypeSelectorProps) {
  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      value={selectType}
      onChange={(_, newValue: QRCodeInputType | null) => {
        if (newValue !== null) {
          onChange?.(newValue)
        }
      }}
      aria-label="QR code type"
    >
      <ToggleButton value="text" aria-label="text">
        <TextFieldsIcon />
      </ToggleButton>
      <ToggleButton value="image" aria-label="image">
        <ImageIcon />
      </ToggleButton>
      <ToggleButton value="wifi" aria-label="wifi">
        <WifiIcon />
      </ToggleButton>
      <ToggleButton value="link" aria-label="link">
        <LinkIcon />
      </ToggleButton>
    </ToggleButtonGroup>
  )
}
