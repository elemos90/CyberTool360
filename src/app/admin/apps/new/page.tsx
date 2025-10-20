"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save } from "lucide-react"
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

interface Category {
  id: string
  name: string
  slug: string
}

export default function NewAppPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [categories, setCategories] = React.useState<Category[]>([])
  const [loading, setLoading] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: "",
    slug: "",
    description: "",
    url: "",
    openMode: "SMART",
    allowlistDomains: "",
    icon: "Box",
    tags: "",
    categoryId: "",
    active: true,
  })

  React.useEffect(() => {
    fetchCategories()
  }, [])

  // Auto-gera slug ao digitar o nome
  React.useEffect(() => {
    if (formData.name && !formData.slug) {
      const slug = formData.name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
      setFormData(prev => ({ ...prev, slug }))
    }
  }, [formData.name])

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories')
      if (res.ok) {
        const { categories } = await res.json()
        setCategories(categories)
        if (categories.length > 0) {
          setFormData(prev => ({ ...prev, categoryId: categories[0].id }))
        }
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validações
    if (!formData.name || !formData.slug || !formData.url || !formData.categoryId) {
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

    setLoading(true)

    try {
      const res = await fetch('/api/apps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to create app')
      }

      toast({
        title: "App criado com sucesso!",
        description: "O app foi adicionado ao launcher",
      })

      router.push('/admin')
    } catch (error: any) {
      toast({
        title: "Erro ao criar app",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-6 flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => router.push('/admin')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Novo App</h1>
            <p className="text-muted-foreground">Adicionar novo app ao launcher</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Informações do App</CardTitle>
              <CardDescription>
                Configure os detalhes do novo app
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
                  placeholder="Portal de Cibersegurança"
                  required
                />
              </div>

              {/* Slug */}
              <div className="space-y-2">
                <Label htmlFor="slug">Slug (URL) *</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="portal-ciberseguranca"
                  pattern="[a-z0-9-]+"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Usado na URL: /internal/{formData.slug || "..."}
                </p>
              </div>

              {/* Descrição */}
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Breve descrição do app..."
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
                  placeholder="https://exemplo.com"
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
                    <SelectItem value="SMART">SMART - Inteligente (recomendado)</SelectItem>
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
                    value={formData.allowlistDomains}
                    onChange={(e) => setFormData({ ...formData, allowlistDomains: e.target.value })}
                    placeholder="exemplo.com,api.exemplo.com"
                    required={formData.openMode === 'INTERNAL'}
                  />
                  <p className="text-xs text-muted-foreground">
                    Lista CSV de domínios permitidos no iframe. Ex: app.empresa.com,api.empresa.com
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
                  value={formData.icon}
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
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="seguranca,iso,auditoria"
                />
                <p className="text-xs text-muted-foreground">
                  Tags separadas por vírgula para pesquisa
                </p>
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
              disabled={loading}
              className="flex-1"
            >
              <Save className="mr-2 h-4 w-4" />
              {loading ? 'Criando...' : 'Criar App'}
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
