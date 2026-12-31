import TaskItem from './TaskItem.jsx';

export default function TaskList({ todos, editingId, onEdit, ...actions }) {
  if (todos.length === 0) {
    return <p className="empty">لا توجد مهام هنا. أضف مهمة أو غيّر الفلتر.</p>;
  }
  return (
    <ul>
      {todos.map((todo) => (
        <TaskItem
          key={todo.id}
          todo={todo}
          isEditing={editingId === todo.id}
          onEdit={onEdit}
          {...actions}
        />
      ))}
    </ul>
  );
}
