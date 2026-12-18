import { PlatformRaw, ServiceRaw } from "../types";

export const platform: PlatformRaw = {
  id: "slope",
  name: "Slope",
  description: "A former Solana mobile wallet and DEX aggregator.",
  links: {
    website: "https://slope.finance/",
    twitter: "https://x.com/slope_finance",
    github: "https://github.com/SlopeFinance",
  },
  tags: ["wallet"],
  isDeprecated: true,
  deprecatedAt: 1772430977000,
};

export const services: ServiceRaw[] = [];
