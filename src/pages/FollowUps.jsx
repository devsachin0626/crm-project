import CustomerList from "../components/leads/CustomerList";

export default function FollowUps() {
  return (
    <div>
      <h1>Today Follow-ups</h1>
      <CustomerList filterType="FollowUpToday" />
    </div>
  );
}