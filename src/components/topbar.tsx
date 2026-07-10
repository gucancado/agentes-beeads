import { SidebarTrigger } from "@beeads/ui";

export function Topbar() {
  return (
    <header className="flex items-center gap-3 border-b border-border bg-muted px-6 py-3">
      <SidebarTrigger />
      <div className="text-[11px] text-fg/70 tracking-wide">
        Console da plataforma <span className="text-fg">Semente</span>
      </div>
    </header>
  );
}
