export default function UploadLeads() {
  const handleUpload = () => {
    alert("CSV Upload coming soon 🔥");
  };

  return (
    <div className="p-4 border">
      <h3 className="mb-2 font-bold">Upload Leads</h3>

      <input type="file" />

      <button
        onClick={handleUpload}
        className="px-3 py-1 ml-2 text-white bg-blue-500"
      >
        Upload
      </button>
    </div>
  );
}