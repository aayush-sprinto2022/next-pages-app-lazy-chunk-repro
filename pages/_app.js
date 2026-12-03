import { lazy, Suspense, useState } from 'react'

// A lazy import owned by the Pages Router `_app` entry.
const AppLazy = lazy(() => import('../components/AppLazy'))

export default function App({ Component, pageProps }) {
  const [show, setShow] = useState(false)
  return (
    <>
      <button id="load-app-lazy" onClick={() => setShow(true)}>
        Load lazy component from _app
      </button>
      {show && (
        <Suspense fallback={<p>Loading…</p>}>
          <AppLazy />
        </Suspense>
      )}
      <Component {...pageProps} />
    </>
  )
}
