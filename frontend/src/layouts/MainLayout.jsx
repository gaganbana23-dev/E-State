import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CompareBar from '../components/CompareBar';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#101C2C]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <CompareBar />
      <Footer />
    </div>
  );
}
