import { FormTodoCard } from '@/components/form-todo-card'
import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export function CreateTodoPage() {
  return (
    <div className="min-h-screen container max-w-4xl relative p-6 mx-auto flex flex-col items-center justify-center">
      <Link to="/list">
        <Button className="absolute top-12 left-0">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      </Link>
      <div className="w-full max-w-md">
        <FormTodoCard />
      </div>
    </div>
  )
}
