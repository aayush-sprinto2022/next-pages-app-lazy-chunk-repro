import { total } from './heavy'

export default function PageLazy() {
  return <p id="page-lazy">Lazy component from a page rendered ({total})</p>
}
