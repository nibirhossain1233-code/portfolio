export default function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="group rounded-2xl border border-white/5 bg-white/4 p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/30">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Icon size={25} />
        </div>

        <span className="text-xs text-[#707070]">Overview</span>
      </div>

      <div className="mt-5">
        <h3 className="text-3xl font-extrabold text-white">
          {item.value}
        </h3>

        <p className="mt-1 text-sm font-semibold text-muted">
          {item.title}
        </p>

        <p className="mt-3 text-xs text-accent">
          {item.change}
        </p>
      </div>
    </div>
  );
}