"use client";

import AddIcon from "@mui/icons-material/Add";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Avatar from "@mui/material/Avatar";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useRef, useState } from "react";
import messages from "../../messages/en.json";

export function AppShell() {
  const t = (key: keyof typeof messages.shell) => messages.shell[key];
  const isNarrow = useMediaQuery("(max-width:1023px)");
  const [railOpen, setRailOpen] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);
  const panelTriggerRef = useRef<HTMLButtonElement>(null);

  const closePanel = () => {
    setPanelOpen(false);
    window.requestAnimationFrame(() => panelTriggerRef.current?.focus());
  };

  const panel = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar sx={{ justifyContent: "space-between", borderBottom: 1, borderColor: "divider" }}>
        <Typography component="h2" variant="h6">{t("panelTitle")}</Typography>
        <IconButton aria-label={t("closePanel")} onClick={closePanel}>
          <CloseIcon />
        </IconButton>
      </Toolbar>
      <Box sx={{ flex: 1, overflowY: "auto", p: 3 }}>
        <Typography color="text.secondary">{t("panelEmpty")}</Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
      <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Toolbar>
          <IconButton aria-label={t("menuToggle")} onClick={() => setRailOpen((open) => !open)}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ ml: 1, flex: 1 }}>{t("appName")}</Typography>
          <Typography sx={{ mr: 1 }}>{t("userName")}</Typography>
          <Avatar>{t("userInitials")}</Avatar>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flex: 1, minHeight: 0, display: "flex" }}>
        <Box component="nav" aria-label={t("recentChats")} sx={{ width: railOpen ? 240 : 72, flexShrink: 0, borderRight: 1, borderColor: "divider", bgcolor: "background.paper", p: 1.5, display: "flex", flexDirection: "column" }}>
          <Button startIcon={<AddIcon />} variant="outlined" sx={{ justifyContent: railOpen ? "flex-start" : "center" }}>
            {railOpen ? t("newChat") : null}
          </Button>
          {railOpen ? (
            <>
              <Typography variant="subtitle2" sx={{ mt: 3, mb: 1 }}>{t("recentChats")}</Typography>
              <Button fullWidth sx={{ justifyContent: "flex-start", borderLeft: 3, borderColor: "error.main" }}>
                {t("referenceLetterRequest")}
              </Button>
              <Button sx={{ mt: "auto" }} startIcon={<AddIcon />}>{t("feedback")}</Button>
            </>
          ) : null}
        </Box>
        <Box component="section" sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <Toolbar>
            <Typography component="h1" variant="h5">{t("referenceLetterRequest")}</Typography>
            {!isNarrow && !panelOpen ? (
              <Button ref={panelTriggerRef} sx={{ ml: "auto" }} onClick={() => setPanelOpen(true)}>{t("openPanel")}</Button>
            ) : null}
          </Toolbar>
          <Box sx={{ flex: 1 }} />
          <Box component="form" sx={{ p: 2 }}>
            <TextField fullWidth placeholder={t("messagePlaceholder")} />
            <Typography variant="caption" sx={{ display: "block", mt: 1 }}>{t("disclaimer")}</Typography>
          </Box>
        </Box>
        {isNarrow ? (
          <>
            {!panelOpen ? <Button ref={panelTriggerRef} onClick={() => setPanelOpen(true)} sx={{ position: "fixed", right: 16, bottom: 16 }}>{t("openPanel")}</Button> : null}
            <Drawer anchor="right" open={panelOpen} onClose={closePanel} sx={{ "& .MuiDrawer-paper": { width: "100%", maxWidth: "100%" } }}>
              {panel}
            </Drawer>
          </>
        ) : (
          panelOpen ? (
            <Box component="aside" aria-label={t("panelTitle")} sx={{ width: 360, flexShrink: 0, borderLeft: 1, borderColor: "divider", bgcolor: "background.paper" }}>
              {panel}
            </Box>
          ) : null
        )}
      </Box>
    </Box>
  );
}
