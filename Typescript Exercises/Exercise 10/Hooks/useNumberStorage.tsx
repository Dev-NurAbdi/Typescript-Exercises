import { useState } from "react";

function useNumberStorage(
  key: string
): [number, (val: number) => void] {

  const [number, setNumber] = useState<number>(() => {
    const saved = localStorage.getItem(key);

    return saved !== null ? Number(saved) : 0;
  });

  const updateNumber = (val: number) => {
    setNumber(val);
    localStorage.setItem(key, String(val));
  };

  return [number, updateNumber];
}

export default useNumberStorage;