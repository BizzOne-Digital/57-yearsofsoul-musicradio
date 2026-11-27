/**
 * Advertising rate card — supplied by the client (Vince / Bradley James).
 * Suggested monthly rates in CAD. Final pricing is confirmed per inquiry.
 */
export type RateTier = {
  id: string;
  name: string;
  bestFor: string;
  includes: string[];
  rate: string;
  featured?: boolean;
};

export const rateCardCurrency = "CAD";

export const rateCard: RateTier[] = [
  {
    id: "starter",
    name: "Starter Spot Pack",
    bestFor: "Small businesses testing audio ads",
    includes: [
      "60 commercials / month (2× daily, 30-sec spots)",
      "Rotation across daytime & evening hours",
      "Listing on our Station Partners page",
    ],
    rate: "$250 – $400",
  },
  {
    id: "growth",
    name: "Growth Campaign",
    bestFor: "Building steady brand awareness",
    includes: [
      "120 commercials / month (4× daily, 30-sec spots)",
      "Priority peak-hour placement",
      "1 social media shoutout per month",
      "Website sidebar banner ad",
    ],
    rate: "$550 – $850",
    featured: true,
  },
  {
    id: "sponsor",
    name: "Show Sponsor",
    bestFor: "High-trust alignment with a popular program",
    includes: [
      "Exclusive naming rights to 1 weekly or daily show",
      "Live host-read opening & closing mentions",
      "90 commercials / month across the schedule",
      "Logo & link on the show's replay page",
    ],
    rate: "$900 – $1,500",
  },
  {
    id: "all-access",
    name: "All-Access Partner",
    bestFor: "Maximum on-air, digital & event visibility",
    includes: [
      "180+ commercials / month in heavy rotation",
      "Exclusive segment sponsorship (e.g. New Music Hour)",
      "Homepage banner + monthly newsletter feature",
      "1 live remote broadcast or contest giveaway per quarter",
    ],
    rate: "$1,800 – $2,500+",
  },
];
