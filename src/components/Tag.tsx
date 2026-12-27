export default function Tag({ children }: { children: string }) {
  return <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300">{children}</span>
}
