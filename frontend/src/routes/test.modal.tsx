import { createFileRoute } from '@tanstack/react-router'
import Modal from '@/components/modal'
import { useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/test/modal')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  return (
    <Modal
      onOpenChange={(open) => {
        if (!open) {
          navigate({
            to: '/test',
          })
        }
      }}
    >
      <div>Hello "/test/modal"!</div>
    </Modal>
  )
}
