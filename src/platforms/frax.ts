import { PlatformRaw, ServiceRaw } from "../types";
export const platform: PlatformRaw = {
  id: "frax",
  name: "Frax Staked ETH",
  description:
    "Frax Finance is a DeFi protocol that issues decentralized stablecoins including FRAX (frxUSD), FPI (inflation-pegged), and frxETH (liquid staked ETH).",
  defiLlamaId: "frax-ether",
  links: {
    website: "https://frax.finance/",
    discord: "https://discord.gg/fraxfinance",
    twitter: "https://x.com/fraxfinance",
    github: "https://github.com/FraxFinance",
    documentation: "https://docs.frax.finance/",
  },
  tags: ["stablecoin", "defi"],
  tokens: ["GzX1ireZDU865FiMaKrdVB1H6AE8LAqWYCg6chrMrfBw"],
  isDeprecated: true,
  deprecatedAt: 1767957675000,
};

export const services: ServiceRaw[] = [];
