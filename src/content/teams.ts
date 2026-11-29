// By team (docs/copy.md, Manufacturing 02).

export type Team = { key: string; tab: string; headline: string; line: string; question: string };

export const TEAMS_SECTION = {
  heading: 'Built for every desk between the order and the dock.',
  sub: 'Each team gets a coworker that knows its part of the job, and everyone else’s.',
};

export const TEAMS: Team[] = [
  { key: 'purchasing', tab: 'Purchasing', headline: 'Every supplier answered. Every slip caught.', line: 'Open POs chased daily, confirmations logged, and late parts traced to the orders they hold up.', question: 'Which suppliers still owe us a date?' },
  { key: 'sales', tab: 'Sales and customer service', headline: 'Promise dates you can keep.', line: 'Order status in seconds, early warnings to customers, and quotes out the same day.', question: 'When will this order really ship?' },
  { key: 'production', tab: 'Production and planning', headline: 'No surprises at the machine.', line: 'Material checked against the schedule before a job is released, and shortages flagged in time to fix them.', question: 'What’s short for next week’s jobs?' },
  { key: 'quality', tab: 'Quality and engineering', headline: 'The spec, checked every time.', line: 'Drawings read and checked, certs matched to lots, and NCRs followed to closed.', question: 'Which lots are missing certs?' },
  { key: 'finance', tab: 'Finance', headline: 'Find the money before month-end does.', line: 'Invoices matched, stock at job shops counted, and the PO with no receipt found.', question: 'What are we paying for that hasn’t arrived?' },
  { key: 'owner', tab: 'Owner and GM', headline: 'The whole plant in one answer.', line: 'What’s late, what’s at risk and what it’s worth, across every system, with the source behind each number.', question: 'Which customer orders are at risk this month, and why?' },
];
