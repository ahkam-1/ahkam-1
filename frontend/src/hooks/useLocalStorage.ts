/**
 * useLocalStorage.ts - Hook التخزين المحلي
 * مزامنة الحالة مع localStorage
 */

import { useState, useEffect, useCallback } from "react";

/**
 * Hook للتخزين المحلي مع مزامنة تلقائية
 * @param key مفتاح التخزين
 * @param initialValue القيمة الافتراضية
 * @returns القيمة ودالة التحديث
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  // قراءة القيمة المخزنة أو استخدام القيمة الافتراضية
  const readValue = useCallback((): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  // تحديث localStorage عند تغيير القيمة
  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const newValue = value instanceof Function ? value(prev) : value;
        try {
          localStorage.setItem(key, JSON.stringify(newValue));
        } catch (error) {
          console.error(`Error saving to localStorage [${key}]:`, error);
        }
        return newValue;
      });
    },
    [key]
  );

  // حذف القيمة
  const remove = useCallback(() => {
    localStorage.removeItem(key);
    setStoredValue(initialValue);
  }, [key, initialValue]);

  // مزامنة التغييرات من نوافذ أخرى
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key) {
        setStoredValue(readValue());
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key, readValue]);

  return [storedValue, setValue, remove];
}

/**
 * Hook للتخزين المؤقت (sessionStorage)
 */
export function useSessionStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const readValue = useCallback((): T => {
    try {
      const item = sessionStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const newValue = value instanceof Function ? value(prev) : value;
        try {
          sessionStorage.setItem(key, JSON.stringify(newValue));
        } catch (error) {
          console.error(`Error saving to sessionStorage [${key}]:`, error);
        }
        return newValue;
      });
    },
    [key]
  );

  const remove = useCallback(() => {
    sessionStorage.removeItem(key);
    setStoredValue(initialValue);
  }, [key, initialValue]);

  return [storedValue, setValue, remove];
}
