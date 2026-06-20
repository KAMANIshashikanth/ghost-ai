import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ui } from "@clerk/ui";
import { dark } from "@clerk/ui/themes";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost AI",
  description: "Real-time collaborative system design workspace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ClerkProvider
          ui={ui}
          appearance={{
            theme: dark,
            variables: {
              colorPrimary: "var(--accent-primary)",
              colorForeground: "var(--text-primary)",
              colorBackground: "var(--bg-surface)",
              colorInput: "var(--bg-elevated)",
              colorInputForeground: "var(--text-primary)",
              colorBorder: "var(--border-default)",
              colorMuted: "var(--bg-subtle)",
              colorMutedForeground: "var(--text-muted)",
              colorDanger: "var(--state-error)",
              colorSuccess: "var(--state-success)",
              colorWarning: "var(--state-warning)",
              borderRadius: "0.625rem",
              fontFamily: "var(--font-inter)",
              fontFamilyButtons: "var(--font-inter)",
            },
            elements: {
              card: "bg-elevated rounded-2xl shadow-lg border border-border",
              headerTitle: "text-copy-primary",
              headerSubtitle: "text-copy-muted",
              socialButtonsBlockButton: "border-border bg-elevated text-copy-primary hover:bg-subtle",
              dividerLine: "bg-border",
              formFieldLabel: "text-copy-secondary",
              formFieldInput: "bg-elevated border-border text-copy-primary placeholder:text-copy-muted",
              formButtonPrimary: "bg-brand text-base hover:opacity-90",
              footerActionText: "text-copy-muted",
              footerActionLink: "text-brand",
              formFieldErrorText: "text-state-error",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
