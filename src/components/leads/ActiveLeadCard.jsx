export default function ActiveLeadCard({ lead }) {
  if (!lead) return null;

  return (
    <div className="p-3 mb-4 bg-green-100 rounded">
      👉 Calling: {lead.phone}
    </div>
  );
}