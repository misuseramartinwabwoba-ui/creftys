import { useEffect, useState } from 'react';
import { MobileHome } from './mobile/MobileHome';
import { DesktopHome } from './DesktopHome';
export function Home() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const handler = (e: MediaQueryListEvent | MediaQueryList) => setIsMobile(e.matches);
    handler(mq);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isMobile ? <MobileHome /> : <DesktopHome />;
}
export default Home;
