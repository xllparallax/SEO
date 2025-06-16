export function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5 h-auto w-full mt-16 md:mt-0 py-5 px-5 md:px-8 overflow-hidden">
      {children}
    </section>
  );
}
