import { workshopHref } from "@/content/checkout";

/**
 * The strip across the top of every page.
 * `buttons` are the outlined pills; `links` are the small underlined text links after them.
 * Change `storageKey` whenever the message changes, so people who closed the old strip see the new one.
 * Remove a workshop button once it has happened (and from the Workshops page in education.ts).
 */
export const banner = {
  label: "Name Your Year workshop",
  storageKey: "yp-name-your-year-dismissed",
  title: "**Welcome 2027 with Kate's workshop at the NW studio.**",
  buttons: [
    {
      label: "Name Your Year · Jan 1",
      href: workshopHref("nameYourYear"),
    },
  ],
  links: [
    {
      label: "Visit RITUAL",
      href: "https://ritualgainesville.com/",
    },
  ],
} as const;
