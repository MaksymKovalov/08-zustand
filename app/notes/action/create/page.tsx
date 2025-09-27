import type { Metadata } from 'next';
import NoteForm from '@/components/NoteForm/NoteForm';
import css from './page.module.css';

const pageUrl = 'https://notehub-app.vercel.app/notes/action/create';

export const metadata: Metadata = {
  title: 'NoteHub | Create note',
  description: 'Create a new note in NoteHub to keep your ideas organised.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'NoteHub | Create note',
    description: 'Create a fresh NoteHub note and capture your ideas instantly.',
    url: pageUrl,
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: 'NoteHub application preview',
      },
    ],
  },
};

const CreateNotePage = () => {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
};

export default CreateNotePage;
