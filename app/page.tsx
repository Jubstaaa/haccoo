import * as React from "react";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-zinc-50 via-white to-zinc-100 dark:from-black dark:via-zinc-950 dark:to-black">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center sm:px-8">
        <div className="mb-8 animate-pulse">
          <div className="mx-auto h-24 w-24 rounded-full bg-linear-to-br from-blue-500 to-purple-600 shadow-lg sm:h-32 sm:w-32" />
        </div>

        <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl md:text-6xl">
          Coming Soon
        </h1>

        <p className="mb-2 text-xl font-medium text-zinc-700 dark:text-zinc-300 sm:text-2xl">
          We&apos;re Building Something Great
        </p>

        <p className="mb-12 max-w-lg text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          Our team is working hard to bring you an amazing tech experience. Stay
          tuned for updates!
        </p>

        <div className="mt-16 flex items-center justify-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
          <span>Coming to you soon</span>
        </div>
      </main>
    </div>
  );
}
