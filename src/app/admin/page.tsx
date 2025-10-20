"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { 
  ArrowLeft, 
  AppWindow, 
  FolderTree, 
  Users, 
  Shield,
  BarChart3,
  Plus,
  Pencil,
  Trash2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { IconMapper } from "@/components/icon-mapper"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

interface User {
  id: string
  email: string
  role: string
}

interface App {
  id: string
  name: string
  slug: string
  url: string
  description?: string | null
  openMode: string
  icon?: string | null
  active: boolean
  category: { id: string; name: string }
}

interface Category {
  id: string
  name: string
  slug: string
  icon?: string | null
  _count?: { apps: number }
}

interface MetricsSummary {
  period: number
  totalOpens: number
  uniqueUsers: number
  topApps: Array<{
    app: { name: string; slug: string; icon?: string | null }
    count: number
  }>
}

export default function AdminPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [user, setUser] = React.useState<User | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [apps, setApps] = React.useState<App[]>([])
  const [categories, setCategories] = React.useState<Category[]>([])
  const [metrics, setMetrics] = React.useState<MetricsSummary | null>(null)
  const [metricsPeriod, setMetricsPeriod] = React.useState<7 | 30>(7)
  
  // Category dialog state
  const [categoryDialog, setCategoryDialog] = React.useState(false)
  const [editingCategory, setEditingCategory] = React.useState<Category | null>(null)
  const [categoryForm, setCategoryForm] = React.useState({
    name: "",
    slug: "",
    icon: "Folder",
    order: 0,
  })

  React.useEffect(() => {
    checkAuth()
  }, [])

  React.useEffect(() => {
    if (user) {
      fetchData()
    }
  }, [user])

  React.useEffect(() => {
    if (user?.role === 'ADMIN') {
      fetchMetrics()
    }
  }, [user, metricsPeriod])

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/me')
      
      if (!res.ok) {
        router.push('/signin')
        return
      }

      const { user } = await res.json()
      
      if (user.role !== 'ADMIN' && user.role !== 'MANAGER') {
        toast({
          title: "Acesso negado",
          description: "Você não tem permissão para acessar esta página",
          variant: "destructive",
        })
        router.push('/')
        return
      }

      setUser(user)
    } catch (error) {
      console.error('Error checking auth:', error)
      router.push('/signin')
    } finally {
      setLoading(false)
    }
  }

  const fetchData = async () => {
    try {
      const [appsRes, categoriesRes] = await Promise.all([
        fetch('/api/apps'),
        fetch('/api/categories'),
      ])

      if (appsRes.ok) {
        const { apps } = await appsRes.json()
        setApps(apps)
      }

      if (categoriesRes.ok) {
        const { categories } = await categoriesRes.json()
        setCategories(categories)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const fetchMetrics = async () => {
    try {
      const res = await fetch(`/api/metrics/summary?period=${metricsPeriod}`)
      
      if (res.ok) {
        const data = await res.json()
        setMetrics(data)
      }
    } catch (error) {
      console.error('Error fetching metrics:', error)
    }
  }

  const handleDeleteApp = async (slug: string) => {
    if (!confirm('Tem certeza que deseja deletar este app?')) return

    try {
      const res = await fetch(`/api/apps/${slug}`, { method: 'DELETE' })
      
      if (res.ok) {
        toast({ title: "App deletado com sucesso" })
        fetchData()
      } else {
        throw new Error('Failed to delete app')
      }
    } catch (error) {
      toast({
        title: "Erro ao deletar app",
        variant: "destructive",
      })
    }
  }

  const handleOpenCategoryDialog = (category?: Category) => {
    if (category) {
      setEditingCategory(category)
      setCategoryForm({
        name: category.name,
        slug: category.slug,
        icon: category.icon || "Folder",
        order: 0,
      })
    } else {
      setEditingCategory(null)
      setCategoryForm({
        name: "",
        slug: "",
        icon: "Folder",
        order: 0,
      })
    }
    setCategoryDialog(true)
  }

  const handleSaveCategory = async () => {
    if (!categoryForm.name || !categoryForm.slug) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha nome e slug",
        variant: "destructive",
      })
      return
    }

    try {
      const url = editingCategory 
        ? `/api/categories/${editingCategory.slug}`
        : '/api/categories'
      
      const method = editingCategory ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryForm),
      })

      if (!res.ok) {
        throw new Error('Failed to save category')
      }

      toast({
        title: editingCategory ? "Categoria atualizada" : "Categoria criada",
      })

      setCategoryDialog(false)
      fetchData()
    } catch (error) {
      toast({
        title: "Erro ao salvar categoria",
        variant: "destructive",
      })
    }
  }

  const handleDeleteCategory = async (slug: string) => {
    if (!confirm('Tem certeza que deseja deletar esta categoria?')) return

    try {
      const res = await fetch(`/api/categories/${slug}`, { method: 'DELETE' })
      
      if (res.ok) {
        toast({ title: "Categoria deletada" })
        fetchData()
      } else {
        throw new Error('Failed to delete category')
      }
    } catch (error) {
      toast({
        title: "Erro ao deletar categoria",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/')}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao início
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Painel Admin</h1>
              <p className="text-muted-foreground">Gestão do CyberTool360</p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="apps" className="space-y-6">
          <TabsList>
            <TabsTrigger value="apps">
              <AppWindow className="mr-2 h-4 w-4" />
              Apps
            </TabsTrigger>
            <TabsTrigger value="categories">
              <FolderTree className="mr-2 h-4 w-4" />
              Categorias
            </TabsTrigger>
            {user.role === 'ADMIN' && (
              <>
                <TabsTrigger value="users">
                  <Users className="mr-2 h-4 w-4" />
                  Utilizadores
                </TabsTrigger>
                <TabsTrigger value="metrics">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Métricas
                </TabsTrigger>
              </>
            )}
          </TabsList>

          {/* Apps Tab */}
          <TabsContent value="apps">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Apps</CardTitle>
                    <CardDescription>
                      Gerir aplicações do launcher
                    </CardDescription>
                  </div>
                  <Button onClick={() => router.push('/admin/apps/new')}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nova App
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {apps.map((app) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <IconMapper name={app.icon || undefined} className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{app.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {app.category.name} • {app.openMode}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => router.push(`/admin/apps/${app.slug}`)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        {user.role === 'ADMIN' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteApp(app.slug)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Categorias</CardTitle>
                    <CardDescription>
                      Gerir categorias de apps
                    </CardDescription>
                  </div>
                  <Button onClick={() => handleOpenCategoryDialog()}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nova Categoria
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <IconMapper name={category.icon || undefined} className="h-6 w-6" />
                        <div>
                          <h3 className="font-semibold">{category.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {category._count?.apps || 0} apps
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleOpenCategoryDialog(category)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        {user.role === 'ADMIN' && (
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleDeleteCategory(category.slug)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Metrics Tab */}
          {user.role === 'ADMIN' && (
            <TabsContent value="metrics">
              <div className="grid gap-6 md:grid-cols-3 mb-6">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Total de Aberturas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{metrics?.totalOpens || 0}</div>
                    <p className="text-xs text-muted-foreground">
                      Últimos {metricsPeriod} dias
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Utilizadores Únicos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{metrics?.uniqueUsers || 0}</div>
                    <p className="text-xs text-muted-foreground">
                      Últimos {metricsPeriod} dias
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Apps Ativos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{apps.filter(a => a.active).length}</div>
                    <p className="text-xs text-muted-foreground">
                      De {apps.length} total
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Top Apps</CardTitle>
                      <CardDescription>
                        Apps mais utilizados
                      </CardDescription>
                    </div>
                    <Select
                      value={metricsPeriod.toString()}
                      onValueChange={(v) => setMetricsPeriod(parseInt(v) as 7 | 30)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">7 dias</SelectItem>
                        <SelectItem value="30">30 dias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  {metrics?.topApps && metrics.topApps.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={metrics.topApps}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="app.name" 
                          angle={-45}
                          textAnchor="end"
                          height={100}
                        />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="hsl(var(--primary))" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      Sem dados de métricas
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Users Tab */}
          {user.role === 'ADMIN' && (
            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>Utilizadores</CardTitle>
                  <CardDescription>
                    Gerir utilizadores e permissões (funcionalidade em desenvolvimento)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Esta funcionalidade será implementada em breve.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>

        {/* Dialog de Categoria */}
        <Dialog open={categoryDialog} onOpenChange={setCategoryDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? 'Editar Categoria' : 'Nova Categoria'}
              </DialogTitle>
              <DialogDescription>
                Configure os detalhes da categoria
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="cat-name">Nome *</Label>
                <Input
                  id="cat-name"
                  value={categoryForm.name}
                  onChange={(e) => {
                    const name = e.target.value
                    const slug = name
                      .toLowerCase()
                      .normalize("NFD")
                      .replace(/[\u0300-\u036f]/g, "")
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")
                    setCategoryForm({ ...categoryForm, name, slug })
                  }}
                  placeholder="Desenvolvimento"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cat-slug">Slug *</Label>
                <Input
                  id="cat-slug"
                  value={categoryForm.slug}
                  onChange={(e) => setCategoryForm({ ...categoryForm, slug: e.target.value })}
                  placeholder="desenvolvimento"
                  disabled={!!editingCategory}
                />
                {editingCategory && (
                  <p className="text-xs text-muted-foreground">
                    O slug não pode ser alterado após criação
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cat-icon">Ícone (Lucide)</Label>
                <Input
                  id="cat-icon"
                  value={categoryForm.icon}
                  onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                  placeholder="Code, Folder, Shield..."
                />
                <p className="text-xs text-muted-foreground">
                  Nome do ícone Lucide. Ver: <a href="https://lucide.dev" target="_blank" rel="noopener" className="underline">lucide.dev</a>
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setCategoryDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveCategory}>
                Salvar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
