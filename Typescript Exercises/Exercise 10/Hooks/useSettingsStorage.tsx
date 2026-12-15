import { useState } from "react";

interface Settings {
  language: string;
  notifications: boolean;
}

function useSettingsStorage(): [Settings, (val: Settings) => void] {

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem("settings");

    return saved
      ? JSON.parse(saved)
      : { language: "English", notifications: true };
  });

  const updateSettings = (val: Settings) => {
    setSettings(val);
    localStorage.setItem("settings", JSON.stringify(val));
  };

  return [settings, updateSettings];
}

export default useSettingsStorage;