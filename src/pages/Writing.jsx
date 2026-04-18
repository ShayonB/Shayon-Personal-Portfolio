import PageTransition from '@/components/PageTransition'
import AnimatedSection from '@/components/AnimatedSection'
import { motion } from 'framer-motion'

const writings = [
  {
    title: 'Income Classification ML Report',
    tag: 'Machine Learning',
    tagColor: 'red',
    description:
      '10-page technical report covering EDA, model selection, hyperparameter tuning, and results on a Kaggle income dataset. Compares Logistic Regression, Random Forest, and Gradient Boosting classifiers with RandomizedSearchCV optimization.',
    pdf: '/papers/income-classification-report.pdf',
  },
  {
    title: 'Political Survey EDA Report',
    tag: 'Data Analysis',
    tagColor: 'gold',
    description:
      'Analytical report on exploratory findings from a political survey dataset. Identifies demographic trends and produces annotated visualizations.',
    pdf: '/papers/political-eda-report.pdf',
  },
  {
    title: 'Arctic Cyclone Frequency Research Paper',
    tag: 'Climate Research · HPC',
    tagColor: 'blue',
    description:
      'FIRE program research paper on Arctic cyclone frequency effects on sea ice using CESM2/CICE6 climate simulations on the Derecho supercomputer (NSF NCAR). Compares storm-heavy (1992) vs storm-light (2004) years against a climatological control.',
    pdf: '/papers/FIRE_298_Project_Paper.pdf',
    poster: '/papers/annotated-Team5_Cyclone_Frequency.pdf',
  },
]

const tagClass = {
  red: 'tag-red',
  gold: 'tag-gold',
  blue: 'tag border-blue-800/50 text-blue-400 bg-blue-500/5',
}

export default function Writing() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <AnimatedSection className="mb-12">
          <p className="text-accent-red font-mono text-xs uppercase tracking-widest mb-3">
            Papers & Reports
          </p>
          <h1 className="section-heading mb-4">Writing</h1>
          <p className="text-text-muted text-base max-w-xl">
            Technical reports and research papers produced across coursework and independent
            research.
          </p>
        </AnimatedSection>

        <div className="flex flex-col gap-5">
          {writings.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.08 }}
              className="card hover:shadow-[0_0_24px_rgba(224,58,62,0.06)]"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <span className={`${tagClass[item.tagColor]} shrink-0 text-xs`}>
                  {item.tag}
                </span>
              </div>
              <p className="text-text-muted text-sm leading-relaxed mb-5">{item.description}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={item.pdf}
                  download
                  className="btn-outline text-sm"
                >
                  Download PDF
                </a>
                {item.poster && (
                  <a
                    href={item.poster}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-sm"
                  >
                    View Poster
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
