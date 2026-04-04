import { useState } from "react";
import Button from "../common/Button";

export default function PasteUpload({ onLoad }) {
  const [text, setText] = useState("");

  const handleConvert = () => {
    if (!text.trim()) {
      alert("Paste some data first");
      return;
    }

    const rows = text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "");

    const formatted = rows.map((phone) => ({
      phone: phone,
    }));

    console.log("Converted:", formatted); // 🔥 debug

    onLoad(formatted); // 🔥 IMPORTANT
  };

  return (
    <div className="mb-4">
      <textarea
        rows={6}
        className="w-full p-2 border"
        placeholder="Paste numbers here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <Button onClick={handleConvert} className="mt-2 bg-blue-500">
        Convert
      </Button>
    </div>
  );
}