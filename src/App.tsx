import { useState } from 'react'
import './App.css'


// تعریف نوع Todo با TypeScript
interface Todo {
  id: number
  text: string
  completed: boolean
}

// Props برای کامپوننت TodoItem
interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, newText: string) => void
}

// کامپوننت فرزند برای نمایش هر آیتم Todo
function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (editText.trim() && isEditing) {
      onEdit(todo.id, editText)
    }
    setIsEditing(!isEditing)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit()
    }
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEdit}
            onKeyPress={handleKeyPress}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span 
            className="todo-text"
            onDoubleClick={() => setIsEditing(true)}
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-actions">
        <button 
          className="edit-btn"
          onClick={handleEdit}
        >
          {isEditing ? '💾' : '✏️'}
        </button>
        <button 
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

// Custom Hook برای مدیریت localStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.log('Error reading from localStorage:', error)
      return initialValue
    }
  })

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.log('Error writing to localStorage:', error)
    }
  }

  return [storedValue, setValue] as const
}

// کامپوننت اصلی App
function App() {
  // استفاده از custom hook برای localStorage
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', [])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  // اضافه کردن Todo جدید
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

  // Toggle کردن وضعیت انجام Todo
  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // حذف Todo
  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // ویرایش متن Todo
  const editTodo = (id: number, newText: string) => {
    if (newText.trim()) {
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      ))
    }
  }

  // پاک کردن تمام Todoهای انجام شده
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  // علامت زدن همه به عنوان انجام شده/نشده
  const toggleAll = () => {
    const allCompleted = todos.every(todo => todo.completed)
    setTodos(todos.map(todo => ({ ...todo, completed: !allCompleted })))
  }

  // فیلتر کردن Todoها بر اساس وضعیت
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  // محاسبه آمار
  const completedTodos = todos.filter(todo => todo.completed).length
  const activeTodos = todos.filter(todo => !todo.completed).length
  const totalTodos = todos.length

  // مدیریت کلید Enter در input
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>✅ لیست کارهای من</h1>
        <p>مدیریت کارهای روزانه با React و TypeScript</p>
      </header>

      {/* بخش اضافه کردن Todo جدید */}
      <div className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="یک کار جدید بنویسید..."
          className="todo-input"
        />
        <button 
          onClick={addTodo}
          disabled={!inputValue.trim()}
          className="add-btn"
        >
          ➕ اضافه کردن
        </button>
      </div>

      {/* کنترل‌های اصلی */}
      {todos.length > 0 && (
        <div className="controls">
          <div className="filters">
            <button 
              onClick={() => setFilter('all')}
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            >
              همه ({totalTodos})
            </button>
            <button 
              onClick={() => setFilter('active')}
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            >
              فعال ({activeTodos})
            </button>
            <button 
              onClick={() => setFilter('completed')}
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            >
              انجام شده ({completedTodos})
            </button>
          </div>

          <div className="bulk-actions">
            <button 
              onClick={toggleAll}
              className="toggle-all-btn"
              disabled={todos.length === 0}
            >
              {todos.every(todo => todo.completed) ? '❌ علامت همه' : '✅ انجام همه'}
            </button>
            <button 
              onClick={clearCompleted}
              className="clear-completed-btn"
              disabled={completedTodos === 0}
            >
              🗑️ پاک کردن انجام شده‌ها
            </button>
          </div>
        </div>
      )}

      {/* نمایش لیست Todos */}
      <div className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))
        ) : (
          <div className="empty-state">
            {todos.length === 0 ? (
              <>
                <div className="empty-icon">📝</div>
                <h3>هیچ کاری ثبت نشده است</h3>
                <p>کارهای خود را در بالا اضافه کنید</p>
              </>
            ) : (
              <>
                <div className="empty-icon">🔍</div>
                <h3>هیچ کاری یافت نشد</h3>
                <p>فیلترهای خود را تغییر دهید</p>
              </>
            )}
          </div>
        )}
      </div>

      {/* نمایش آمار و اطلاعات */}
      {todos.length > 0 && (
        <div className="stats">
          <h3>📊 آمار پیشرفت</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">کل کارها:</span>
              <span className="stat-value">{totalTodos}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">انجام شده:</span>
              <span className="stat-value completed">{completedTodos}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">مانده:</span>
              <span className="stat-value active">{activeTodos}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">پیشرفت:</span>
              <span className="stat-value progress">
                {totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0}%
              </span>
            </div>
          </div>
          
          {/* نوار پیشرفت */}
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* فوتر */}
      <footer className="app-footer">
        <p>
          ساخته شده با ❤️ توسط React + TypeScript + Vite
        </p>
        <div className="shortcuts">
          <span>💡 راهنما: دابل کلیک برای ویرایش • Enter برای ذخیره • Esc برای لغو</span>
        </div>
      </footer>
    </div>
  )
}

export default App