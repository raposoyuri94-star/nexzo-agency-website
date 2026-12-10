import { Outlet } from 'react-router';
import { useRef } from 'react';
import usePageMotion from '../../hooks/usePageMotion';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const main = useRef(null);
  usePageMotion(main);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="main-content" ref={main}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
