"use client"

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu"
import { useState } from "react"
import Link from "next/link"
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_EMAIL,
  NAV_ITEMS,
  OGRNIP,
  INN,
} from "../constants"

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <AppBar
        position="static"
        sx={{ bgcolor: "#7d1616", boxShadow: "none" }}
        component="nav"
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 32, md: 40 } }}>
            <Typography
              variant="caption"
              sx={{
                color: "rgba(255,255,255,0.8)",
                mr: { xs: 1, md: 3 },
                whiteSpace: "nowrap",
              }}
            >
              ОГРНИП: {OGRNIP}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "rgba(255,255,255,0.8)",
                display: { xs: "none", sm: "inline" },
              }}
            >
              ИНН: {INN}
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <Typography
              variant="caption"
              sx={{
                color: "rgba(255,255,255,0.8)",
                display: { xs: "none", md: "inline" },
              }}
            >
              {SITE_EMAIL}
            </Typography>
          </Toolbar>
        </Container>
      </AppBar>

      <AppBar
        position="sticky"
        sx={{ bgcolor: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 56, md: 64 } }}>
            <Box
              component={Link}
              href="/main"
              sx={{
                textDecoration: "none",
                display: "flex",
                alignItems: "baseline",
                gap: { xs: 0.5, sm: 1 },
                minWidth: 0,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: "#7d1616",
                  fontWeight: 700,
                  letterSpacing: "-0.5px",
                  fontSize: { xs: "1rem", sm: "1.25rem" },
                  whiteSpace: "nowrap",
                }}
              >
                {SITE_NAME}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#120000",
                  opacity: 0.6,
                  display: { xs: "none", sm: "inline" },
                }}
              >
                {SITE_TAGLINE}
              </Typography>
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}>
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.href}
                  component={Link}
                  href={item.href}
                  sx={{
                    color: "#120000",
                    fontWeight: 500,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    "&:hover": { color: "#7d1616", bgcolor: "transparent" },
                  }}
                >
                  {item.label}
                </Button>
              ))}
              <Button
                component={Link}
                href="https://wa.me/79790365242"
                variant="contained"
                size="small"
                sx={{
                  ml: 1,
                  bgcolor: "#7d1616",
                  "&:hover": { bgcolor: "#5f1010" },
                  textTransform: "none",
                  borderRadius: "6px",
                  whiteSpace: "nowrap",
                }}
              >
                Связаться
              </Button>
            </Box>

            <IconButton
              sx={{ display: { xs: "flex", md: "none" }, color: "#120000" }}
              onClick={() => setMobileOpen(true)}
              aria-label="Открыть меню"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        <Box sx={{ width: { xs: 260, sm: 280 }, pt: 2 }}>
          <List>
            {NAV_ITEMS.map((item) => (
              <ListItem key={item.href} disablePadding>
                <ListItemButton
                  component={Link}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <Box sx={{ p: 2 }}>
            <Button
              component={Link}
              href="https://wa.me/79790365242"
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#7d1616",
                "&:hover": { bgcolor: "#5f1010" },
                textTransform: "none",
              }}
            >
              Связаться с нами
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  )
}
