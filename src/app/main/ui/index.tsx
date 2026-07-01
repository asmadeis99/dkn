"use client"

import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
} from "@mui/material"
import Image from "next/image"
import Link from "next/link"
import {
  HERO_TITLE,
  HERO_SUBTITLE,
  HERO_CTA,
  ABOUT_TITLE,
  ABOUT_TEXT,
  PROGRAMS_TITLE,
  PROGRAMS,
  WHY_TITLE,
  WHY_ITEMS,
  CONTACT_TITLE,
  CONTACT_TEXT,
} from "../constants"
import { SITE_EMAIL, TELEGRAM_LINK, WHATSAPP_LINK } from "@/app/shared/constants"
import TelegramIcon from "@mui/icons-material/Telegram"
import WhatsAppIcon from "@mui/icons-material/WhatsApp"

export function MainPage() {
  return (
    <>
      <Box
        sx={{
          minHeight: { xs: "auto", md: "90vh" },
          py: { xs: 8, md: 0 },
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(135deg, #7d1616 0%, #5f1010 50%, #120000 100%)",
          color: "#ffffff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: { xs: "100%", md: 720 } }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.75rem", sm: "2rem", md: "3.5rem" },
                mb: 2,
              }}
            >
              {HERO_TITLE}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 400,
                opacity: 0.9,
                mb: 4,
                fontSize: { xs: "0.95rem", sm: "1rem", md: "1.25rem" },
                lineHeight: 1.6,
              }}
            >
              {HERO_SUBTITLE}
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                component={Link}
                href={WHATSAPP_LINK}
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#ffffff",
                  color: "#7d1616",
                  fontWeight: 700,
                  textTransform: "none",
                  px: { xs: 3, md: 4 },
                  py: { xs: 1.25, md: 1.5 },
                  "&:hover": { bgcolor: "#f0f0f0" },
                }}
              >
                {HERO_CTA}
              </Button>
              <Button
                component={Link}
                href="/programs"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "rgba(255,255,255,0.5)",
                  color: "#ffffff",
                  textTransform: "none",
                  px: { xs: 3, md: 4 },
                  py: { xs: 1.25, md: 1.5 },
                  "&:hover": { borderColor: "#ffffff", bgcolor: "rgba(255,255,255,0.1)" },
                }}
              >
                Наши программы
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 4, md: 10 }, bgcolor: "#ffffff" }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            sx={{
              textAlign: "center",
              mb: 2,
              fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.5rem" },
              color: "#120000",
            }}
          >
            {ABOUT_TITLE}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: "center",
              maxWidth: 720,
              mx: "auto",
              color: "text.secondary",
            }}
          >
            {ABOUT_TEXT}
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 4, md: 6 }, bgcolor: "#f9f5f5", textAlign: "center" }}>
        <Container maxWidth="lg">
          <Image
            src="/images/dkn_header.png"
            alt="Преподаватели репетиторского центра «Делай как надо»"
            width={960}
            height={384}
            style={{
              maxWidth: "100%",
              height: "auto",
              borderRadius: "12px",
              boxShadow: "0 4px 24px rgba(125,22,22,0.15)",
            }}
            priority
          />
        </Container>
      </Box>

      <Box sx={{ py: { xs: 4, md: 10 }, bgcolor: "#f9f5f5" }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            sx={{
              textAlign: "center",
              mb: { xs: 4, md: 6 },
              fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.5rem" },
              color: "#120000",
            }}
          >
            {PROGRAMS_TITLE}
          </Typography>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={{ xs: 2, md: 4 }}
            sx={{ justifyContent: "center", alignItems: { xs: "stretch", md: "flex-start" } }}
          >
            {PROGRAMS.map((program, i) => (
              <Card
                key={i}
                sx={{
                  flex: { md: 1 },
                  maxWidth: { xs: "100%", md: 380 },
                  borderRadius: 3,
                  boxShadow: "0 4px 20px rgba(125,22,22,0.1)",
                  transition: "transform 0.2s",
                  "&:hover": { transform: "translateY(-4px)" },
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: "#7d1616",
                      mb: 2,
                      fontSize: { xs: "1.1rem", md: "1.35rem" },
                    }}
                  >
                    {program.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {program.desc}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 4, md: 10 }, bgcolor: "#ffffff" }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            sx={{
              textAlign: "center",
              mb: { xs: 4, md: 6 },
              fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.5rem" },
              color: "#120000",
            }}
          >
            {WHY_TITLE}
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            sx={{ justifyContent: "center", flexWrap: "wrap" }}
          >
            {WHY_ITEMS.map((item, i) => (
              <Box
                key={i}
                sx={{
                  flex: { xs: "1 1 100%", sm: "1 1 240px" },
                  maxWidth: { xs: "100%", sm: 300 },
                  textAlign: "center",
                  p: 2,
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    bgcolor: "#7d1616",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 2,
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "1.25rem",
                  }}
                >
                  {i + 1}
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    mb: 1,
                    color: "#120000",
                    fontSize: { xs: "1rem", md: "1.25rem" },
                  }}
                >
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.desc}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      <Box
        sx={{
          py: { xs: 4, md: 10 },
          bgcolor: "#6f1919",
          color: "#ffffff",
          textAlign: "center",
        }}
      >
        <Container maxWidth="sm">
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: "1.5rem", md: "2rem" },
            }}
          >
            {CONTACT_TITLE}
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, mb: 3 }}>
            {CONTACT_TEXT}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 3,
              fontWeight: 600,
              fontSize: { xs: "1rem", md: "1.25rem" },
              wordBreak: "break-all",
            }}
          >
            {SITE_EMAIL}
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ justifyContent: "center" }}
          >
            <Button
              component={Link}
              href={TELEGRAM_LINK}
              target="_blank"
              variant="outlined"
              startIcon={<TelegramIcon />}
              sx={{
                color: "#ffffff",
                borderColor: "rgba(255,255,255,0.5)",
                textTransform: "none",
                width: { xs: "100%", sm: "auto" },
                "&:hover": { borderColor: "#ffffff", bgcolor: "rgba(255,255,255,0.1)" },
              }}
            >
              Telegram
            </Button>
            <Button
              component={Link}
              href={WHATSAPP_LINK}
              target="_blank"
              variant="outlined"
              startIcon={<WhatsAppIcon />}
              sx={{
                color: "#ffffff",
                borderColor: "rgba(255,255,255,0.5)",
                textTransform: "none",
                width: { xs: "100%", sm: "auto" },
                "&:hover": { borderColor: "#ffffff", bgcolor: "rgba(255,255,255,0.1)" },
              }}
            >
              WhatsApp
            </Button>
          </Stack>
        </Container>
      </Box>
    </>
  )
}
