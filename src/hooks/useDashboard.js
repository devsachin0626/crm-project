export default function useDashboard(leads, userEmail) {
  const today = new Date().toISOString().slice(0, 10);

  const myLeads = leads.filter((l) => l.assignedTo === userEmail);

  const callsToday = myLeads.reduce((total, l) => {
    const called = l.history?.some(
      (h) =>
        h.updatedBy === userEmail &&
        h.updatedAt.slice(0, 10) === today
    );
    return total + (called ? 1 : 0);
  }, 0);

  const followUps = myLeads.filter(
    (l) => l.followUpDate === today
  ).length;

  const interested = myLeads.filter(
    (l) => l.status === "Interested"
  ).length;

  const opened = myLeads.filter(
    (l) => l.status === "Account Opened"
  ).length;

  return {
    callsToday,
    followUps,
    interested,
    opened,
    myLeads,
  };
}