"use client"

import * as React from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { generateServiceDescription } from "@/ai/flows/generate-service-description"
import { cn } from "@/lib/utils"
import { RefreshCw, LucideIcon } from "lucide-react"

interface ServiceCardProps {
  title: string
  keywords: string[]
  icon: IconType
  className?: string
}

type IconType = LucideIcon

export function ServiceCard({ title, keywords, icon: Icon, className }: ServiceCardProps) {
  const [description, setDescription] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(false)

  const fetchDescription = async () => {
    setIsLoading(true)
    try {
      const res = await generateServiceDescription({ serviceTitle: title, keywords })
      setDescription(res.description)
    } catch (e) {
      setDescription("Strategic digital solutions tailored to amplify your brand presence and drive real, measurable results for your business.")
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    fetchDescription()
  }, [])

  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] border-primary/10 bg-card p-4 rounded-[2.5rem]",
      className
    )}>
      <div className="absolute top-6 right-6 p-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <button 
          onClick={(e) => { e.stopPropagation(); fetchDescription(); }}
          className="text-muted-foreground hover:text-primary p-2 transition-colors rounded-full hover:bg-primary/10"
          disabled={isLoading}
          title="Regenerate description"
        >
          <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
        </button>
      </div>
      <CardHeader className="pt-8 pb-4">
        <div className="h-16 w-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white group-hover:rotate-[15deg] transition-all duration-500 shadow-lg shadow-primary/5">
          <Icon className="h-8 w-8" />
        </div>
        <CardTitle className="text-3xl font-headline font-bold leading-tight tracking-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pb-10">
        <div className="min-h-[100px]">
          {isLoading ? (
            <div className="space-y-3 pt-2">
              <div className="h-3 bg-muted rounded animate-pulse w-full"></div>
              <div className="h-3 bg-muted rounded animate-pulse w-[92%]"></div>
              <div className="h-3 bg-muted rounded animate-pulse w-[85%]"></div>
            </div>
          ) : (
            <p className="text-muted-foreground leading-relaxed text-base font-medium opacity-85 group-hover:opacity-100 transition-opacity">
              {description}
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {keywords.slice(0, 4).map((k) => (
            <span key={k} className="text-[10px] uppercase tracking-[0.15em] font-bold text-primary px-3 py-1.5 rounded-full bg-primary/5 group-hover:bg-primary/10 group-hover:text-primary transition-all">
              {k}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}