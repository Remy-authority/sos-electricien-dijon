import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { siteConfig } from '@/config/site.config'

export function WhyUs() {
  return (
    <section
      className="relative bg-gradient-to-b from-sand-50 to-sand-100 py-12 lg:py-32"
      aria-labelledby="whyus-title"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          id="whyus-title"
          eyebrow="Notre façon de travailler"
          title={
            <>
              Quatre principes,
              <br />
              <span className="text-gradient-ink italic">appliqués à chaque appel</span>
            </>
          }
          subtitle="Quatre décisions prises sur chaque intervention, que vous pouvez nous rappeler."
        />

        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {siteConfig.whyUs.map((item, idx) => (
            <AnimatedSection
              key={item.title}
              delay={(idx % 2) * 0.1}
              className="group relative overflow-hidden rounded-lg border border-sand-200 bg-white p-5 text-center transition-all duration-300 md:text-left lg:p-8 hover:-translate-y-1 hover:border-brand-400/40 hover:shadow-card-hover"
            >
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/6 blur-2xl transition-opacity duration-500 group-hover:bg-accent-500/10"
              />
              <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-ink-950 text-brand-300 md:mx-0 lg:h-14 lg:w-14">
                <ServiceIcon icon={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="relative mt-4 text-xl leading-snug lg:mt-6 lg:text-2xl">{item.title}</h3>
              <p className="relative mt-3 leading-relaxed text-sand-600">{item.desc}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
