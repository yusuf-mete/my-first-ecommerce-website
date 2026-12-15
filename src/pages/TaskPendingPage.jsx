import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TaskPendingPage({ title, task }) {
  return <section className="mx-auto flex min-h-[440px] max-w-content flex-col items-start justify-center gap-5 px-6 py-20">
    <p className="text-sm font-bold uppercase tracking-widest text-primary">{task || 'Planned page'}</p>
    <h1 className="text-4xl font-bold leading-tight">{title}</h1>
    <p className="max-w-lg leading-7 text-muted">This page will be implemented in the corresponding Kanban task. The shared navigation and footer are already connected.</p>
    <Link to="/" className="flex items-center gap-2 rounded bg-primary px-5 py-3 text-sm font-bold text-white"><ArrowLeft size={18} />Back to home</Link>
  </section>;
}
