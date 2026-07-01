"use client"

import { Container, Typography } from "@mui/material"
import { PAGE_TITLE } from "../constants"

export function PolicyPage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 8 } }}>
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 3,
          color: "#120000",
          fontSize: { xs: "1.5rem", md: "2.5rem" },
        }}
      >
        {PAGE_TITLE}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Настоящая Политика обработки персональных данных (далее — Политика) определяет порядок обработки персональных данных пользователей сайта delaykaknado.ru (далее — Оператор).
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        Оператор обеспечивает защиту обрабатываемых персональных данных от несанкционированного доступа и разглашения.
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Полный текст политики доступен по запросу на электронную почту: delaykaknadorepet@gmail.com
      </Typography>
    </Container>
  )
}
