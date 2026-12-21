import { notFound } from 'next/navigation'
import Link from 'next/link'
import { projectsData } from '@/data/projects'

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projectsData.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: `${project.name} — PRS-OS Library`,
    description: project.tagline,
  }
}

export default async function LibraryBookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projectsData.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-12 max-w-3xl mx-auto font-sans">
      <Link href="/" className="font-mono text-xs text-primary hover:underline">
        ← Back to PRS-OS
      </Link>
      <h1 className="mt-6 font-display text-4xl">{project.name}</h1>
      <p className="mt-2 text-muted-foreground">{project.tagline}</p>

      <section className="mt-8 space-y-6">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-primary">The Problem</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.challenges[0] || project.tagline}
          </p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-primary">What Solves It</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.overview}</p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-primary">What I Made</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.architecture}</p>
        </div>
      </section>
    </main>
  )
}
