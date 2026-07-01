"use client"

import { Container, Typography, Stack } from "@mui/material"
import {
  PAGE_TITLE,
  PAGE_DESCRIPTION,
  TRIAL_SECTION_TITLE,
  SUBSCRIPTION_SECTION_TITLE,
  RULES_SECTION_TITLE,
} from "../constants"
import { TrialLessonCard } from "./TrialLessonCard"
import { StudyRulesCard } from "./StudyRulesCard"
import { SubscriptionInfoCard } from "./SubscriptionInfoCard"

export function ProgramsPage() {
  return (
    <>
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: "#120000",
            textAlign: "center",
            mb: 1,
            fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.5rem" },
          }}
        >
          {PAGE_TITLE}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ textAlign: "center", maxWidth: 640, mx: "auto", mb: { xs: 4, md: 6 } }}
        >
          {PAGE_DESCRIPTION}
        </Typography>

        <Stack spacing={{ xs: 6, md: 8 }} sx={{ alignItems: "center" }}>
          <BoxSection title={TRIAL_SECTION_TITLE}>
            <TrialLessonCard />
          </BoxSection>

          <BoxSection title={SUBSCRIPTION_SECTION_TITLE}>
            <SubscriptionInfoCard />
          </BoxSection>

          <BoxSection title={RULES_SECTION_TITLE}>
            <StudyRulesCard />
          </BoxSection>
        </Stack>
      </Container>
    </>
  )
}

function BoxSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Stack spacing={3} sx={{ alignItems: "center", width: "100%" }}>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: "#7d1616",
          textAlign: "center",
          fontSize: { xs: "1.1rem", md: "1.35rem" },
        }}
      >
        {title}
      </Typography>
      {children}
    </Stack>
  )
}
