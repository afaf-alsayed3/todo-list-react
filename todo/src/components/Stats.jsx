export default function Stats({ total, done }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <section>
      <p>أنجزت {done} من {total} ({percent}%)</p>
      <progress value={percent} max="100" />
    </section>
  );
}
