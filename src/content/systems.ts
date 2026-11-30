// The app logos (home's strip and the grid on Product and Manufacturing), and the Systems section's words
// (docs/copy.md, Product 05). SYSTEMS is W02's list, unchanged (DEFERRED 2: the grid stays as it is).

export type Sys = { logo?: string; name: string; tag: string; wordmark?: 'caps' | 'wide' | 'serif' };

export const SYSTEMS: Sys[] = [
  { logo: 'sap', name: 'SAP', tag: 'ERP' },
  { logo: 'oracle', name: 'NetSuite', tag: 'ERP' },
  { logo: 'dynamics365', name: 'Dynamics 365', tag: 'ERP' },
  { logo: 'odoo', name: 'Odoo', tag: 'ERP' },
  { logo: 'sage', name: 'Sage', tag: 'ERP' },
  { name: 'Epicor', tag: 'ERP', wordmark: 'caps' },
  { name: 'Coupa', tag: 'Procurement', wordmark: 'wide' },
  { logo: 'sap', name: 'SAP Ariba', tag: 'Procurement' },
  { logo: 'salesforce', name: 'Salesforce', tag: 'CRM' },
  { logo: 'hubspot', name: 'HubSpot', tag: 'CRM' },
  { logo: 'zoho', name: 'Zoho CRM', tag: 'CRM' },
  { logo: 'quickbooks', name: 'QuickBooks', tag: 'Accounts' },
  { logo: 'microsoftoutlook', name: 'Outlook', tag: 'Email' },
  { logo: 'gmail', name: 'Gmail', tag: 'Email' },
  { logo: 'microsoftteams', name: 'Teams', tag: 'Chat' },
  { logo: 'slack', name: 'Slack', tag: 'Chat' },
  { logo: 'microsoftexcel', name: 'Excel', tag: 'Sheets' },
  { logo: 'googledrive', name: 'Drive', tag: 'Files' },
];

/**
 * Home's strip: the same 18, as rows of tiles. Each row mixes long and short names, so the rows come out about as wide
 * as each other and their seams don't line up. Every name in SYSTEMS appears once per layout.
 */
export const STRIP_ROWS = {
  wide: [
    ['SAP', 'Dynamics 365', 'Slack', 'HubSpot', 'QuickBooks', 'Odoo'],
    ['Salesforce', 'Gmail', 'Epicor', 'Teams', 'NetSuite', 'Excel'],
    ['Sage', 'SAP Ariba', 'Outlook', 'Coupa', 'Zoho CRM', 'Drive'],
  ],
  phone: [
    ['SAP', 'Dynamics 365', 'Slack', 'HubSpot', 'QuickBooks', 'Odoo', 'Sage', 'SAP Ariba', 'Outlook'],
    ['Salesforce', 'Gmail', 'Epicor', 'Teams', 'NetSuite', 'Excel', 'Coupa', 'Zoho CRM', 'Drive'],
  ],
};

export const STRIP_LABEL = 'Works in the software you already run. No rip-and-replace.';

export const SYSTEMS_SECTION = {
  heading: 'If your team signs into it, Vertex can work in it.',
  sub: 'Vertex uses an app’s own connector where there is one. Everywhere else, including the ERP nobody has updated in years, it signs in with its own account and works screen by screen.',
  categories: ['ERP and MRP', 'Supplier portals', 'CRM', 'Email', 'Teams and Slack', 'Spreadsheets', 'Shared drives', 'PDFs and drawings', 'Windows-only software'],
  row: 'Don’t see yours? If your team can open it, Vertex can learn it.',
  ask: 'Ask about your system',
  kicker: 'Old ERP, new tricks.',
};
