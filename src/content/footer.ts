import { site } from "@/content/site";

export const footer = {
  columns: [
    {
      heading: "Practice",
      links: [
        { href: "/our-classes/", label: "Our Classes" },
        { href: "/your-first-class/", label: "Your First Class" },
        { href: "/pricing/", label: "Pricing" },
      ],
    },
    {
      heading: "Schedule",
      links: [
        { href: "/northwest-schedule/", label: "yoga pod Gainesville" },
        { href: site.apex.scheduleHref, label: "APEX Gainesville" },
        { href: site.ritual.scheduleHref, label: "RITUAL Gainesville" },
      ],
    },
    {
      heading: "Studio",
      links: [
        { href: "/our-studios/", label: "Our Studios" },
        { href: "/our-team/", label: "Our Team" },
        { href: "/culture/", label: "Our Culture" },
        { href: "/inclusivity/", label: "Inclusivity" },
      ],
    },
    {
      heading: "Learn",
      links: [
        { href: "/teacher-training/", label: "Teacher Training" },
        { href: "/workshops/", label: "Workshops" },
        { href: "/faq/", label: "FAQ & Policies" },
        { href: "/help/", label: "Account Help" },
        { href: "/careers/", label: "Careers" },
        { href: "/membership-change/", label: "Account Management" },
      ],
    },
    {
      heading: "Learn about our sister brands",
      links: [
        { href: "https://apexgainesville.com/", label: "APEX" },
        { href: "https://ritualgainesville.com/", label: "RITUAL" },
      ],
    },
  ],
  legal: [{ href: "/privacy-policy/", label: "Privacy Policy" }],
};
