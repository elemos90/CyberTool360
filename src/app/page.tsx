"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, User, LogOut, Settings } from "lucide-react"
import { useRouter } from "next/navigation"
import { AppCard } from "@/components/app-card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/use-toast"
import { IconMapper } from "@/components/icon-mapper"

interface Category {
  id: string
  name: string
  slug: string
  icon?: string | null
}

interface App {
  id: string
  name: string
  slug: string
  description?: string | null
  icon?: string | null
  openMode: string
  url: string
  category: Category
  isPinned?: boolean
}

interface User {
  id: string
  name?: string | null
  email: string
  role: string
}

export default function LauncherPage() {
  const router = useRouter()
  const { toast } = useToast()
  
  const [user, setUser] = React.useState<User | null>(null)
  const [apps, setApps] = React.useState<App[]>([])
  const [categories, setCategories] = React.useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all')
  const [searchQuery, setSearchQuery] = React.useState('')
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    fetchInitialData()
  }, [])

  React.useEffect(() => {
    fetchApps()
  }, [selectedCategory, searchQuery])

  const fetchInitialData = async () => {
    try {
      const [userRes, categoriesRes] = await Promise.all([
        fetch('/api/me'),
        fetch('/api/categories'),
      ])

      if (userRes.ok) {
        const { user } = await userRes.json()
        setUser(user)
      }

      if (categoriesRes.ok) {
        const { categories } = await categoriesRes.json()
        setCategories(categories)
      }
    } catch (error) {
      console.error('Error fetching initial data:', error)
    }
  }

  const fetchApps = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      
      if (searchQuery) params.set('search', searchQuery)
      if (selectedCategory !== 'all') params.set('category', selectedCategory)

      const res = await fetch(`/api/apps?${params}`)
      if (res.ok) {
        const { apps } = await res.json()
        setApps(apps)
      }
    } catch (error) {
      console.error('Error fetching apps:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePin = async (appId: string) => {
    try {
      const res = await fetch(`/api/pins/${appId}`, { method: 'POST' })
      
      if (res.ok) {
        setApps((prev) =>
          prev.map((app) => app.id === appId ? { ...app, isPinned: true } : app)
        )
        toast({
          title: "Favorito adicionado",
          description: "App adicionado aos favoritos com sucesso.",
        })
      } else {
        throw new Error('Failed to pin app')
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível adicionar aos favoritos.",
        variant: "destructive",
      })
    }
  }

  const handleUnpin = async (appId: string) => {
    try {
      const res = await fetch(`/api/pins/${appId}`, { method: 'DELETE' })
      
      if (res.ok) {
        setApps((prev) =>
          prev.map((app) => app.id === appId ? { ...app, isPinned: false } : app)
        )
        toast({
          title: "Favorito removido",
          description: "App removido dos favoritos com sucesso.",
        })
      } else {
        throw new Error('Failed to unpin app')
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível remover dos favoritos.",
        variant: "destructive",
      })
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      router.push('/signin')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const pinnedApps = apps.filter(app => app.isPinned)
  const unpinnedApps = apps.filter(app => !app.isPinned)
  const displayApps = [...pinnedApps, ...unpinnedApps]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold">
                CT
              </div>
              <h1 className="text-xl font-bold hidden sm:block">CyberTool360</h1>
            </div>

            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Pesquisar apps..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="px-2 py-1.5 text-sm">
                      <p className="font-medium">{user.name || 'Utilizador'}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => router.push('/profile')}>
                      <User className="mr-2 h-4 w-4" />
                      Perfil
                    </DropdownMenuItem>
                    {(user.role === 'ADMIN' || user.role === 'MANAGER') && (
                      <DropdownMenuItem onClick={() => router.push('/admin')}>
                        <Settings className="mr-2 h-4 w-4" />
                        Admin
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Sair
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button onClick={() => router.push('/signin')}>
                  Entrar
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="sticky top-16 z-40 border-b bg-background/60 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
            >
              Todos
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.slug ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.slug)}
                className="flex items-center gap-2"
              >
                {category.icon && <IconMapper name={category.icon} className="h-4 w-4" />}
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Apps Grid */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="h-40 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : displayApps.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhum app encontrado.</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
            >
              {displayApps.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  onPin={user ? handlePin : undefined}
                  onUnpin={user ? handleUnpin : undefined}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  )
}
