import { useEffect, useState } from 'react';
const empty = { title: '', category: 'Conferencia', date: '', time: '', location: '', description: '', capacity: 50, status: 'Activo' };
export default function EventForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || empty);
  const [error, setError] = useState('');
  useEffect(() => setForm(initial || empty), [initial]);
  const change = e => setForm({...form, [e.target.name]: e.target.name === 'capacity' ? Number(e.target.value) : e.target.value});
  const submit = e => { e.preventDefault(); if (!form.title.trim() || !form.date || !form.location.trim() || form.capacity < 1) { setError('Completa el título, fecha, lugar y una capacidad mayor que cero.'); return; } setError(''); onSave(form); };
  return <form onSubmit={submit} className="form-panel">
    {error && <div className="alert alert-danger py-2">{error}</div>}
    <div className="row g-3">
      <div className="col-12"><label className="form-label">Nombre del evento *</label><input className="form-control" name="title" value={form.title} onChange={change} required /></div>
      <div className="col-md-6"><label className="form-label">Tipo de evento</label><select className="form-select" name="category" value={form.category} onChange={change}><option>Conferencia</option><option>Taller</option><option>Seminario</option></select></div>
      <div className="col-md-6"><label className="form-label">Estado</label><select className="form-select" name="status" value={form.status} onChange={change}><option>Activo</option><option>Finalizado</option><option>Cancelado</option></select></div>
      <div className="col-md-6"><label className="form-label">Fecha *</label><input type="date" className="form-control" name="date" value={form.date} onChange={change} required /></div>
      <div className="col-md-6"><label className="form-label">Hora</label><input type="time" className="form-control" name="time" value={form.time} onChange={change} /></div>
      <div className="col-md-8"><label className="form-label">Lugar *</label><input className="form-control" name="location" value={form.location} onChange={change} required /></div>
      <div className="col-md-4"><label className="form-label">Capacidad</label><input type="number" min="1" className="form-control" name="capacity" value={form.capacity} onChange={change} /></div>
      <div className="col-12"><label className="form-label">Descripción</label><textarea className="form-control" rows="3" name="description" value={form.description} onChange={change} /></div>
    </div>
    <div className="d-flex justify-content-end gap-2 mt-4"><button type="button" className="btn btn-light" onClick={onCancel}>Cancelar</button><button className="btn btn-primary" type="submit">Guardar evento</button></div>
  </form>;
}
