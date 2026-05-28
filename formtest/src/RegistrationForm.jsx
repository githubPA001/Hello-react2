import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema } from "./schema.js";

const fieldErrorStyle = { color: "#e74c3c", fontSize: "0.85rem", margin: "4px 0 0" };

export default function RegistrationForm({ onSubmitSuccess }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: "",
      email: "",
      age: "",
      role: "",
      bio: "",
      terms: false,
    },
  });

  const onSubmit = (data) => {
    onSubmitSuccess(data);
    reset();
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" type="text" {...register("name")} />
        {errors.name && <p style={fieldErrorStyle}>{errors.name.message}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" {...register("email")} />
        {errors.email && <p style={fieldErrorStyle}>{errors.email.message}</p>}
      </div>

      <div className="field">
        <label htmlFor="age">Age</label>
        <input id="age" type="number" min="0" {...register("age")} />
        {errors.age && <p style={fieldErrorStyle}>{errors.age.message}</p>}
      </div>

      <div className="field">
        <label htmlFor="role">Role</label>
        <select id="role" {...register("role")}>
          <option value="">Select a role</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
        {errors.role && <p style={fieldErrorStyle}>{errors.role.message}</p>}
      </div>

      <div className="field">
        <label htmlFor="bio">Bio (optional)</label>
        <textarea id="bio" rows={3} {...register("bio")} />
        {errors.bio && <p style={fieldErrorStyle}>{errors.bio.message}</p>}
      </div>

      <div className="field checkbox">
        <label>
          <input type="checkbox" {...register("terms")} />
          I accept the terms and conditions
        </label>
        {errors.terms && <p style={fieldErrorStyle}>{errors.terms.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Register"}
      </button>
    </form>
  );
}
