"use client"

import { Container, Typography, Stack, Link as MuiLink } from "@mui/material"
import { PAGE_TITLE, SECTIONS } from "../constants"
import Link from "next/link"

export function SvedenPage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 8 } }}>
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 4,
          color: "#120000",
          fontSize: { xs: "1.5rem", md: "2.5rem" },
        }}
      >
        {PAGE_TITLE}
      </Typography>
      <Stack spacing={2}>
        {SECTIONS.map((section, i) => (
          <MuiLink
            key={i}
            component={Link}
            href={section.href}
            sx={{
              display: "block",
              p: 2,
              bgcolor: "#f9f5f5",
              borderRadius: 2,
              color: "#120000",
              textDecoration: "none",
              fontWeight: 500,
              "&:hover": { bgcolor: "#f0e8e8" },
            }}
          >
            {section.label}
          </MuiLink>
        ))}
      </Stack>
    </Container>
  )
}
