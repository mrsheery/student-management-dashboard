import { useEffect, useState } from "react";

export default function useLocalStorage(key, initialValue, migrateStored = (value) => value) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : migrateStored(JSON.parse(stored));
    } catch (error) {
      console.error(`Unable to read ${key} from localStorage.`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Unable to save ${key} to localStorage.`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
