"use client"

import { createTheme } from "@mui/material/styles"

export const COLORS = {
  burgundy: "#7d1616",
  milk: "#ffffff",
  black: "#120000",
} as const

const theme = createTheme({
  palette: {
    primary: {
      main: COLORS.burgundy,
    },
    background: {
      default: COLORS.milk,
    },
    text: {
      primary: COLORS.black,
    },
  },
  typography: {
    h2: {
      fontWeight: 800,
      lineHeight: 1.1,
    },
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 700,
    },
    body1: {
      lineHeight: 1.7,
    },
    body2: {
      lineHeight: 1.7,
    },
  },
  shape: {
    borderRadius: 6,
  },
})

export default theme
