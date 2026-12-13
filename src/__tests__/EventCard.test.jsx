import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventCard from '../components/EventCard';
const event = {id:1,title:'Congreso de Innovación',category:'Conferencia',date:'2027-01-20',time:'09:00',location:'Auditorio',description:'Evento de prueba',capacity:100,status:'Activo'};
test('muestra la información principal del evento', () => { render(<EventCard event={event} enrolledCount={4} onEdit={()=>{}} onDelete={()=>{}} onEnroll={()=>{}}/>); expect(screen.getByText('Congreso de Innovación')).toBeInTheDocument(); expect(screen.getByText('4/100 inscritos')).toBeInTheDocument(); });
test('ejecuta la acción de inscripción', async () => { const user=userEvent.setup(); const onEnroll=jest.fn(); render(<EventCard event={event} onEdit={()=>{}} onDelete={()=>{}} onEnroll={onEnroll}/>); await user.click(screen.getByRole('button',{name:'Inscribir'})); expect(onEnroll).toHaveBeenCalledWith(event); });
