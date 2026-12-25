import { About, Hero, Services } from '@/feature'
import { MainLayout } from '@/layouts'

export const App = () => {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Services />
    </MainLayout>
  )
}
