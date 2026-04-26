import { useEffect, useState } from 'react';
import { getPageContent } from './content';

export const useSiteContent = (pageKey, previewContent) => {
  const [content, setContent] = useState(() => previewContent || getPageContent(pageKey));

  useEffect(() => {
    if (previewContent) {
      setContent(previewContent);
      return;
    }

    const updateContent = () => setContent(getPageContent(pageKey));
    window.addEventListener('site_content_updated', updateContent);
    return () => window.removeEventListener('site_content_updated', updateContent);
  }, [pageKey, previewContent]);

  useEffect(() => {
    if (previewContent) {
      setContent(previewContent);
    }
  }, [previewContent]);

  return content;
};
