import { useMemo } from 'react';
import translations from '../translations/fr.json';

export const useTranslation = () => {
  const t = useMemo(() => {
    return (key) => {
      const keys = key.split('.');
      let value = translations;
      
      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) return key;
      }
      
      return value;
    };
  }, []);

  return { t };
};