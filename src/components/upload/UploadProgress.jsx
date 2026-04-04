export default function UploadProgress({ progress }) {
  return (
    <div className="mt-4">
      <div className="w-full h-3 bg-gray-300 rounded">
        <div
          className="h-3 bg-green-500 rounded"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p>{progress}% Uploaded</p>
    </div>
  );
}