import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '@/components/PageTransition'
import AnimatedSection from '@/components/AnimatedSection'
import ProjectCard from '@/components/ProjectCard'
import Chatbot from '@/components/Chatbot'
import { projects } from '@/data/projects'
import { prewarmEmbeddings } from '@/services/rag'

// Particle background component
function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const PARTICLE_COUNT = 60
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(224, 58, 62, ${p.alpha})`
        ctx.fill()
      })

      // Draw faint connecting lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(224, 58, 62, ${0.04 * (1 - dist / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  )
}

export default function Home() {
  // Pre-warm embeddings as soon as the home page mounts so the first
  // chatbot query doesn't have to wait for all chunks to embed
  useEffect(() => {
    prewarmEmbeddings()
  }, [])

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <ParticleBackground />

        {/* Radial gradient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(224,58,62,0.07) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="text-accent-red font-mono text-sm mb-4 tracking-widest uppercase">
              Hello, I&apos;m
            </p>
            <h1 className="font-heading font-bold text-5xl sm:text-7xl md:text-8xl text-text-primary leading-none mb-4">
              Shayon
              <br />
              <span className="text-accent-red">Biswas</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="text-text-muted text-lg sm:text-xl mt-4 mb-3 font-medium"
          >
            CS Student @ University of Maryland &middot; AI/ML Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            className="text-text-muted text-base max-w-xl leading-relaxed mb-10"
          >
            Sophomore at UMD studying Computer Science, focused on AI engineering and machine
            learning. Building projects at the intersection of full-stack development and
            intelligent systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/projects" className="btn-primary">
              View My Work
            </Link>
            <a href="/papers/resume.pdf" download className="btn-outline">
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-text-muted text-xs tracking-widest uppercase font-mono">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-8 bg-gradient-to-b from-accent-red to-transparent"
          />
        </motion.div>
      </section>

      {/* Featured projects */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <AnimatedSection className="mb-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-accent-red font-mono text-xs uppercase tracking-widest mb-2">
                Selected Work
              </p>
              <h2 className="section-heading">Projects</h2>
            </div>
            <Link
              to="/projects"
              className="text-text-muted hover:text-accent-red text-sm transition-colors font-medium hidden sm:block"
            >
              All projects &rarr;
            </Link>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.slice(0, 4).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link to="/projects" className="btn-outline w-full justify-center">
            All projects &rarr;
          </Link>
        </div>
      </section>

      {/* Research teaser */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <AnimatedSection>
          <div className="card border-accent-red/20 bg-gradient-to-br from-card to-[#150808] p-8 md:p-10">
            <p className="text-accent-red font-mono text-xs uppercase tracking-widest mb-3">
              Research
            </p>
            <h3 className="font-heading text-2xl font-bold text-text-primary mb-3">
              Arctic Cyclone Frequency & Sea Ice
            </h3>
            <p className="text-text-muted text-sm leading-relaxed max-w-2xl mb-6">
              Undergraduate research through UMD&apos;s FIRE program investigating how Arctic
              cyclone frequency affects sea ice melt using CESM2/CICE6 simulations on the Derecho
              supercomputer.
            </p>
            <Link to="/research" className="btn-primary">
              Read Research &rarr;
            </Link>
          </div>
        </AnimatedSection>
      </section>

      {/* Chatbot */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <AnimatedSection className="mb-8">
          <p className="text-accent-red font-mono text-xs uppercase tracking-widest mb-3">
            AI Assistant
          </p>
          <h2 className="section-heading mb-3">Ask About Shayon</h2>
          <p className="text-text-muted text-sm max-w-lg">
            Ask me anything about Shayon — powered by RAG and Llama3.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="card border-border overflow-hidden" style={{ height: '480px' }}>
            <Chatbot />
          </div>
        </AnimatedSection>
      </section>
    </PageTransition>
  )
}
