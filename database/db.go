package database

import (
	"database/sql"
	_ "github.com/mattn/go-sqlite3"
	"log"
)

type Database interface {
	GetDB() *sql.DB
	Migrate() error
	Close() error
	GetAllTodos() ([]Todo, error)
	CreateTodo(Todo) error
	GetTodo(int) (Todo, error)
	UpdateTodo(Todo) error
	DeleteTodo(int) error
	DeleteAllTodos() error
}

type Todo struct {
	ID        int    `json:"id" gorm:"primaryKey;autoIncrement"`
	Title     string `json:"title" gorm:"not null"`
	Completed bool   `json:"completed" gorm:"not null"`
}

type database struct {
	Db *sql.DB
}

func NewDatabase() (Database, error) {

	db, err := sql.Open("sqlite3", "file::memory:?cache=shared")
	if err != nil {
		log.Println("Failed to connect to database", err)
		return nil, err
	}

	database := &database{Db: db}

	if err := database.Migrate(); err != nil {
		return nil, err
	}

	log.Println("Connected to database")
	return database, nil
}

func (d *database) GetDB() *sql.DB {
	return d.Db
}

func (d *database) Migrate() error {
	_, err := d.Db.Exec(`
		CREATE TABLE IF NOT EXISTS todos (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			title TEXT NOT NULL,
			completed BOOLEAN NOT NULL
		)
	`)
	if err != nil {
		return err
	}
	return nil
}

func (d *database) Close() error {
	return d.Db.Close()
}

func (d *database) CreateTodo(todo Todo) error {
	_, err := d.Db.Exec("INSERT INTO todos (title, completed) VALUES (?, ?)", todo.Title, todo.Completed)
	if err != nil {
		return err
	}
	return nil
}

func (d *database) GetTodo(id int) (Todo, error) {
	row := d.Db.QueryRow("SELECT id, title, completed FROM todos WHERE id = ?", id)
	var todo Todo
	err := row.Scan(&todo.ID, &todo.Title, &todo.Completed)
	if err != nil {
		return Todo{}, err
	}
	return todo, nil
}

func (d *database) UpdateTodo(todo Todo) error {
	_, err := d.Db.Exec("UPDATE todos SET title = ?, completed = ? WHERE id = ?", todo.Title, todo.Completed, todo.ID)
	if err != nil {
		return err
	}
	return nil
}

func (d *database) DeleteTodo(id int) error {
	_, err := d.Db.Exec("DELETE FROM todos WHERE id = ?", id)
	if err != nil {
		return err
	}
	return nil
}

func (d *database) GetAllTodos() ([]Todo, error) {
	rows, err := d.Db.Query("SELECT id, title, completed FROM todos")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var todos []Todo
	for rows.Next() {
		var todo Todo
		err := rows.Scan(&todo.ID, &todo.Title, &todo.Completed)
		if err != nil {
			return nil, err
		}
		todos = append(todos, todo)
	}
	return todos, nil
}

func (d *database) DeleteAllTodos() error {
	_, err := d.Db.Exec("DELETE FROM todos")
	if err != nil {
		return err
	}
	return nil
}
