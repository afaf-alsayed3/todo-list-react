import { useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import Stats from './components/Stats.jsx';

export default function App() {
  // State: فقط البيانات الأساسية
  const [todos, setTodos] = useState([
    { id: 1, title: 'مراجعة useState', priority: 'high', done: false },
    { id: 2, title: 'حل تمارين الأحداث', priority: 'normal', done: true },
  ]);
  const [filter, setFilter] = useState('all');      // String
  const [search, setSearch] = useState('');         // Controlled input
  const [editingId, setEditingId] = useState(null); // null = لا يوجد تعديل
  const [backup, setBackup] = useState(null);       // للتراجع عن الحذف
  const [dark, setDark] = useState(false);          // Boolean

  // Derived values: تُحسب أثناء العرض ولا تُخزَّن
  const doneCount = todos.filter((t) => t.done).length;
  const visibleTodos = todos.filter((t) => {
    const matchesFilter =
      filter === 'all' || (filter === 'done' ? t.done : !t.done);
    return matchesFilter && t.title.toLowerCase().includes(search.trim().toLowerCase());
  });

  // كل تغيير ينتج Array جديدة (spread / map / filter)
  const addTodo = (title, priority) => {
    setTodos((prev) => [...prev, { id: Date.now(), title, priority, done: false }]);
    setBackup(null);
  };

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    setBackup(null);
  };

  const saveTodo = (id, title) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
    setEditingId(null);
    setBackup(null);
  };

  const deleteTodo = (id) => {
    setBackup(todos);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearDone = () => {
    setBackup(todos);
    setTodos((prev) => prev.filter((t) => !t.done));
  };

  const undo = () => {
    setTodos(backup);
    setBackup(null);
  };

  return (
    <main className={dark ? 'app dark' : 'app'}>
      <div className="sheet">
        <header>
          <h1>مهامي</h1>
          <button onClick={() => setDark((prev) => !prev)}>
            {dark ? 'وضع نهاري' : 'وضع ليلي'}
          </button>
        </header>

        <Stats total={todos.length} done={doneCount} />
        <TaskForm onAdd={addTodo} />
        <TaskFilters
          filter={filter}
          onFilter={setFilter}
          search={search}
          onSearch={setSearch}
        />
        <TaskList
          todos={visibleTodos}
          editingId={editingId}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={setEditingId}
          onSave={saveTodo}
        />

        <footer>
          {doneCount > 0 && <button onClick={clearDone}>حذف المنجزة</button>}
          {backup && <button onClick={undo}>تراجع عن الحذف</button>}
        </footer>
      </div>
    </main>
  );
}
