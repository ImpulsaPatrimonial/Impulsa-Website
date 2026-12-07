import { ImagePlaceholder } from '@/components/sections/ImagePlaceholder'

type AuthorBoxProps = {
  name: string
  role: string
  bio: string
}

export function AuthorBox({ name, role, bio }: AuthorBoxProps) {
  return (
    <div className="flex items-start gap-3.5 border border-line p-5 lg:gap-5 lg:p-7">
      {/* DECISIÓN: avatar circular explícito (rounded-full) como en 07-blog-articulo.html. */}
      <ImagePlaceholder className="size-14 shrink-0 rounded-full lg:size-[72px]" />
      <div className="flex flex-col gap-1 lg:gap-1.5">
        <strong className="font-serif text-lg font-medium text-navy lg:text-xl">
          {name}
        </strong>
        <span className="text-[13px] text-muted lg:text-sm">{role}</span>
        {bio.trim() ? (
          <span className="text-sm text-ink lg:text-[15px]">{bio}</span>
        ) : null}
      </div>
    </div>
  )
}
