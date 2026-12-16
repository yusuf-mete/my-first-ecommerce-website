import Header from './layout/Header.jsx';
import Footer from './layout/Footer.jsx';
import PageContent from './layout/PageContent.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-ink antialiased">
      <Header />
      <PageContent />
      <Footer />
    </div>
  );
}
