import { Link } from 'react-router-dom'
import PageTransition from '@/components/PageTransition'

export default function NotFound() {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-accent-red text-xs uppercase tracking-widest mb-4">404</p>
        <h1 className="font-heading text-5xl font-bold text-text-primary mb-4">
          Page Not Found
        </h1>
        <p className="text-text-muted mb-8">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link to="/" className="btn-primary">
          Go Home
        </Link>
      </div>
    </PageTransition>
  )
}
