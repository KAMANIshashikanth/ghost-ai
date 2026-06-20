import { RefreshCw, Share2, FileText } from "lucide-react"

interface AuthPageLayoutProps {
  children: React.ReactNode
}

const features = [
  {
    icon: RefreshCw,
    title: "AI Architecture Generation",
    description: "Describe your system, AI maps it to nodes and edges on a live canvas.",
  },
  {
    icon: Share2,
    title: "Real-time Collaboration",
    description: "Live cursors, presence indicators, and shared node editing across your team.",
  },
  {
    icon: FileText,
    title: "Instant Spec Generation",
    description: "Export a complete Markdown technical spec directly from the canvas graph.",
  },
]

export function AuthPageLayout({ children }: AuthPageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <div
        className="relative flex w-full flex-col md:w-[47%]"
        style={{ backgroundColor: "#0a0a0a" }}
      >
        <div className="flex flex-1 flex-col px-[60px] pb-10 pt-[60px]">
          <div className="flex items-center gap-2.5">
            <div
              className="size-7 shrink-0"
              style={{
                backgroundColor: "#00D4D4",
                borderRadius: "6px",
              }}
            />
            <span className="text-base font-medium text-white">
              Ghost AI
            </span>
          </div>

          <div className="mt-[calc(40vh-200px)] md:mt-[18vh]">
            <h1 className="max-w-[400px] text-[36px] font-bold leading-[1.2] text-white">
              Design systems at the
              <br />
              speed of thought.
            </h1>

            <p
              className="mt-4 max-w-[440px] text-sm leading-relaxed"
              style={{ color: "#888" }}
            >
              Describe your architecture in plain English. Ghost AI maps it to a
              shared canvas your whole team can refine in real time.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="flex items-start gap-3">
                  <div
                    className="flex size-[34px] shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: "#1a1a1a" }}
                  >
                    <Icon className="size-4" style={{ color: "#00D4D4" }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {feature.title}
                    </p>
                    <p
                      className="mt-0.5 text-[12.5px] leading-relaxed"
                      style={{ color: "#666" }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-auto pt-10">
            <p className="text-xs" style={{ color: "#444" }}>
              &copy; 2026 Ghost AI. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <div
        className="flex w-full items-center justify-center md:w-[53%]"
        style={{ backgroundColor: "#111111" }}
      >
        <div className="w-full max-w-[380px] px-6 py-12 md:px-0 md:py-0">
          {children}
        </div>
      </div>
    </div>
  )
}
