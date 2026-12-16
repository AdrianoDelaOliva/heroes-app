import background from "@/assets/hero-empty-search-bg.png";

type EmptySearchStateProps = {
  title?: string;
  description?: string;
};


export function EmptySearchState({
  title = "Aún no has buscado nada",
  description = "Escribe un nombre, un poder o un equipo, o usa los filtros para encontrar a tu héroe.",
}: EmptySearchStateProps) {
  return (
    <section
      aria-label={title}
      className="relative isolate overflow-hidden rounded-2xl"
      data-testid="empty-search-state"
    >
      <img
        src={background}
        alt=""
        className="block aspect-video min-h-80 w-full object-cover object-bottom mask-[linear-gradient(to_bottom,transparent,black_18%,black_88%,transparent),linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] mask-intersect mt-36"
      />
      <div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-8 text-center sm:pt-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {title}
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
    </section>
  );
}