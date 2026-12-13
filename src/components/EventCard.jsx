export default function EventCard({ event, enrolledCount = 0, onEdit, onDelete, onEnroll }) {
  const date = new Date(`${event.date}T00:00:00`).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
  return <article className="event-card h-100">
    <div className="event-card-top"><span className="category-pill">{event.category}</span><span className="status-dot">{event.status || 'Activo'}</span></div>
    <h3>{event.title}</h3>
    <p className="event-description">{event.description}</p>
    <div className="event-meta"><span>▦ {date} · {event.time}</span><span>⌖ {event.location}</span><span>♙ {enrolledCount}/{event.capacity} inscritos</span></div>
    <div className="event-actions mt-3">
      <button className="btn btn-primary btn-sm" onClick={() => onEnroll(event)}>Inscribir</button>
      <button className="btn btn-outline-secondary btn-sm" onClick={() => onEdit(event)}>Editar</button>
      <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(event.id)}>Eliminar</button>
    </div>
  </article>;
}
