export default function PreviewTable({ data }) {
  if (!data.length) return null;

  return (
    <table className="w-full mt-4 border">
      <thead>
        <tr>
          {Object.keys(data[0]).map((key) => (
            <th key={key} className="px-2 border">{key}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.slice(0, 5).map((row, i) => (
          <tr key={i}>
            {Object.values(row).map((val, j) => (
              <td key={j} className="px-2 border">{val}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}