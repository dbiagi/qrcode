import QrCodeIcon from '@mui/icons-material/QrCode'
import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material'
import { type FormEvent, type ReactNode, useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { QRCodeInputType, QRCodeInputValues } from '@/components/qrcode/index.ts'
import { isWebUrl } from '@/helper/url.ts'

export interface QRCodeInputProps {
  type?: QRCodeInputType
  onSubmit: (values: QRCodeInputValues) => void
}

type FormValues = {
  text: string
  image: string
  ssid: string
  password: string
  encryption: string
  hidden: boolean
  link: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const INITIAL_VALUES: FormValues = {
  text: '',
  image: '',
  ssid: '',
  password: '',
  encryption: 'WPA',
  hidden: false,
  link: '',
}

function WifiInputs({
  values,
  onChange,
}: {
  values: FormValues
  onChange: <K extends keyof FormValues>(field: K, value: FormValues[K]) => void
}) {
  const { t } = useTranslation()

  return (
    <Stack spacing={2}>
      <TextField
        fullWidth
        value={values.ssid}
        onChange={e => onChange('ssid', e.target.value)}
        helperText={t('qrcode_form_wifi_ssid_description')}
      />
      <TextField
        fullWidth
        type="password"
        value={values.password}
        onChange={e => onChange('password', e.target.value)}
        helperText={t('qrcode_form_wifi_password_description')}
      />
      <FormControl fullWidth>
        <Select
          value={values.encryption}
          onChange={e => onChange('encryption', e.target.value)}
        >
          <MenuItem value="WPA">WPA/WPA2/WPA3</MenuItem>
          <MenuItem value="WEP">WEP</MenuItem>
          <MenuItem value="nopass">{t('qrcode_form_wifi_encryption_none')}</MenuItem>
        </Select>
        <FormHelperText>{t('qrcode_form_wifi_encryption_description')}</FormHelperText>
      </FormControl>
      <FormControlLabel
        control={(
          <Checkbox
            checked={values.hidden}
            onChange={e => onChange('hidden', e.target.checked)}
          />
        )}
        label={t('qrcode_form_wifi_hidden_label')}
      />
    </Stack>
  )
}

export function QRCodeForm({ type, onSubmit }: QRCodeInputProps) {
  const currentType = type || 'text'
  const { t } = useTranslation()
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})

  const handleChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (currentType === 'link' && !isWebUrl(values.link)) {
      nextErrors.link = t('qrcode_form_link_input_validation')
    }
    if (currentType === 'text' && !values.text) {
      nextErrors.text = t('qrcode_form_textarea_validation_empty')
    }
    return nextErrors
  }

  const onSubmitHandler = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSubmit(values as unknown as QRCodeInputValues)
  }

  const getFields = (): ReactNode => {
    switch (currentType) {
      case 'text':
        return (
          <TextField
            fullWidth
            multiline
            minRows={3}
            value={values.text}
            onChange={e => handleChange('text', e.target.value)}
            error={Boolean(errors.text)}
            helperText={errors.text || t('qrcode_form_textarea_description')}
          />
        )
      case 'image':
        return (
          <TextField
            fullWidth
            disabled
            value={values.image}
            onChange={e => handleChange('image', e.target.value)}
            placeholder={t('qrcode_form_image_input_wip')}
            helperText={t('qrcode_form_image_input_description')}
          />
        )
      case 'wifi':
        return <WifiInputs values={values} onChange={handleChange} />
      case 'link':
        return (
          <TextField
            fullWidth
            value={values.link}
            onChange={e => handleChange('link', e.target.value)}
            placeholder={t('qrcode_form_link_input_placeholder')}
            error={Boolean(errors.link)}
            helperText={errors.link || t('qrcode_form_link_input_description')}
          />
        )
    }
  }

  return (
    <form onSubmit={onSubmitHandler}>
      <Stack spacing={2}>
        {getFields()}
        <Button type="submit" variant="contained" endIcon={<QrCodeIcon />}>
          {t('qrcode_generate_qrcode')}
        </Button>
      </Stack>
    </form>
  )
}
