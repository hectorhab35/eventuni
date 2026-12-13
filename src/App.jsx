import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import EventsPage from './pages/EventsPage';
import ParticipantsPage from './pages/ParticipantsPage';
export default function App() { return <BrowserRouter><Routes><Route element={<Layout/>}><Route path="/" element={<EventsPage/>}/><Route path="/participantes" element={<ParticipantsPage/>}/></Route></Routes></BrowserRouter>; }
