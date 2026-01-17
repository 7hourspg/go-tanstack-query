# Go Todo Desktop App

A simple desktop todo application built with Wails and react.

## Tech Stack

**Backend**
- Go with Wails framework
- SQLite in-memory database
- Go-exposed bindings for frontend communication

**Frontend**
- TanStack Router for routing
- **TanStack Query (React Query)** - Caches Go backend bindings for efficient data management


## Just wanted to try with tanstack query for better state management and caching.

So i'm trying to make this application uses **TanStack Query** to cache responses from Go backend bindings.

## Usage Example

Here's how to import and use Go backend bindings with React Query:

### Importing Bindings

```typescript
// Import Go backend methods
import { GetAllTodos, CreateTodo, UpdateTodo, DeleteTodo } from 'wailsjs/go/main/App'

// Import Go types/models
import { database } from 'wailsjs/go/models'
```

### Using with React Query

**Fetching data (Query):**
```typescript
import { useQuery } from '@tanstack/react-query'

function TodosList() {
  const { data: todos, isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: GetAllTodos, // Go binding function
  })

  if (isLoading) return <div>Loading...</div>
  
  return (
    <ul>
      {todos?.map(todo => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  )
}
```

**Creating/Updating data (Mutation):**
```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'

function CreateTodoForm() {
  const queryClient = useQueryClient()
  
  const { mutateAsync: createTodo } = useMutation({
    mutationFn: (data: database.Todo) => CreateTodo(data),
    onSuccess: () => {
      // Invalidate cache to refetch todos
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  const handleSubmit = async (title: string) => {
    await createTodo({
      id: 0,
      title,
      completed: false,
    })
  }

  return <form onSubmit={handleSubmit}>...</form>
}
```

React Query automatically caches the responses from Go bindings, reducing unnecessary backend calls and providing efficient data synchronization.

### Screenshots

![Todo List View](ss/ss1.png)

![Create Todo Dialog](ss/ss2.png)

