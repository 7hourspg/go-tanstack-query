import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Circle, Pencil, Plus, Rocket, Trash } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Outlet } from '@tanstack/react-router'
import { DeleteTodo, GetAllTodos } from 'wailsjs/go/main/App'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { FormDialog } from '@/components/form-dialog'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export function TodosPage() {
  const { data: todos } = useQuery({
    queryKey: ['todos'],
    queryFn: GetAllTodos,
  })


  const queryClient = useQueryClient()


  const { mutateAsync: deleteTodo } = useMutation({
    mutationFn: (id: number) =>
      DeleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      toast.success('Todo deleted successfully')
    },
  })

  async function handleDeleteTodo(id: number) {
    await deleteTodo(id)
  }

  console.log(todos)

  return (
    <>
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold flex items-center gap-2">
              <Rocket className="size-6" /> Todos
            </h1>
            <FormDialog trigger={<Button>
              <Plus className="w-4 h-4" />
              Create Todo
            </Button>} mode="create" />
          </div>

          <div className="space-y-4">
            {todos && todos.length === 0 || todos === null ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    No todos yet. Create one to get started!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-center w-[50px]">
                          #
                        </TableHead>
                        <TableHead className="w-[300px]">Title</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-center w-[100px]">
                          Actions
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {todos && todos.map((todo, index) => (
                        <TableRow key={todo.id}>
                          <TableCell className="text-center flex pt-4 gap-2">
                            <Checkbox
                              checked={todo.completed}
                              disabled={true}
                            />
                            {index + 1}.
                          </TableCell>
                          <TableCell
                            className={cn(
                              'font-medium',
                              todo.completed && 'text-green-500 line-through',
                            )}
                          >
                            {todo.title}
                          </TableCell>
                          <TableCell
                            className={cn(
                              'font-medium',
                              todo.completed
                                ? 'text-green-500'
                                : 'text-yellow-500',
                            )}
                          >
                            {todo.completed ? (
                              <span className="flex items-center gap-2">
                                <CheckCircle className="size-4" /> Completed
                              </span>
                            ) : (
                              <span className="flex items-center gap-2">
                                <Circle className="size-4" /> Pending
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2 justify-end">
                              {/* <Link
                                to="/list/$id/modal"
                                params={{
                                  id: todo.id,
                                }}
                                mask={{
                                  to: '/list',
                                  unmaskOnReload: true,
                                }}
                                key={todo.id}
                              > */}
                                <FormDialog trigger={<Button size="sm" variant="outline">
                                    <Pencil className="w-4 h-4" />
                                    Edit
                                  </Button>} mode="edit" todo={todo} />
                              {/* </Link> */}

                              <Button size="sm" variant="destructive" onClick={() => handleDeleteTodo(todo.id)}>
                                <Trash className="w-4 h-4" />
                                Delete
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      <Outlet />
    </>
  )
}
