/* Example questions for the Assistant page (fictional company data).
 * `answer` uses [n] markers that render as citation superscripts. */

export type Source = { logo: string; title: string; app: string }
export type Example = {
  team: string
  who: string
  question: string
  answer: string
  sources: Source[]
  /* What a general AI chatbot says to the same question, and what it misses. */
  generic: { answer: string; misses: string[] }
}

const L = (f: string) => `/assets/logos/${f}`

export const EXAMPLES: Example[] = [
  {
    team: 'Finance',
    who: 'Priya',
    question: 'What did we spend on cloud in Q3, and why is it up?',
    answer: 'Q3 cloud spend was $412K, up 18% on Q2 [1]. Most of the increase is the new EU region that went live in August [2], plus reserved instances that lapsed in September [3].',
    generic: {
      answer: "Cloud costs usually rise because of higher usage, new services or expiring discounts. Check your cloud provider's billing console for a breakdown by service.",
      misses: ["Can't see your billing data", "Doesn't know about the EU launch", 'No numbers to check'],
    },
    sources: [
      { logo: L('snowflake-icon.svg'), title: 'Cloud cost dashboard', app: 'Snowflake' },
      { logo: L('confluence.svg'), title: 'EU region launch plan', app: 'Confluence' },
      { logo: L('microsoft-outlook.svg'), title: 'RE: Q3 budget review', app: 'Outlook' },
    ],
  },
  {
    team: 'Legal',
    who: 'Daniel',
    question: 'Can we end the Northwind contract early?',
    answer: "Yes. After the first 12 months either side can terminate with 90 days' written notice (clause 14.2) [1]. The March amendment removed the early-termination fee [2].",
    generic: {
      answer: "Most master services agreements allow termination for convenience with 30 to 90 days' notice, and some charge an early-termination fee. Check your contract or ask your legal team for the exact terms.",
      misses: ["Hasn't read your contract", "Doesn't know about the March amendment", 'Nothing to check it against'],
    },
    sources: [
      { logo: L('sharepoint.svg'), title: 'Northwind MSA v3.pdf', app: 'SharePoint' },
      { logo: L('docusign.svg'), title: 'Amendment 2, signed 14 Mar', app: 'DocuSign' },
    ],
  },
  {
    team: 'Sales',
    who: 'Maya',
    question: 'Which renewals over $100K close this quarter, and are any at risk?',
    answer: 'Four renewals, $1.2M in total [1]. Globex looks at risk: two priority-one tickets are open [2] and their champion left last month [3].',
    generic: {
      answer: 'To spot renewals at risk, look for accounts with low product usage, open support issues or recent changes in their contacts. Your CRM should let you filter by renewal date and value.',
      misses: ["Can't read Salesforce", "Doesn't know about the Globex tickets", 'Advice, not an answer'],
    },
    sources: [
      { logo: L('salesforce.svg'), title: 'Renewals Q4 > $100K', app: 'Salesforce' },
      { logo: L('zendesk.svg'), title: 'Globex: 2 open P1 tickets', app: 'Zendesk' },
      { logo: L('slack.svg'), title: '#acct-globex', app: 'Slack' },
    ],
  },
  {
    team: 'Support',
    who: 'Tom',
    question: 'How do we fix the SSO login loop for Okta customers?',
    answer: 'Clear the stale session cookie, then re-issue the Okta app assignment [1]. The root cause is fixed in release 4.12 [2]; until then, use the workaround the team agreed on [3].',
    generic: {
      answer: 'SSO login loops are often caused by misconfigured redirect URLs or stale cookies. Try clearing cookies and checking the settings in your identity provider.',
      misses: ["Hasn't seen your runbook", "Doesn't know about SUP-2291", 'Might not apply to your product'],
    },
    sources: [
      { logo: L('confluence.svg'), title: 'Runbook: SSO login loops', app: 'Confluence' },
      { logo: L('jira.svg'), title: 'SUP-2291 · fixed in 4.12', app: 'Jira' },
      { logo: L('microsoft-teams.svg'), title: 'Support leads channel', app: 'Microsoft Teams' },
    ],
  },
]
