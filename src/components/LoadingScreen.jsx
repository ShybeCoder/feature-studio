export default function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-[2rem] border border-ink-900/10 bg-paper-50/90 p-8 text-center shadow-xl shadow-ink-900/10 backdrop-blur dark:border-white/10 dark:bg-ink-900/80 dark:shadow-black/20">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-coral-500 text-3xl font-black text-paper-50">
          F
        </div>
        <p className="mt-5 font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
          Feature Studio
        </p>
        <p className="mt-3 text-base text-ink-800/80 dark:text-paper-50/70">
          Waking up your private workspace.
        </p>
      </div>
    </div>
  )
}
