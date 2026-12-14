export type Release = {
  version: string;
  date: string;
  dateLabel: string;
  notes: string[];
};

/** Newest first — keep in sync with CHANGELOG.md / package.json. */
export const CHANGELOG: Release[] = [
  {
    version: "0.5.0",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    notes: [
      "Leave App employee-number login; first successful sign-in becomes super admin.",
      "Admin sync UI and POST /api/sync/run require an admin role.",
      "Harrisons ledger theme, release footer, and user management for CreditCheckApp.",
    ],
  },
  {
    version: "0.4.4",
    date: "2026-11-26",
    dateLabel: "26 Nov 2026",
    notes: [
      "Mirror sync retries timed-out Supabase inserts by splitting batches.",
    ],
  },
  {
    version: "0.4.3",
    date: "2026-08-20",
    dateLabel: "20 Aug 2026",
    notes: ["Vercel Cron: aged balances moved to 06:30 GMT+8."],
  },
];

export function appVersion(): string {
  return CHANGELOG[0]?.version ?? "0.0.0";
}
