import { createFileRoute } from '@tanstack/react-router'
import { CreateTodoPage } from '@/pages/create'

export const Route = createFileRoute('/create')({
  component: CreateTodoPage,
})
