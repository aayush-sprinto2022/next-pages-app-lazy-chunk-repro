import { lazy, Suspense, useState } from 'react'

// Control: a lazy import owned by a regular page entry.
const PageLazy = lazy(() => import('../components/PageLazy'))

export default function Other() {
  const [show, setShow] = useState(false)
  return (
    <main>
      <h1>Other</h1>
      <button id="load-page-lazy" onClick={() => setShow(true)}>
        Load lazy component from this page
      </button>
      {show && (
        <Suspense fallback={<p>Loading…</p>}>
          <PageLazy />
        </Suspense>
      )}
    </main>
  )
}
