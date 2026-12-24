import { PlatformRaw, ServiceRaw } from "../types";

export const platform: PlatformRaw = {
  id: "etherfi",
  name: "ether.fi",
  description:
    "ether.fi is a liquid restaking protocol that issues eETH and weETH, and also offers DeFi vaults and a payment card.",
  defiLlamaId: "ether.fi",
  links: {
    website: "https://www.ether.fi/",
    twitter: "https://x.com/ether_fi",
    discord: "https://discord.com/invite/zqGzcuQWvD",
    github: "https://github.com/etherfi-protocol",
    documentation: "https://etherfi.gitbook.io/etherfi",
  },
  tags: ["dapp", "lst", "restaking", "vault", "card", "defi"],
  addedAt: 1798156800000,
};

export const services: ServiceRaw[] = [];
