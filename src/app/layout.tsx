import type { Metadata } from "next"
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter"
import { ThemeProvider } from "@mui/material/styles"
import { CssBaseline } from "@mui/material"
import theme from "./theme"
import { Header } from "./shared/components/Header"
import { Footer } from "./shared/components/Footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "Репетиторский центр «Делай как надо»",
  description: "Твой путь к успеху начинается здесь! Онлайн-занятия по английскому языку.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <Header />
            <main>{children}</main>
            <Footer />
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  )
}
