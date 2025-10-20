"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ExternalLink, MoreVertical, Pin, Link as LinkIcon, Star } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { IconMapper } from "@/components/icon-mapper"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "./ui/button"

interface AppCardProps {
  app: {
    id: string
    name: string
    slug: string
    description?: string | null
    icon?: string | null
    openMode: string
    url: string
    isPinned?: boolean
  }
  onPin?: (appId: string) => void
  onUnpin?: (appId: string) => void
}

export function AppCard({ app, onPin, onUnpin }: AppCardProps) {
  const handleOpen = (mode: 'internal' | 'external') => {
    if (mode === 'external') {
      window.open(app.url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleCopyLink = () => {
    const url = `${window.location.origin}/internal/${app.slug}`
    navigator.clipboard.writeText(url)
  }

  const togglePin = () => {
    if (app.isPinned && onUnpin) {
      onUnpin(app.id)
    } else if (!app.isPinned && onPin) {
      onPin(app.id)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="group relative overflow-hidden border-2 hover:border-primary/50 hover:shadow-lg transition-all">
        {app.isPinned && (
          <div className="absolute top-2 right-2 z-10">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          </div>
        )}
        
        <Link href={`/internal/${app.slug}`} className="block p-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <IconMapper name={app.icon || undefined} className="w-8 h-8" />
            </div>
            
            <div className="space-y-1">
              <h3 className="font-semibold text-sm line-clamp-1">
                {app.name}
              </h3>
              {app.description && (
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {app.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {app.openMode === 'EXTERNAL' && (
                <>
                  <ExternalLink className="w-3 h-3" />
                  <span>Externo</span>
                </>
              )}
              {app.openMode === 'INTERNAL' && (
                <>
                  <LinkIcon className="w-3 h-3" />
                  <span>Interno</span>
                </>
              )}
              {app.openMode === 'SMART' && (
                <>
                  <LinkIcon className="w-3 h-3" />
                  <span>Smart</span>
                </>
              )}
            </div>
          </div>
        </Link>

        <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.preventDefault()}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem asChild>
                <Link href={`/internal/${app.slug}`}>
                  <LinkIcon className="mr-2 h-4 w-4" />
                  Abrir
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOpen('external')}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Abrir em nova aba
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={togglePin}>
                <Pin className="mr-2 h-4 w-4" />
                {app.isPinned ? 'Remover favorito' : 'Adicionar favorito'}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleCopyLink}>
                <LinkIcon className="mr-2 h-4 w-4" />
                Copiar link
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>
    </motion.div>
  )
}
