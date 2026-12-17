import { createFileRoute } from '@tanstack/react-router'

// Placeholder until the resources pages are built (Task 10).
export const Route = createFileRoute('/$lang/resources/troubleshooting')({
  component: () => (
    <section className="mx-auto max-w-measure px-16 py-48">
      <h1 id="page-title" tabIndex={-1} className="font-serif text-sectionHeading">troubleshooting</h1>
    </section>
  ),
})
