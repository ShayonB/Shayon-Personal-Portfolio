import { motion } from 'framer-motion'
import PageTransition from '@/components/PageTransition'
import AnimatedSection from '@/components/AnimatedSection'

export default function Research() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <AnimatedSection className="mb-14">
          <p className="text-accent-red font-mono text-xs uppercase tracking-widest mb-3">
            Undergraduate Research
          </p>
          <h1 className="section-heading mb-4">Research</h1>
          <p className="text-text-muted text-base max-w-xl">
            Climate science research conducted through UMD&apos;s FIRE (First-Year Innovation &amp;
            Research Experience) program, 2024–2025.
          </p>
        </AnimatedSection>

        {/* Main research entry */}
        <AnimatedSection className="mb-12">
          <div className="card border-accent-red/20 p-8">
            {/* Title & Role */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-text-primary mb-1.5">
                  Arctic Cyclone Frequency and Its Effects on Sea Ice
                </h2>
                <p className="text-accent-red text-sm font-medium">
                  FIRE Program · University of Maryland · 2024–2025
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <span className="tag-red">Climate Science</span>
                <span className="tag border-blue-800/50 text-blue-400 bg-blue-500/5">HPC</span>
              </div>
            </div>

            {/* Role badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="tag">Undergraduate Researcher</span>
              <span className="tag">Peer Learning Mentor (PLM)</span>
            </div>

            {/* Summary */}
            <div className="mb-8">
              <h3 className="font-heading text-sm font-semibold text-text-primary uppercase tracking-wider mb-3">
                Project Summary
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Investigated how Arctic cyclone frequency affects sea ice melt and concentration
                using controlled climate simulations. Compared a storm-heavy year (1992) versus a
                storm-light year (2004) against a climatological control run. The goal was to
                isolate the effect of cyclone activity on sea ice dynamics independent of other
                climate variability.
              </p>
            </div>

            {/* Methods */}
            <div className="mb-8">
              <h3 className="font-heading text-sm font-semibold text-text-primary uppercase tracking-wider mb-3">
                Methods & Tools
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Climate Model', value: 'CESM2 (compset G/GIAF)' },
                  { label: 'Sea Ice Model', value: 'CICE6' },
                  { label: 'Resolution', value: 'f19_g17 (~2° atm, ~1° ocean)' },
                  {
                    label: 'Supercomputer',
                    value: 'Derecho (NSF NCAR)',
                  },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-bg rounded-lg p-3 border border-border">
                    <p className="text-text-muted text-xs font-mono mb-1">{label}</p>
                    <p className="text-text-primary text-sm font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Finding */}
            <div className="mb-8 border-l-2 border-accent-red pl-4">
              <h3 className="font-heading text-sm font-semibold text-text-primary uppercase tracking-wider mb-2">
                Key Finding
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                The 1992 storm-heavy year showed significantly greater sea ice melt and lower ice
                concentration compared to both the 2004 storm-light year and the climatological
                control run. This confirms that Arctic cyclone frequency substantially impacts sea
                ice dynamics — cyclone-driven mixing, wind stress, and heat fluxes all contribute
                to accelerated melt.
              </p>
            </div>

            {/* PLM Role */}
            <div className="mb-8 bg-bg rounded-lg p-5 border border-border">
              <h3 className="font-heading text-sm font-semibold text-text-primary uppercase tracking-wider mb-2">
                Peer Learning Mentor Role
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                As a PLM, I mentored first-year students in research methods, data analysis
                workflows, and scientific communication. This included guiding peers through
                climate data interpretation and helping them develop their own research questions
                within the FIRE curriculum.
              </p>
            </div>

            {/* Documents */}
            <div className="mb-8">
              <h3 className="font-heading text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
                Documents
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/papers/annotated-Team5_Cyclone_Frequency.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm"
                >
                  View Research Poster &rarr;
                </a>
                <a
                  href="/papers/FIRE_298_Project_Paper.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm"
                >
                  Download Research Paper &rarr;
                </a>
              </div>
            </div>

            {/* Poster embed */}
            <div className="mb-8">
              <h3 className="font-heading text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
                Research Poster
              </h3>
              <div className="w-full rounded-lg overflow-hidden border border-border bg-bg">
                <iframe
                  src="/papers/annotated-Team5_Cyclone_Frequency.pdf"
                  title="Arctic Cyclone Research Poster"
                  className="w-full"
                  style={{ height: '70vh', minHeight: '480px' }}
                />
                <div className="p-3 flex justify-end border-t border-border">
                  <a
                    href="/papers/annotated-Team5_Cyclone_Frequency.pdf"
                    download
                    className="text-accent-red text-xs hover:underline"
                  >
                    Download Poster PDF
                  </a>
                </div>
              </div>
            </div>

            {/* Acknowledgment */}
            <p className="text-text-muted text-xs leading-relaxed border-t border-border pt-5">
              High-performance computing support provided by the Derecho system
              (doi:10.5065/qx9apg09), NSF National Center for Atmospheric Research, sponsored
              by the National Science Foundation.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </PageTransition>
  )
}
