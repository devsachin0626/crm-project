export default function LeadForm({ form, errors, onChange, onSubmit }) {
  return (
    <div>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => onChange("name", e.target.value)}
      />
      {errors.name && <p>{errors.name}</p>}

      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => onChange("phone", e.target.value)}
      />
      {errors.phone && <p>{errors.phone}</p>}

      <input
        type="date"
        value={form.followUpDate}
        onChange={(e) => onChange("followUpDate", e.target.value)}
      />
      {errors.followUpDate && <p>{errors.followUpDate}</p>}

      <button onClick={onSubmit}>Add</button>
    </div>
  );
}