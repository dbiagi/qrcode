import CleaningServicesIcon from '@mui/icons-material/CleaningServices'
import DownloadIcon from '@mui/icons-material/Download'
import { Box, Button, Stack } from '@mui/material'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { getDataForType, type QRCodeInputType, type QRCodeInputValues } from '@/components/qrcode/index.ts'
import { QRCodeForm } from '@/components/qrcode/QRCodeForm.tsx'
import { QRCodeImage } from '@/components/qrcode/QRCodeImage.tsx'
import { QRCodeTypeSelector } from '@/components/qrcode/QRCodeTypeSelector.tsx'
import { useStylingQRCode } from '@/hooks/qrcode/useStylingQRCode'

// Intrinsic resolution of the QR code (and of downloaded images). Display size is controlled by CSS.
const QR_SIZE = 1024

type QRCodeGeneratorProps = {
  initialType?: QRCodeInputType
  initialData?: QRCodeInputValues
}

export function QRCodeGenerator({ initialType = 'text', initialData = {} as QRCodeInputValues }: QRCodeGeneratorProps) {
  const { t } = useTranslation()
  const [selectedType, setSelectedType] = useState<QRCodeInputType>(initialType)
  const [data, setData] = useState(initialData)
  const [isSubmitted, setIsSubmitted] = useState(false)
  // Changing this key remounts QRCodeForm, which resets its internal useForm state to initialValues.
  const [formKey, setFormKey] = useState(0)

  const onTypeChange = (value: QRCodeInputType) => {
    setSelectedType(value)
  }

  const { qrCode, ref: qrcodeContainer } = useStylingQRCode({
    width: QR_SIZE,
    height: QR_SIZE,
    data: getDataForType(selectedType, data),
  })

  const onSubmitHandler = (values: QRCodeInputValues) => {
    setIsSubmitted(true)
    setData(values)
  }

  const onClearHandler = () => {
    setSelectedType(initialType)
    setData(initialData)
    setIsSubmitted(false)
    setFormKey(key => key + 1)
  }

  const onDownloadHandler = async () => {
    if (!isSubmitted) {
      return
    }
    await qrCode.download({ extension: 'png' })
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 18rem), 1fr))',
        gap: 4,
      }}
    >
      <Stack spacing={2}>
        <QRCodeTypeSelector selectType={selectedType} onChange={onTypeChange} />
        <QRCodeForm key={formKey} type={selectedType as QRCodeInputType} onSubmit={onSubmitHandler} />
      </Stack>
      <Stack spacing={2}>
        <Box
          sx={{
            'width': '100%',
            'maxWidth': 300,
            'mx': 'auto',
            'alignSelf': 'center',
            '& svg, & canvas, & img': {
              display: 'block',
              width: '100%',
              height: 'auto',
            },
          }}
        >
          {isSubmitted && (<div ref={qrcodeContainer} />)}
          {!isSubmitted && <QRCodeImage alt={t('qrcode_placeholder_img_alt')} height={QR_SIZE} width={QR_SIZE} />}
        </Box>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
          <Button variant="outlined" onClick={onClearHandler} endIcon={<CleaningServicesIcon />}>
            {t('qrcode_clear_button_text')}
          </Button>
          <Button variant="contained" onClick={onDownloadHandler} endIcon={<DownloadIcon />}>
            {t('qrcode_download_button_text')}
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
