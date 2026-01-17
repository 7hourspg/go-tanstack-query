import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { FormTodoCard } from './form-todo-card'
import { database } from 'wailsjs/go/models'

interface FormDialogProps {
  trigger: React.ReactNode
  mode: 'create' | 'edit'
  todo?: database.Todo
}

export function FormDialog({ trigger, mode, todo }: FormDialogProps) {
  return (
    <Dialog>
      <DialogTrigger>
        {trigger}
      </DialogTrigger>
      <DialogContent className="p-0 bg-transparent border-none shadow-none">
        <FormTodoCard mode={mode} todo={todo} />
      </DialogContent>
    </Dialog>
  )
}
