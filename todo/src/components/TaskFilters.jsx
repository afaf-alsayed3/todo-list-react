const options = [
  { value: 'all', label: 'الكل' },
  { value: 'active', label: 'المتبقية' },
  { value: 'done', label: 'المنجزة' },
];

// لا يملك State: يستقبلها من الأب (Lifting State Up)
export default function TaskFilters({ filter, onFilter, search, onSearch }) {
  return (
    <div className="row filters">
      {options.map((o) => (
        <button
          key={o.value}
          className={filter === o.value ? 'active' : ''}
          onClick={() => onFilter(o.value)}
        >
          {o.label}
        </button>
      ))}
      <input value={search} onChange={(e) => onSearch(e.target.value)} placeholder="بحث" />
    </div>
  );
}
