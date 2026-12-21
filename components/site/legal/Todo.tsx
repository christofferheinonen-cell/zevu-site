/**
 * Visible marker for information the owner still has to supply. Search the
 * repo for "<Todo>" and remove each marker before publishing.
 */
export function Todo({ children }: { children: React.ReactNode }) {
  return <mark className="zv-todo">TODO: {children}</mark>
}
