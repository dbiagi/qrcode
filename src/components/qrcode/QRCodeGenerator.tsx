import { Button, Group, SimpleGrid, Stack } from '@mantine/core'
import { BroomIcon, DownloadSimpleIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { getDataForType, type QRCodeInputType, type QRCodeInputValues } from '@/components/qrcode/index.ts'
import { QRCodeForm } from '@/components/qrcode/QRCodeForm.tsx'
import { QRCodeImage } from '@/components/qrcode/QRCodeImage.tsx'
import { QRCodeTypeSelector } from '@/components/qrcode/QRCodeTypeSelector.tsx'
import { useStylingQRCode } from '@/hooks/qrcode/useStylingQRCode'

import classes from './QRCodeGenerator.module.css'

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
    <SimpleGrid minColWidth="min(100%, 18rem)" autoFlow="auto-fit" spacing="xl">
      <Stack gap="md">
        <QRCodeTypeSelector selectType={selectedType} onChange={onTypeChange} />
        <QRCodeForm key={formKey} type={selectedType as QRCodeInputType} onSubmit={onSubmitHandler} />
      </Stack>
      <Stack>
        <div className={classes.preview}>
          {isSubmitted && (<div ref={qrcodeContainer} />)}
          {!isSubmitted && <QRCodeImage alt={t('qrcode_placeholder_img_alt')} height={QR_SIZE} width={QR_SIZE} />}
        </div>
        <Group justify="center">
          <Button onClick={onClearHandler} rightSection={<BroomIcon />}>{t('qrcode_clear_button_text')}</Button>
          <Button onClick={onDownloadHandler} rightSection={<DownloadSimpleIcon />}>{t('qrcode_download_button_text')}</Button>
        </Group>
      </Stack>
    </SimpleGrid>
  )
}
