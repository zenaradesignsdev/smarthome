import { Archivo } from 'next/font/google'

// One variable family for the whole site. Headlines use the width axis (see `.type-display`).
export const fontSans = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-sans',
  display: 'swap',
})
