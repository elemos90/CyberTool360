"use client"

import * as React from "react"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface Category {
  id: string
  name: string
  slug: string
}

interface App {
  id: string
  name: string
  slug: string
  description: string | null
  url: string
  openMode: string
  allowlistDomains: string | null
  icon: string | null
  tags: string | null
  categoryId: string
  active: boolean
}

export default function EditAppPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [categories, setCategories] = React.useState<Category[]>([])
  const [loading, setLoading] = React.useState(true)
  const [saving, setSaving] = React.useState(false)
  const [deleting, setDeleting] = React.useState(false)
  const [formData, setFormData] = React.useState<App | null>(null)

  React.useEffect(() => {
    fetchData()
  }, [params.slug])

  const fetchData = async () => {
    try {
      const [appRes, categoriesRes] = await Promise.all([
        fetch(`/api/apps/${params.slug}`),
        fetch('/api/categories'),
      ])

      if (!appRes.ok) {
        throw new Error('App não encontrado')
      }

      const { app } = await appRes.json()
      const { categories } = await categoriesRes.json()

      setFormData({
        ...app,
        description: app.description || "",
        allowlistDomains: app.allowlistDomains || "",
        icon: app.icon || "Box",
        tags: app.tags || "",
      })
      setCategories(categories)
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      })
      router.push('/admin')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData) return

    // Validações
    if (!formData.name || !formData.url || !formData.categoryId) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive",
      })
      return
    }

    // Valida URL
    try {
      new URL(formData.url)
    } catch {
      toast({
        title: "URL inválida",
        description: "Por favor, insira uma URL válida",
        variant: "destructive",
      })
      return
    }

    setSaving(true)

    try {
      // Extrair apenas os campos permitidos para atualização
      const updateData = {
        name: formData.name,
        description: formData.description || null,
        url: formData.url,
        openMode: formData.openMode,
        allowlistDomains: formData.allowlistDomains || null,
        icon: formData.icon || null,
        tags: formData.tags || null,
        categoryId: formData.categoryId,
        active: formData.active,
      }

      const res = await fetch(`/api/apps/${params.slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to update app')
      }

      toast({
        title: "App atualizado!",
        description: "As alterações foram salvas",
      })

      router.push('/admin')
    } catch (error: any) {
      toast({
        title: "Erro ao atualizar",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)

    try {
      const res = await fetch(`/api/apps/${params.slug}`, {
        method: 'DELETE',
      })

      if (!res.ok) {
        throw new Error('Failed to delete app')
      }

      toast({
        title: "App deletado",
        description: "O app foi removido do launcher",
      })

      router.push('/admin')
    } catch (error) {
      toast({
        title: "Erro ao deletar",
        description: "Não foi possível deletar o app",
        variant: "destructive",
      })
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!formData) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/admin')}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Editar App</h1>
              <p className="text-muted-foreground">{formData.name}</p>
            </div>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <Trash2 className="mr-2 h-4 w-4" />
                Deletar
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
                <AlertDialogDescription>
                  Tem certeza que deseja deletar este app? Esta ação não pode ser desfeita.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={deleting}
                  className="bg-destructive hover:bg-destructive/90"
                >
                  {deleting ? 'Deletando...' : 'Deletar'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Informações do App</CardTitle>
              <CardDescription>
                Edite os detalhes do app
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Nome */}
              <div className="space-y-2">
                <Label htmlFor="name">Nome *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              {/* Slug (read-only) */}
              <div className="space-y-2">
                <Label htmlFor="slug">Slug (URL)</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  O slug não pode ser alterado após criação
                </p>
              </div>

              {/* Descrição */}
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description || ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              {/* URL */}
              <div className="space-y-2">
                <Label htmlFor="url">URL *</Label>
                <Input
                  id="url"
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  required
                />
              </div>

              {/* Open Mode */}
              <div className="space-y-2">
                <Label htmlFor="openMode">Modo de Abertura *</Label>
                <Select
                  value={formData.openMode}
                  onValueChange={(value) => setFormData({ ...formData, openMode: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INTERNAL">INTERNAL - Sempre interno</SelectItem>
                    <SelectItem value="EXTERNAL">EXTERNAL - Sempre externa</SelectItem>
                    <SelectItem value="SMART">SMART - Inteligente</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {formData.openMode === 'INTERNAL' && 'Abre sempre no viewer interno com CSP'}
                  {formData.openMode === 'EXTERNAL' && 'Abre sempre em nova aba do navegador'}
                  {formData.openMode === 'SMART' && 'Interno se tiver allowlist, externo caso contrário'}
                </p>
              </div>

              {/* Allowlist Domains */}
              {(formData.openMode === 'INTERNAL' || formData.openMode === 'SMART') && (
                <div className="space-y-2">
                  <Label htmlFor="allowlistDomains">
                    Allowlist de Domínios {formData.openMode === 'INTERNAL' && '*'}
                  </Label>
                  <Input
                    id="allowlistDomains"
                    value={formData.allowlistDomains || ""}
                    onChange={(e) => setFormData({ ...formData, allowlistDomains: e.target.value })}
                    placeholder="exemplo.com,api.exemplo.com"
                    required={formData.openMode === 'INTERNAL'}
                  />
                  <p className="text-xs text-muted-foreground">
                    Lista CSV de domínios permitidos no iframe
                  </p>
                </div>
              )}

              {/* Categoria */}
              <div className="space-y-2">
                <Label htmlFor="category">Categoria *</Label>
                <Select
                  value={formData.categoryId}
                  onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Ícone */}
              <div className="space-y-2">
                <Label htmlFor="icon">Ícone (Lucide)</Label>
                <Input
                  id="icon"
                  value={formData.icon || ""}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="Shield, Code, Database..."
                />
                <p className="text-xs text-muted-foreground">
                  Nome do ícone Lucide. Ver: <a href="https://lucide.dev" target="_blank" rel="noopener" className="underline">lucide.dev</a>
                </p>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  value={formData.tags || ""}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="seguranca,iso,auditoria"
                />
              </div>

              {/* Ativo */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                  <Label htmlFor="active">App Ativo</Label>
                  <p className="text-sm text-muted-foreground">
                    Desative para ocultar o app do launcher
                  </p>
                </div>
                <Switch
                  id="active"
                  checked={formData.active}
                  onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
                />
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex gap-4">
            <Button
              type="submit"
              size="lg"
              disabled={saving}
              className="flex-1"
            >
              <Save className="mr-2 h-4 w-4" />
              {saving ? 'Salvando...' : 'Salvar Alterações'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => router.push('/admin')}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
