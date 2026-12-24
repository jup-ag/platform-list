import { PlatformRaw, ServiceRaw } from "../types";

export const platform: PlatformRaw = {
  id: "aave",
  name: "Aave",
  description:
    "Aave is a lending protocol where users supply assets to earn interest and borrow against their collateral.",
  defiLlamaId: "aave",
  links: {
    website: "https://aave.com/",
    twitter: "https://x.com/aave",
    discord: "https://discord.com/invite/aave",
    github: "https://github.com/aave",
    documentation: "https://aave.com/docs",
  },
  tags: ["dapp", "lending", "defi"],
  addedAt: 1798156800000,
};

export const services: ServiceRaw[] = [];
