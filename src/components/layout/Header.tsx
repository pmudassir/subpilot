interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-border-dark bg-bg-dark">
      <div className="flex items-center gap-4 flex-1">
        <h1 className="text-base font-semibold text-slate-100">{title}</h1>
        <div className="relative w-64 group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search orders, customers..."
            className="w-full h-9 pl-10 pr-4 bg-card-dark border-none rounded-lg text-sm focus:ring-1 focus:ring-primary placeholder-slate-500 text-slate-100"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-card-dark text-slate-500 transition-colors">
          <span className="material-symbols-outlined text-[20px]">notifications</span>
        </button>
        <div className="h-6 w-[1px] bg-border-dark"></div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium hidden md:block text-slate-100">Alex Rivera</span>
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold border border-primary/30">
            AR
          </div>
        </div>
      </div>
    </header>
  );
}
