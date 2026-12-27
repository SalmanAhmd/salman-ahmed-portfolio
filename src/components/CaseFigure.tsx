import AdapterFigure from './AdapterFigure'
import BuildTimes from './BuildTimes'
import { ADAPTER_FIGURE, BUILD_TIMES } from '../data/content'

/** The figure for a case study page, shown on the home page and on the page itself. */
export default function CaseFigure({ slug }: { slug: string }) {
  if (slug === BUILD_TIMES.caseSlug) return <BuildTimes />
  if (slug === ADAPTER_FIGURE.caseSlug) return <AdapterFigure />
  return null
}
