import { useState } from "react";
import RegistrationForm from "./RegistrationForm.jsx";

export default function App() {
  const [submitted, setSubmitted] = useState(null);

  return (
    <div className="app">
      <header>
        <h1>Registration Form</h1>
        <p>Sample project using React Hook Form + Zod validation</p>
      </header>

      <RegistrationForm onSubmitSuccess={setSubmitted} />

      {submitted && (
        <section className="result">
          <h2>Submitted data</h2>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </section>
      )}
    </div>
  );
}
