export function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col w-full h-full p-6 gap-4 overflow-auto">
      {children}
    </section>
  );
}
