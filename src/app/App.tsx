import { About, Hero } from '@/feature'
import { MainLayout } from '@/layouts'

export const App = () => {
  return (
    <MainLayout>
      <Hero />
      <About />
    </MainLayout>
  )
}
