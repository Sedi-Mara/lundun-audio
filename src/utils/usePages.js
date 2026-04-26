import { useEffect, useState } from 'react';
import { getPages } from './content';

export const usePages = () => {
  const [pages, setPages] = useState(() => getPages());

  useEffect(() => {
    const updatePages = () => setPages(getPages());
    window.addEventListener('site_content_updated', updatePages);
    return () => window.removeEventListener('site_content_updated', updatePages);
  }, []);

  return pages;
};
