import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'
import { CreateTodo, UpdateTodo } from 'wailsjs/go/main/App'

import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { database } from 'wailsjs/go/models'

const formSchema = z.object({
  title: z
    .string()
    .min(2, 'Title must be at least 2 characters.')
    .max(32, 'Title must be at most 32 characters.'),
  completed: z.boolean(),
})

interface FormTodoCardProps {
  mode: 'create' | 'edit'
  todo?: database.Todo
}

export function FormTodoCard({ mode, todo }: FormTodoCardProps) {
  const queryClient = useQueryClient()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: mode === 'create' ? {
      title: '',
      completed: false,
    } : {
      title: todo?.title || '',
      completed: todo?.completed || false,
    },
  })

  const { mutateAsync: createTodo } = useMutation({
    mutationFn: (data: database.Todo) =>
      CreateTodo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      toast.success('Todo created successfully')
      form.reset()
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })

  const { mutateAsync: updateTodo } = useMutation({
    mutationFn: (data: database.Todo) =>
      UpdateTodo(data.id, data.title, data.completed),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      toast.success('Todo updated successfully')
      form.reset()
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    if (mode === 'create') {
      await createTodo({
        id: 0,
        title: data.title,
        completed: data.completed,
      })
    } else {
      await updateTodo({
        id: todo?.id || 0,
        title: data.title,
        completed: data.completed,
      })
    }
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Create Todo</CardTitle>
        <CardDescription>
          Create a new todo to help you manage your tasks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="create-todo-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Title</FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Buy groceries"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="completed"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Completed</FieldLabel>
                  <Switch
                    checked={field.value}
                    defaultChecked={field.value}
                    className="data-[state=checked]:bg-green-500 max-w-8"
                    onCheckedChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="create-todo-form">
            Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
