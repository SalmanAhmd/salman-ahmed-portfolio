import Hero from '../components/Hero'
import CaseStudy from '../components/CaseStudy'
import Experience from '../components/Experience'
import Work from '../components/Work'
import Philosophy from '../components/Philosophy'
import GitHubActivity from '../components/GitHubActivity'
import Stack from '../components/Stack'
import Notes from '../components/Notes'
import Contact from '../components/Contact'
import { PROFILE } from '../data/content'
import { useDocumentTitle } from '../hooks'

export default function Home() {
  useDocumentTitle(`${PROFILE.name} — ${PROFILE.role}`)

  return (
    <>
      <Hero />
      <CaseStudy />
      <Experience />
      <Work />
      <Philosophy />
      <GitHubActivity />
      <Stack />
      <Notes />
      <Contact />
    </>
  )
}
