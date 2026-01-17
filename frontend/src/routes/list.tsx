// THIS IS NOT USED
import { createFileRoute } from '@tanstack/react-router'
import { TodosPage } from '@/pages/list-todos'

export const Route = createFileRoute('/list')({
  component: TodosPage,
  ssr: false,
})
