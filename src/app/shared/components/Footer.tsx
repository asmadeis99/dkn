"use client"

import { Box, Container, Typography, IconButton, Stack, Link as MuiLink } from "@mui/material"
import TelegramIcon from "@mui/icons-material/Telegram"
import WhatsAppIcon from "@mui/icons-material/WhatsApp"
import {
  SITE_NAME,
  SITE_EMAIL,
  SITE_CITY,
  TELEGRAM_LINK,
  WHATSAPP_LINK,
  OGRNIP,
  INN,
  NAV_ITEMS,
} from "../constants"
import Link from "next/link"

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#6f1919",
        color: "#ffffff",
        pt: { xs: 4, md: 6 },
        pb: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 3, sm: 4 }}
          sx={{ mb: { xs: 3, md: 4 }, justifyContent: "space-between" }}
        >
          <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              {SITE_NAME}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {SITE_CITY}
            </Typography>
          </Box>

          <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
              Навигация
            </Typography>
            <Stack spacing={0.5} sx={{ alignItems: { xs: "center", sm: "flex-start" } }}>
              {NAV_ITEMS.map((item) => (
                <MuiLink
                  key={item.href}
                  component={Link}
                  href={item.href}
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    "&:hover": { color: "#ffffff" },
                  }}
                >
                  {item.label}
                </MuiLink>
              ))}
            </Stack>
          </Box>

          <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
              Контакты
            </Typography>
            <Typography
              variant="body2"
              sx={{
                opacity: 0.8,
                mb: 1,
                wordBreak: "break-all",
              }}
            >
              {SITE_EMAIL}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ justifyContent: { xs: "center", sm: "flex-start" } }}
            >
              <IconButton
                component={Link}
                href={TELEGRAM_LINK}
                target="_blank"
                sx={{
                  color: "#ffffff",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                }}
              >
                <TelegramIcon />
              </IconButton>
              <IconButton
                component={Link}
                href={WHATSAPP_LINK}
                target="_blank"
                sx={{
                  color: "#ffffff",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                }}
              >
                <WhatsAppIcon />
              </IconButton>
            </Stack>
          </Box>
        </Stack>

        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            pt: 2,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            gap: 1,
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            © {new Date().getFullYear()} {SITE_NAME}. ИП Афанасенко Никита Андреевич
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            ОГРНИП: {OGRNIP} | ИНН: {INN}
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
