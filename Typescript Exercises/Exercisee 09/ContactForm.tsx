
import { useState } from "react";

interface ContactFormProps {
  onSubmit: (data: { name: string; email: string }) => void;
}

function ContactForm({ onSubmit }: ContactFormProps) {
  const [data, setData] = useState<{
    name: string;
    email: string;
  }>({
    name: "",
    email: "",
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit(data);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contact Form</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={data.name}
        onChange={(e) =>
          setData({ ...data, name: e.target.value })
        }
        required
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={data.email}
        onChange={(e) =>
          setData({ ...data, email: e.target.value })
        }
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ContactForm;
