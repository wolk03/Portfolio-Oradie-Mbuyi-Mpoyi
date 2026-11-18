import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '');

  if (path === '/galerie') return <GalleryPage />;
  if (path === '/admin') return <AdminPage />;
  return <Home />;
}
