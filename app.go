package main

import (
	"context"
	"fmt"
	"math/rand"

	"myproject/database"
)

// App struct
type App struct {
	ctx context.Context
	db  database.Database
}

// NewApp creates a new App application struct
func NewApp(db database.Database) *App {
	return &App{db: db}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

// GetBackendMessage returns a message from the backend
func (a *App) GetBackendMessage() map[string]interface{} {
	return map[string]interface{}{
		"message": "Hello, World! from backend",
		"number":  1 + rand.Intn(1000), // random number between 1 and 1000
	}
}

// TODOS METHODS
func (a *App) GetAllTodos() ([]database.Todo, error) {
	todos, err := a.db.GetAllTodos()
	if err != nil {
		return nil, err
	}
	return todos, nil
}

func (a *App) CreateTodo(todo database.Todo) error {
	return a.db.CreateTodo(todo)
}

func (a *App) GetTodo(id int) (database.Todo, error) {
	return a.db.GetTodo(id)
}

func (a *App) UpdateTodo(id int, title string, completed bool) error {
	return a.db.UpdateTodo(database.Todo{
		ID:        id,
		Title:     title,
		Completed: completed,
	})
}

func (a *App) DeleteTodo(id int) error {
	return a.db.DeleteTodo(id)
}

func (a *App) DeleteAllTodos() error {
	return a.db.DeleteAllTodos()
}
