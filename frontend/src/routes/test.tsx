import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/test')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <Link to="/test/modal">Test Modal</Link>
      <Outlet />
    </div>
  )
}
