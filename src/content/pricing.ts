import type { OfferingKey } from "@/content/checkout";

type Tier = {
  key: OfferingKey;
  /** What you get. Shown at the top of the card. */
  name: string;
  /** Shown on the button after the price, e.g. "$169 per month". */
  term: string;
  save?: string;
  feature?: boolean;
};

type Group = {
  id: string;
  title: string;
  lede?: string;
  /** Fine print shown right under the section title. Each line in the list gets its own line on the page. */
  note?: string[];
  tiers: Tier[];
};

export const pricingHeader = {
  title: "Memberships & Class Packs",
};

export const pricingNote =
  "All purchases are final. No refunds are available for drop-ins, class packs, or memberships.";

const CANCELLATION = "30 days' notice required to cancel monthly memberships.";

export const pricingGroups: Group[] = [
  {
    id: "intro",
    title: "Intro Offer",
    lede: "No contract. 30 days starts on your first class.",
    tiers: [
      {
        key: "intro",
        name: "30 Days Unlimited Yoga & Fitness",
        term: "Intro Offer",
        feature: true,
      },
    ],
  },
  {
    id: "membership",
    title: "Monthly yoga pod Memberships",
    note: [CANCELLATION],
    tiers: [
      { key: "monthly8", name: "8 classes a month", term: "per month" },
      { key: "monthlyUnlimited", name: "Unlimited", term: "per month", feature: true },
    ],
  },
  {
    id: "infinity",
    title: "Monthly Infinity Memberships",
    note: [CANCELLATION],
    tiers: [
      {
        key: "foundingRitualYogaPod",
        name: "yoga pod + RITUAL Unlimited",
        term: "per month",
        save: "Save $169/mo",
      },
      {
        key: "infinityUnlimited",
        name: "yoga pod + APEX Unlimited",
        term: "per month",
        save: "Save $139/mo",
        feature: true,
      },
      {
        key: "foundingRadPass",
        name: "RAD PASS: APEX + RITUAL + yoga pod Unlimited",
        term: "per month",
        save: "Save $298/mo",
      },
    ],
  },
  {
    id: "packs",
    title: "Limited Class Options",
    note: ["Class packs never expire & cannot be shared."],
    tiers: [
      { key: "dropIn", name: "Drop In Class", term: "per class" },
      { key: "pack5", name: "5 Class Pack", term: "per pack" },
      { key: "pack10", name: "10 Class Pack", term: "per pack" },
      { key: "oneMonth", name: "Unlimited, no contract", term: "for 1 month" },
    ],
  },
  {
    id: "annual",
    title: "Annual Memberships",
    tiers: [
      {
        key: "annualUnlimited",
        name: "yoga pod Unlimited",
        term: "per year",
        save: "Save $338 vs monthly",
      },
      {
        key: "infinityAnnual",
        name: "yoga pod + APEX Unlimited",
        term: "per year",
        save: "Save $518 vs monthly",
      },
    ],
  },
];
