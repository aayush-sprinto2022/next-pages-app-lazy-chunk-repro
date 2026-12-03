import { total } from './heavy'

export default function AppLazy() {
  return <p id="app-lazy">Lazy component from _app rendered ({total})</p>
}
