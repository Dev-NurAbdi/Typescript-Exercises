
import { useState } from "react";

interface AgeFormProps {
  onSubmit: (age: number) => void;
}

function AgeForm({ onSubmit }: AgeFormProps) {
  const [age, setAge] = useState<number>(0);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (age < 18) {
      alert("You must be 18 or older!");
      return;
    }

    onSubmit(age);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Age Form</h2>

      <input
        type="number"
        value={age === 0 ? "" : age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Enter your age"
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default AgeForm;
