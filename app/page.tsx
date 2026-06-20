import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { SignIn } from "@clerk/nextjs"
import { AuthPageLayout } from "@/components/auth/auth-page-layout"

export default async function Home() {
  const { userId } = await auth()

  if (userId) {
    redirect("/editor")
  }

  return (
    <AuthPageLayout>
      <SignIn
        appearance={{
          variables: {
            colorBackground: "#1c1c1c",
            colorForeground: "#fff",
            colorInput: "#252525",
            colorInputForeground: "#fff",
            colorBorder: "#333",
            colorPrimary: "#00D4D4",
            colorMuted: "#252525",
            colorMutedForeground: "#888",
            colorDanger: "#ff4d4f",
            colorSuccess: "#34d399",
            colorWarning: "#fbbf24",
            borderRadius: "8px",
            fontFamily: "var(--font-inter)",
            fontFamilyButtons: "var(--font-inter)",
          },
          elements: {
            card: "rounded-2xl p-10 shadow-none",
            headerTitle: "text-[22px] font-bold text-center text-white",
            headerSubtitle: "text-[13px] text-center mt-1.5",
            socialButtonsBlockButton:
              "h-[46px] rounded-lg border text-sm font-medium justify-start gap-3 pl-3",
            socialButtonsBlockButtonText: "font-medium",
            dividerLine: "bg-[#2a2a2a]",
            dividerText: "text-xs",
            formFieldLabel: "text-[13px] font-medium mb-2 text-white",
            formFieldInput:
              "h-[46px] rounded-lg border px-4 text-sm text-white placeholder:text-[#555]",
            formButtonPrimary:
              "h-[50px] w-full rounded-lg text-[15px] font-bold text-[#0a1a1a]",
            footerAction: "bg-[#161616] -mx-10 -mb-10 mt-6 px-6 py-4 rounded-b-2xl",
            footerActionText: "text-[13px]",
            footerActionLink: "text-[13px]",
            footer: "text-center",
            footerItem: "text-center",
          },
        }}
      />
    </AuthPageLayout>
  )
}
