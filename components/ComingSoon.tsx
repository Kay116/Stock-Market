export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h1>
      <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
        This section isn&apos;t built yet. Check back once it&apos;s wired up.
      </p>
    </div>
  );
}
