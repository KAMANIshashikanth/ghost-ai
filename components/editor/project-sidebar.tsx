"use client"

import { X, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <div
      data-state={isOpen ? "open" : "closed"}
      className="absolute inset-y-0 left-0 z-50 flex w-72 flex-col bg-elevated border-r border-border shadow-2xl transition-transform duration-200 -translate-x-full data-[state=open]:translate-x-0"
    >
      <div className="flex items-center justify-between border-b border-border px-4 h-12 shrink-0">
        <span className="text-sm font-medium text-copy-primary">Projects</span>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close sidebar">
          <X className="size-4" />
        </Button>
      </div>

      <Tabs defaultValue="my-projects" className="flex flex-1 flex-col overflow-hidden">
        <div className="px-4 pt-3">
          <TabsList className="w-full">
            <TabsTrigger value="my-projects" className="flex-1">My Projects</TabsTrigger>
            <TabsTrigger value="shared" className="flex-1">Shared</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="my-projects" className="flex flex-1 flex-col items-center justify-center px-4 pb-4 text-center">
          <p className="text-sm text-copy-muted">No projects yet</p>
        </TabsContent>

        <TabsContent value="shared" className="flex flex-1 flex-col items-center justify-center px-4 pb-4 text-center">
          <p className="text-sm text-copy-muted">No shared projects</p>
        </TabsContent>
      </Tabs>

      <div className="shrink-0 border-t border-border p-4">
        <Button className="w-full gap-1.5">
          <Plus className="size-4" />
          New Project
        </Button>
      </div>
    </div>
  )
}
