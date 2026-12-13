import api from './client';
export const getParticipants = () => api.get('/participants').then(r => r.data);
export const createParticipant = data => api.post('/participants', data).then(r => r.data);
export const getRegistrations = () => api.get('/registrations').then(r => r.data);
export const createRegistration = data => api.post('/registrations', data).then(r => r.data);
