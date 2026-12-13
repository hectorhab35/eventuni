import { useEffect, useState } from 'react';
export default function RegistrationForm({ event, participants, onSave, onCancel }) {
  const [participantId, setParticipantId] = useState('');
  const [error, setError] = useState('');
  useEffect(() => setParticipantId(participants[0]?.id ? String(participants[0].id) : ''), [participants]);
  const submit = e => { e.preventDefault(); if (!participantId) { setError('Registra primero un participante.'); return; } onSave({ eventId: event.id, participantId: Number(participantId), registeredAt: new Date().toISOString().slice(0,10) }); };
  return <form onSubmit={submit} className="form-panel">
    <p>Inscripción para: <strong>{event.title}</strong></p>
    {participants.length === 0 ? <div className="alert alert-warning">No hay participantes registrados. Registra uno en la sección Participantes.</div> : <><label className="form-label">Selecciona al participante</label><select className="form-select" value={participantId} onChange={e => setParticipantId(e.target.value)}>{participants.map(p => <option key={p.id} value={p.id}>{p.name} — {p.email}</option>)}</select></>}
    {error && <p className="text-danger small mt-2">{error}</p>}
    <div className="d-flex justify-content-end gap-2 mt-4"><button type="button" className="btn btn-light" onClick={onCancel}>Cancelar</button><button className="btn btn-primary" disabled={!participants.length}>Confirmar inscripción</button></div>
  </form>;
}
