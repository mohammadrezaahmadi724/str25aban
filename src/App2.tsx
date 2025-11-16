import { useState } from 'react'
import './App2.css'


interface Todo {
  id: number
  text: string
  completed: boolean
}

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span 
        onClick={() => onToggle(todo.id)}
        className="todo-text"
      >
        {todo.text}
      </span>
      <button 
        onClick={() => onDelete(todo.id)}
        className="delete-btn"
      >
        حذف
      </button>
    </div>
  )
}

function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      return initialValue
    }
  })

  const setValue = (value: T) => {
    setStoredValue(value)
    window.localStorage.setItem(key, JSON.stringify(value))
  }

  return [storedValue, setValue] as const
}

function App2() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', [])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue,
        completed: false
      }
      setTodos([...todos, newTodo])
      setInputValue('')
    }
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const completedTodos = todos.filter(todo => todo.completed).length
  const totalTodos = todos.length

  return (
    <div className="app2">
      <h1>✅ لیست کارهای من</h1>
      
      <div className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="یک کار جدید بنویسید..."
        />
        <button onClick={addTodo}>اضافه کردن</button>
      </div>

      {todos.length > 0 && (
        <div className="filters">
          <button onClick={() => setFilter('all')}>همه ({totalTodos})</button>
          <button onClick={() => setFilter('active')}>فعال ({todos.filter(t => !t.completed).length})</button>
          <button onClick={() => setFilter('completed')}>انجام شده ({completedTodos})</button>
        </div>
      )}

      <div className="todo-list">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>

      {todos.length > 0 && (
        <div className="stats">
          <h3>آمار</h3>
          <p>کل: {totalTodos} | انجام شده: {completedTodos} | پیشرفت: {totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0}%</p>
        </div>
      )}
    </div>
  )
}

export default App2