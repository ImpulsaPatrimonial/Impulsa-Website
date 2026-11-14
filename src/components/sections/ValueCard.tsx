type ValueCardProps = {
  number: string
  title: string
  text: string
}

export function ValueCard({ number, title, text }: ValueCardProps) {
  return (
    <div className="about-value-card">
      <span className="font-serif text-[32px] leading-none text-brand lg:text-[44px]">
        {number}
      </span>
      <div className="flex flex-col gap-2.5 lg:gap-3.5">
        <h3 className="m-0 font-serif text-2xl font-normal leading-[1.2] text-navy lg:text-[30px]">
          {title}
        </h3>
        <p className="m-0 text-[15px] leading-[1.7] text-ink lg:text-base lg:leading-[1.75]">
          {text}
        </p>
      </div>
    </div>
  )
}
