import { Roll, ArrowSwap } from './motion-parts'

export function ButtonLabel({
  children,
  arrow = true,
}: {
  children: string
  arrow?: boolean
}) {
  return (
    <>
      <Roll>{children}</Roll>
      {arrow && <ArrowSwap dir="diag" />}
    </>
  )
}
