export default function ColumnMapper({ headers, mapping, setMapping }) {
  const fields = ["name", "phone", "email"];

  return (
    <div className="mt-4">
      <h3 className="font-bold">Column Mapping</h3>

      {fields.map((field) => (
        <div key={field} className="flex gap-2 mt-2">
          <span className="w-20">{field}</span>

          <select
            className="p-1 border"
            value={mapping[field] || ""}
            onChange={(e) =>
              setMapping({ ...mapping, [field]: e.target.value })
            }
          >
            <option value="">Select Column</option>
            {headers.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}