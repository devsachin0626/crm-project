import LeadRow from "./LeadRow";

export default function LeadTable({
  leads,
  onDelete,
  onUpdate,
  activeIndex,
}) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Name</th>
          <th>Phone</th>
          <th>Status</th>
          <th>Follow-up</th>
          <th>Notes</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {leads.map((lead, index) => (
          <LeadRow
            key={lead.id}
            lead={lead}
            onDelete={onDelete}
            onUpdate={onUpdate}
            isActive={index === activeIndex}
          />
        ))}
      </tbody>
    </table>
  );
}