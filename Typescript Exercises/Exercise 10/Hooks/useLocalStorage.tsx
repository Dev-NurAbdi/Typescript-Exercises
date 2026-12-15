import { useState } from "react";

function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (val: T) => void] {

  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);

    return saved !== null
      ? JSON.parse(saved) as T
      : initialValue;
  });

  const updateValue = (val: T) => {
    setValue(val);
    localStorage.setItem(key, JSON.stringify(val));
  };

  return [value, updateValue];
}

export default useLocalStorage;