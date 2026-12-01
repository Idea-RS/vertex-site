// The jobs (docs/copy.md, Manufacturing 01). Home shows six of them; Manufacturing shows all eleven.

export type Job = { key: string; label: string; headline: string; line: string; wide?: boolean };

export const JOBS: Job[] = [
  { key: 'expediter', label: 'Expediting', headline: 'Every PO, on time and in full.', line: 'Chases every open PO, reads every reply and updates the date. When a slip will hit a customer order, you hear first.', wide: true },
  { key: 'customer-service', label: 'Customer service', headline: 'Bad news, early and handled.', line: 'Warns the customer before they have to ask, with the new date you set, in the thread they’re already in.' },
  { key: 'estimator', label: 'Estimating', headline: 'Quotes out the same day.', line: 'Turns an RFQ and its drawings into a priced quote, using your past jobs and today’s material costs.' },
  { key: 'data-entry', label: 'Data entry', headline: 'No more re-keying.', line: 'Enters orders, receipts and confirmations in the ERP, then reads them back to check they landed.' },
  { key: 'inventory-control', label: 'Inventory control', headline: 'Find the stock you forgot you had.', line: 'Spots material sitting at job shops, receipts with no PO, and the double order before it ships.' },
  { key: 'accounts-payable', label: 'Accounts payable', headline: 'Three-way match, zero hunting.', line: 'Matches invoice to PO to receipt, and flags only the ones that don’t agree.' },
  { key: 'planner', label: 'Planning', headline: 'Know what’s short before the job starts.', line: 'Checks each job on the schedule against stock and incoming POs, and lists what will hold it up.' },
  { key: 'engineering-checker', label: 'Engineering checks', headline: 'Every dimension, checked.', line: 'Reads 2D drawings, builds the 3D model, and checks dimensions and tolerances against the spec.' },
  { key: 'quality', label: 'Quality', headline: 'Certs filed. NCRs closed.', line: 'Collects supplier certs, matches them to receipts, and follows each nonconformance until it’s closed.' },
  { key: 'documents', label: 'Documents', headline: 'Any record, any format.', line: 'Turns any record or list into a PDF, then files it, emails it or prints it.' },
  { key: 'morning-brief', label: 'Morning brief', headline: 'What needs you, by 7:00.', line: 'One short list each morning: the decisions only you can make.' },
];

/** home's preview: the first six */
export const HOME_JOBS = JOBS.slice(0, 6);

export const JOBS_SECTION = {
  heading: 'Take the legwork off one desk. Then every desk.',
  sub: 'Start with the job that hurts most. Add the next one by describing it.',
  link: { label: 'See every job', href: '/manufacturing/#jobs' },
};
