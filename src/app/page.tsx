export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-6xl font-bold tracking-tighter md:text-8xl lg:text-9xl">
            IT{' '}
            <span className="bg-gradient-to-r from-[#923FFF] via-[#583FFF] to-[#7DBFFF] bg-clip-text text-transparent">
              Notes
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Bsc.Csit Notes Download Website
          </p>
          <div className="mt-10 flex justify-center gap-4">
              <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#923FFF_0%,#583FFF_50%,#7DBFFF_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black px-8 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                  Explore Notes
                </span>
              </button>
          </div>
        </div>
      </section>
    </main>
  );
}
