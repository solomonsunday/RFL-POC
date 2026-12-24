"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { theme } from "./theme";
import { StoreProvider } from "@/store/StoreProvider";

type ProvidersProps = {
  children: ReactNode;
  locale: string;
  messages: Record<string, unknown>;
};

export function Providers({ children, locale, messages }: ProvidersProps) {
  return (
    <StoreProvider>
      <AppRouterCacheProvider options={{ enableCssLayer: true }}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </AppRouterCacheProvider>
    </StoreProvider>
  );
}
