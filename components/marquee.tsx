const items = ['Kentang asli', 'Dipanggang', 'Bukan digoreng', 'Tipis & renyah', 'Tanpa pewarna buatan', 'Teman ngemil sehari-hari']

export function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y-4 border-crust bg-secondary py-4 text-secondary-foreground" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-bold uppercase md:text-3xl">
            {item}
            <span className="text-primary">{'●'}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
