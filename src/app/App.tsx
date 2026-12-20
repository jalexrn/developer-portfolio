import { MainLayout } from '../layouts/MainLayout'

export const App = () => {
  return (
    <MainLayout>
      Navbar is only visible on mobile, links that are rendered in the header on desktop are hidden
      on mobile in header and rendered in navbar instead.
    </MainLayout>
  )
}
