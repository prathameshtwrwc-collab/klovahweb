import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SiteFooter from './SiteFooter';
import { useSeo } from '../../utils/useSeo';

interface Props {
  children: React.ReactNode;
  noFooter?: boolean;
}

export default function PageShell({ children, noFooter }: Props) {
  const { pathname } = useLocation();
  useSeo();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {children}
      {!noFooter && <SiteFooter />}
    </>
  );
}
