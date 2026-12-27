import { Outlet } from 'react-router-dom';
import Header from '@website/components/Header';
import Footer from '@website/components/Footer';

export default function PublicLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
