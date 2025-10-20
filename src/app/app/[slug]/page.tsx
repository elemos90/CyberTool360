import { redirect } from 'next/navigation';

/**
 * Rota legada: /app/[slug]
 * Redireciona permanentemente para o novo endpoint seguro: /internal/[slug]
 */
export default function LegacyAppPage({ params }: { params: { slug: string } }) {
  redirect(`/internal/${params.slug}`);
}
