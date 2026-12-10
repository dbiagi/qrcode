import { createContext, useContext } from 'react'

export type ColorMode = 'light' | 'dark'

export const COLOR_MODE_STORAGE_KEY = 'color-mode'

export const ColorModeContext = createContext<{
  mode: ColorMode
  toggleColorMode: () => void
}>({
  mode: 'light',
  toggleColorMode: () => {},
})

export function useColorMode() {
  return useContext(ColorModeContext)
}
