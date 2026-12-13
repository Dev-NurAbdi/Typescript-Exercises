
import { useState } from "react";

interface EmailFormProps {
  onSubmit: (email: string) => void;
}

function EmailForm({ onSubmit }: EmailFormProps) {
  const [email, setEmail] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit(email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Email Form</h2>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default EmailForm;
