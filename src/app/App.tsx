import { About, Contact, Hero, Projects, Services, Skills } from '@/feature'
import { MainLayout } from '@/layouts'

export const App = () => {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Contact />
    </MainLayout>
  )
}
