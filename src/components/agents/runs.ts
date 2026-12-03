/* Example agent runs for the Agents page (fictional company data). */

export type Step = { logo: string; app: string; text: string }
export type Run = {
  team: string
  name: string
  trigger: string
  steps: Step[]
  proposal: string
  approver: string
  works: string[]
  /* What an unsupervised AI agent does with the same job. */
  unsupervised: { request: string; actions: Step[]; misses: string[] }
}

const L = (f: string) => `/assets/logos/${f}`

export const RUNS: Run[] = [
  {
    team: 'Sales',
    name: 'Renewal watch',
    trigger: 'Every Monday, 08:00',
    steps: [
      { logo: L('salesforce.svg'), app: 'Salesforce', text: 'Read 4 renewals over $100K closing this quarter' },
      { logo: L('zendesk.svg'), app: 'Zendesk', text: 'Found 2 open priority-one tickets for Globex' },
      { logo: L('slack.svg'), app: 'Slack', text: 'Saw that the Globex champion left last month' },
    ],
    proposal: 'Mark the Globex renewal "At risk" and create a follow-up task for Maya',
    approver: 'Maya, Sales',
    works: [L('salesforce.svg'), L('zendesk.svg'), L('slack.svg')],
    unsupervised: {
      request: 'Keep an eye on our big renewals.',
      actions: [
        { logo: L('salesforce.svg'), app: 'Salesforce', text: 'Changed the Globex close date' },
        { logo: L('microsoft-outlook.svg'), app: 'Outlook', text: 'Emailed Globex a 15% discount offer' },
        { logo: L('slack.svg'), app: 'Slack', text: 'Posted in #sales that Globex is lost' },
      ],
      misses: ['Nobody approved any of it', 'Sent a customer email on its own', 'No record of why it acted'],
    },
  },
  {
    team: 'Finance',
    name: 'Invoice match',
    trigger: 'When a supplier invoice arrives',
    steps: [
      { logo: L('microsoft-outlook.svg'), app: 'Outlook', text: 'Picked up invoice INV-2207 from Northwind, $48,200' },
      { logo: L('netsuite.svg'), app: 'NetSuite', text: 'Matched it to purchase order PO-1184 and the goods receipt' },
      { logo: L('sharepoint.svg'), app: 'SharePoint', text: 'Checked the price against the Northwind MSA: 3% over' },
    ],
    proposal: 'Hold payment and send the price difference to Priya for review',
    approver: 'Priya, Finance',
    works: [L('microsoft-outlook.svg'), L('netsuite.svg'), L('sharepoint.svg')],
    unsupervised: {
      request: 'Process incoming supplier invoices.',
      actions: [
        { logo: L('netsuite.svg'), app: 'NetSuite', text: 'Approved INV-2207 for $48,200' },
        { logo: L('netsuite.svg'), app: 'NetSuite', text: 'Scheduled the payment for Friday' },
        { logo: L('microsoft-outlook.svg'), app: 'Outlook', text: 'Emailed Northwind to confirm payment' },
      ],
      misses: ['Paid 3% over the contract price', 'Never checked the MSA', 'No one signed off the payment'],
    },
  },
  {
    team: 'Support',
    name: 'Ticket triage',
    trigger: 'When a new ticket is opened',
    steps: [
      { logo: L('zendesk.svg'), app: 'Zendesk', text: 'Read ticket #8841: SSO login loop for an Okta customer' },
      { logo: L('jira.svg'), app: 'Jira', text: 'Linked it to known issue SUP-2291, fixed in 4.12' },
      { logo: L('confluence.svg'), app: 'Confluence', text: 'Drafted a reply from the SSO runbook' },
    ],
    proposal: 'Send the drafted reply and tag the ticket "Known issue"',
    approver: 'Tom, Support',
    works: [L('zendesk.svg'), L('jira.svg'), L('confluence.svg')],
    unsupervised: {
      request: 'Answer new support tickets.',
      actions: [
        { logo: L('zendesk.svg'), app: 'Zendesk', text: "Replied: \"Please reinstall the app\"" },
        { logo: L('zendesk.svg'), app: 'Zendesk', text: 'Closed ticket #8841 as solved' },
        { logo: L('jira.svg'), app: 'Jira', text: 'Opened a duplicate bug report' },
      ],
      misses: ['Missed the known issue SUP-2291', 'Sent a wrong answer to a customer', 'Closed the ticket without review'],
    },
  },
  {
    team: 'IT',
    name: 'Access review',
    trigger: 'First day of every quarter',
    steps: [
      { logo: L('okta.svg'), app: 'Okta', text: 'Listed 212 users with access to the finance apps' },
      { logo: L('entra-id.svg'), app: 'Entra ID', text: 'Found 6 accounts belonging to people who have left' },
      { logo: L('servicenow.svg'), app: 'ServiceNow', text: 'Checked for open requests that justify the access' },
    ],
    proposal: 'Open a ServiceNow ticket to remove access for the 6 leavers',
    approver: 'Lena, IT security',
    works: [L('okta.svg'), L('entra-id.svg'), L('servicenow.svg')],
    unsupervised: {
      request: 'Clean up access to the finance apps.',
      actions: [
        { logo: L('okta.svg'), app: 'Okta', text: 'Removed 31 users it judged inactive' },
        { logo: L('entra-id.svg'), app: 'Entra ID', text: 'Disabled 4 service accounts' },
        { logo: L('slack.svg'), app: 'Slack', text: 'Told #it-ops the review is done' },
      ],
      misses: ['Locked out people still using the apps', 'Broke two integrations', 'No approval, no audit record'],
    },
  },
]
