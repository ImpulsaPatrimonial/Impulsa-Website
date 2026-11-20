import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { ValueCard } from '@/components/sections/ValueCard'
import { aboutPrinciples } from '@/content/about'
import fondo from '@/assets/images/nosotros-principios-fondo.jpg'

export function AboutPrinciples() {
  const data = aboutPrinciples

  return (
    <section
      className="about-principles"
      aria-labelledby="principios-titulo"
    >
      <div className="about-principles-bg" aria-hidden="true">
        <img
          src={fondo}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
          width={1920}
          height={1100}
          loading="lazy"
        />
        <span className="about-principles-tint" />
      </div>

      <div className="wrap about-principles-in">
        <Reveal className="about-principles-copy flex flex-col gap-[22px]">
          <Eyebrow tone="dark">{data.eyebrow}</Eyebrow>
          <h2
            id="principios-titulo"
            className="h2-section text-white xl:text-[52px]"
          >
            {data.title}
          </h2>
          <p className="lead m-0 max-w-[480px] text-on-dark">
            {data.text}
          </p>
        </Reveal>

        <div className="flex flex-col gap-4 md:gap-6 lg:gap-10">
          {data.cards.map((card, i) => (
            <Reveal key={card.number} variant="card" index={i}>
              <ValueCard
                number={card.number}
                title={card.title}
                text={card.text}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
