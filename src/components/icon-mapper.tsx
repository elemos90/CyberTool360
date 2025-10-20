import * as Icons from "lucide-react"
import { LucideProps } from "lucide-react"

export function IconMapper({ name, ...props }: { name?: string } & LucideProps) {
  if (!name) {
    return <Icons.AppWindow {...props} />
  }

  const Icon = (Icons as any)[name]
  
  if (!Icon) {
    return <Icons.AppWindow {...props} />
  }

  return <Icon {...props} />
}
