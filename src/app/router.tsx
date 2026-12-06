import { createBrowserRouter } from 'react-router'
import { Layout } from '@/app/Layout'
import { Checkout } from '@/pages/Checkout'
import { Contact } from '@/pages/Contact'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { Privacy } from '@/pages/Privacy'
import { Services } from '@/pages/Services'

const designSystemRoute = import.meta.env.DEV
  ? [
      {
        path: 'design-system',
        lazy: async () => {
          const { DesignSystemPage } = await import('@/pages/DesignSystem')
          return { Component: DesignSystemPage }
        },
      },
    ]
  : []

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'contact', element: <Contact /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'politique-de-confidentialite', element: <Privacy policyId="privacy" /> },
      { path: 'conditions-generales-de-vente', element: <Privacy policyId="terms" /> },
      { path: 'mentions-legales', element: <Privacy policyId="legal" /> },
      ...designSystemRoute,
      { path: '*', element: <NotFound /> },
    ],
  },
])
