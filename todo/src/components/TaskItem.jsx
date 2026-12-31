import { useState } from 'react';

export default function TaskItem({ todo, isEditing, onToggle, onDelete, onEdit, onSave }) {
  const [draft, setDraft] = useState(todo.title); // مسودة محلية

  const startEdit = (e) => {
    e.stopPropagation(); // حتى لا يصل الضغط إلى li
    setDraft(todo.title);
    onEdit(todo.id);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (draft.trim()) onSave(todo.id, draft.trim());
  };

  if (isEditing) {
    return (
      <li>
        <form className="row" onSubmit={handleSave}>
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && onEdit(null)}
          />
          <button type="submit" className="primary">حفظ</button>
          <button type="button" onClick={() => onEdit(null)}>إلغاء</button>
        </form>
      </li>
    );
  }

  return (
    <li className={todo.done ? 'done' : ''} onClick={() => onToggle(todo.id)}>
      <input
        type="checkbox"
        checked={todo.done}
        onClick={(e) => e.stopPropagation()}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.title}</span>
      {todo.priority === 'high' && <mark>مهمة جداً</mark>}
      <button onClick={startEdit}>تعديل</button>
      <button onClick={(e) => { e.stopPropagation(); onDelete(todo.id); }}>حذف</button>
    </li>
  );
}
