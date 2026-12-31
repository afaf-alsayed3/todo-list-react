import { useState } from 'react';

const emptyForm = { title: '', priority: 'normal' };

export default function TaskForm({ onAdd }) {
  // Object State: حقلان مترابطان (Local State)
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError('اكتب عنوان المهمة أولاً');
      return;
    }
    onAdd(title, form.priority);
    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <input name="title" value={form.title} onChange={handleChange} placeholder="مهمة جديدة" />
        <select name="priority" value={form.priority} onChange={handleChange} aria-label="الأولوية">
          <option value="normal">عادية</option>
          <option value="high">مهمة جداً</option>
        </select>
        <button type="submit" className="primary">إضافة</button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
