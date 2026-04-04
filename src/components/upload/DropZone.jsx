import Papa from "papaparse";
import { useRef } from "react";

export default function DropZone({ onLoad }) {
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => onLoad(res.data),
    });
  };

  return (
    <div
      onClick={() => fileRef.current.click()} // 🔥 FIX
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files[0]);
      }}
      onDragOver={(e) => e.preventDefault()}
      className="p-6 text-center border-2 border-dashed cursor-pointer"
    >
      Click or Drag CSV File Here

      <input
        type="file"
        accept=".csv"
        ref={fileRef}
        onChange={(e) => handleFile(e.target.files[0])}
        className="hidden"
      />
    </div>
  );
}