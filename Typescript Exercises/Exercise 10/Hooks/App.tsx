import useNumberStorage from "./useNumberStorage";
import useSettingsStorage from "./useSettingsStorage";
import useLocalStorage from "./useLocalStorage";

interface User {
  username: string;
  age: number;
}

function App() {
  const [number, setNumber] = useNumberStorage("number");

  const [settings, setSettings] = useSettingsStorage();

  const [name, setName] = useLocalStorage<string>("name", "Nur");

  const [user, setUser] = useLocalStorage<User>("user", {
    username: "Nur Abdi",
    age: 25,
  });

  return (
    <div>
      <h1>Custom Hooks Practice</h1>

      <hr />

      <h2>1. Number Storage</h2>
      <p>{number}</p>

      <button onClick={() => setNumber(number + 1)}>
        Increment
      </button>

      <hr />

      <h2>2. Settings Storage</h2>
      <p>Language: {settings.language}</p>
      <p>Notifications: {settings.notifications ? "On" : "Off"}</p>

      <button onClick={() => setSettings({
        language: "Somali",
        notifications: false,
      })}>
        Update Settings
      </button>

      <hr />

      <h2>3. Generic String</h2>
      <p>Name: {name}</p>

      <button onClick={() => setName("Abdi")}>
        Change Name
      </button>

      <hr />

      <h2>4. Generic Object</h2>
      <p>Username: {user.username}</p>
      <p>Age: {user.age}</p>

      <button onClick={() => setUser({
        username: "Ahmed",
        age: 22,
      })}>
        Update User
      </button>
    </div>
  );
}

export default App;