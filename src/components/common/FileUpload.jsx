import Papa from "papaparse";

export default function FileUpload({ onLoad }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        onLoad(res.data);
      },
    });
  };

  return (
    <input
      type="file"
      accept=".csv"
      onChange={handleFile}
      className="p-2 border"
    />
  );
}