import { useEffect } from 'react';
import { profile } from '../data/profile';

export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} — ${profile.name}`
      : `${profile.name} — Cybersecurity & IT Portfolio`;
  }, [pageTitle]);
}
