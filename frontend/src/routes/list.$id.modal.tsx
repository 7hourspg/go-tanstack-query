// THIS IS NOT USED
import { createFileRoute } from '@tanstack/react-router'
import { FormTodoCard } from '@/components/form-todo-card'
import Modal from '@/components/modal'
import { useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/list/$id/modal')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  const { id } = Route.useParams()
  console.log(id)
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
      <FormTodoCard mode="edit" todo={todo} />
    </Modal>
  )
}
