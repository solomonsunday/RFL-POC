import { ThemeProvider } from "@mui/material/styles";
import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { theme } from "../../shared/theme/theme";
import { AppShell } from "./app-shell";

function renderShell() {
  return render(
    <ThemeProvider theme={theme}>
      <NextIntlClientProvider locale="en" messages={messages}>
        <AppShell />
      </NextIntlClientProvider>
    </ThemeProvider>,
  );
}

describe("AppShell", () => {
  it("renders the three-pane workspace", () => {
    renderShell();

    expect(screen.getByRole("heading", { name: "Reference letter request" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Recent chats" })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "Role information" })).toBeInTheDocument();
  });

  it("closes and reopens the contextual panel", () => {
    renderShell();

    fireEvent.click(screen.getByRole("button", { name: "Close contextual panel" }));
    expect(screen.queryByRole("complementary", { name: "Role information" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open contextual panel" }));
    expect(screen.getByRole("complementary", { name: "Role information" })).toBeInTheDocument();
  });
});
