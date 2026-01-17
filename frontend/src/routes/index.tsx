import { createFileRoute } from '@tanstack/react-router'
import { TodosPage } from '@/pages/list-todos'

export const Route = createFileRoute('/')({
  component: TodosPage,
})
