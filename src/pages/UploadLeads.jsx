import { useState } from "react";
import DropZone from "../components/upload/DropZone";
import ColumnMapper from "../components/upload/ColumnMapper";
import PreviewTable from "../components/upload/PreviewTable";
import UploadProgress from "../components/upload/UploadProgress";
import Button from "../components/common/Button";
import PasteUpload from "../components/upload/PasteUpload";
import { ManualLead } from "../components/upload/ManualLead";

import useUploadLeads from "../hooks/useUploadLeads";
import { useAuth } from "../context/AuthContext";
import useAgents from "../hooks/useAgents";

export default function UploadLeads() {
  const [data, setData] = useState([]);
  const [mapping, setMapping] = useState({});
  const [agent, setAgent] = useState("");
  const [source, setSource] = useState("file"); // ✅ only one state
  const [message, setMessage] = useState("");

  const { role } = useAuth();
  const { agents } = useAgents();
  const { uploadLeads, progress, loading } = useUploadLeads(); // ✅ loading added

  if (role !== "admin") return <p>Access Denied</p>;

  const headers = data.length ? Object.keys(data[0]) : [];

  // ✅ FIXED HANDLER
  const handleUpload = async () => {
    if (!data.length) return alert("No data");

    const res = await uploadLeads(data, mapping, agent);

    setData([]); // clear preview
    setMessage(`✅ Uploaded: ${res.success} | Skipped: ${res.skipped}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">🚀 Upload Leads</h2>

      {/* ✅ SOURCE SWITCH */}
      <div className="flex gap-2 mb-4">
        {["file", "paste", "manual"].map((m) => (
          <button
            key={m}
            onClick={() => setSource(m)}
            className={`px-3 py-1 rounded ${
              source === m ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {m.toUpperCase()}
          </button>
        ))}
      </div>

      {/* ✅ CURRENT SOURCE */}
      <p className="mb-2 text-sm text-gray-500">
        Source: {source}
      </p>

      {/* ✅ CONDITIONAL RENDER */}
      {source === "file" && <DropZone onLoad={setData} />}
      {source === "paste" && <PasteUpload onLoad={setData} />}
      {source === "manual" && <ManualLead onAdd={setData} />}

      {/* ✅ MAPPING */}
      {headers.length > 0 && (
        <ColumnMapper
          headers={headers}
          mapping={mapping}
          setMapping={setMapping}
        />
      )}

      {/* ✅ AGENT */}
      <select
        className="p-2 mt-3 border"
        onChange={(e) => setAgent(e.target.value)}
      >
        <option value="">Assign Later</option>

        {agents.length === 0 ? (
          <option disabled>No Agents Found</option>
        ) : (
          agents.map((a) => (
            <option key={a.id} value={a.email}>
              {a.email}
            </option>
          ))
        )}
      </select>

      {/* ✅ PREVIEW */}
      <PreviewTable data={data} />

      {/* ✅ LOADING */}
      {loading && (
        <p className="mt-3 text-blue-500">Uploading...</p>
      )}

      {/* ✅ BUTTON */}
      <Button
        onClick={handleUpload}
        className="mt-4 bg-green-500"
      >
        Upload Leads
      </Button>

      {/* ✅ PROGRESS */}
      <UploadProgress progress={progress} />

      {/* ✅ SUCCESS MESSAGE */}
      {message && (
        <p className="mt-3 text-green-600">{message}</p>
      )}
    </div>
  );
}