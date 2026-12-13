import api from './client';
export const getEvents = () => api.get('/events').then(r => r.data);
export const createEvent = data => api.post('/events', data).then(r => r.data);
export const updateEvent = (id, data) => api.patch(`/events/${id}`, data).then(r => r.data);
export const deleteEvent = id => api.delete(`/events/${id}`);
