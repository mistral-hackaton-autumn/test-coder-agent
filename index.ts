interface Todo { id: number; text: string; done: boolean }

const todos: Todo[] = []
let nextId = 1

function addTodo(text: string): Todo {
  const todo: Todo = { id: nextId++, text, done: false }
  todos.push(todo)
  return todo
}

function removeTodo(id: number): boolean {
  const idx = todos.findIndex(t => t.id === id)
  if (idx === -1) return false
  todos.splice(idx, 1)
  return true
}

function listTodos(): Todo[] {
  return [...todos]
}

// Demo
addTodo('Buy groceries')
addTodo('Walk the dog')
addTodo('Write code')
console.log('All todos:', listTodos())
removeTodo(2)
console.log('After removing #2:', listTodos())
