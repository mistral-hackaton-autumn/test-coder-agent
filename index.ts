interface Todo {
    id: number;
    task: string;
    completed: boolean;
}

let todos: Todo[] = [];
let nextId = 1;

function addTodo(task: string): void {
    todos.push({ id: nextId++, task, completed: false });
    console.log(`Added todo: ${task}`);
}

function listTodos(): void {
    if (todos.length === 0) {
        console.log("No todos found.");
        return;
    }
    console.log("Todo List:");
    todos.forEach(todo => {
        console.log(`${todo.id}: [${todo.completed ? 'x' : ' '}] ${todo.task}`);
    });
}

function removeTodo(id: number): void {
    const initialLength = todos.length;
    todos = todos.filter(todo => todo.id !== id);
    if (todos.length < initialLength) {
        console.log(`Removed todo with id: ${id}`);
    } else {
        console.log(`Todo with id ${id} not found.`);
    }
}

// Simple CLI interaction
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
    case 'add':
        addTodo(args.slice(1).join(' '));
        break;
    case 'list':
        listTodos();
        break;
    case 'remove':
        removeTodo(parseInt(args[1]));
        break;
    default:
        console.log('Usage: node index.js [add|list|remove] [task|id]');
}
