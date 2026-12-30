import { PlatformRaw, ServiceRaw } from "../types";

export const platform: PlatformRaw = {
  id: "uniswap",
  name: "Uniswap",
  description:
    "Uniswap is a decentralized exchange where users swap tokens and provide liquidity to automated market maker pools.",
  defiLlamaId: "uniswap",
  links: {
    website: "https://uniswap.org/",
    twitter: "https://x.com/Uniswap",
    discord: "https://discord.gg/uniswap",
    github: "https://github.com/Uniswap",
    documentation: "https://developers.uniswap.org/docs",
  },
  tags: ["dapp", "dex", "amm", "defi"],
  addedAt: 1798156800000,
};

export const services: ServiceRaw[] = [];
