import BottomNav from "@/components/BottomNav";
import RefreshOnFocus from "@/components/RefreshOnFocus";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="mx-auto max-w-lg px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[calc(6rem+env(safe-area-inset-bottom))]">
        {children}
      </main>
      <BottomNav />
      <RefreshOnFocus />
    </>
  );
}
