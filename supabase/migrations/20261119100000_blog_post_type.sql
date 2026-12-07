-- I6 · Tipo de publicación en blog_posts
alter table public.blog_posts
  add column post_type text not null default 'articulo'
  check (post_type in ('articulo', 'noticia', 'guia', 'evento'));

create index blog_posts_type_idx on public.blog_posts (post_type);

-- Datos de prueba: tipos variados en posts existentes (por slug)
update public.blog_posts set post_type = 'guia'
  where slug = 'reforma-lfpriorpi-que-cambia';
update public.blog_posts set post_type = 'articulo'
  where slug = 'declaraciones-maestra-local-pais';
update public.blog_posts set post_type = 'guia'
  where slug = 'beneficiario-controlador';
update public.blog_posts set post_type = 'noticia'
  where slug = 'activos-virtuales-obligaciones-2027';
update public.blog_posts set post_type = 'articulo'
  where slug = 'autorregularizacion-espontanea';
update public.blog_posts set post_type = 'guia'
  where slug = 'acuerdos-conclusivos-prodecon';
update public.blog_posts set post_type = 'articulo'
  where slug = 'libros-corporativos-al-dia';
update public.blog_posts set post_type = 'evento'
  where slug = 'reconocimiento-imcp-obra-colaborativa-2026';
update public.blog_posts set post_type = 'evento'
  where slug = 'reforma-lfpriorpi-coparmex';
