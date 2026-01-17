// THIS IS NOT USED
import { createFileRoute } from '@tanstack/react-router'
import Modal from '@/components/modal'
import { useNavigate } from '@tanstack/react-router'
import { FormTodoCard } from '@/components/form-todo-card'

export const Route = createFileRoute('/list/modal')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  return (
    <Modal
      onOpenChange={(open) => {
        if (!open) {
          navigate({
            to: '/list',
          })
        }
      }}
    >
      {/* @ts-ignore */}
      <FormTodoCard />
    </Modal>
  )
}
