import { NetworkId, PlatformRaw } from "../types";

export const platform: PlatformRaw = {
  id: "lido",
  name: "Lido",
  description:
    "Lido is a liquid staking protocol for Ethereum that issues stETH, a token representing staked ETH and its rewards.",
  defiLlamaId: "lido",
  links: {
    website: "https://lido.fi/",
    twitter: "https://x.com/lidofinance",
    discord: "https://discord.com/invite/lido",
    telegram: "https://t.me/lidofinance",
    github: "https://github.com/lidofinance",
    documentation: "https://docs.lido.fi/",
  },
  tags: ["dapp", "lst"],
  tokens: ["7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj"],
};

const mainContract = {
  name: "Main",
  address: "CrX7kMhLC3cSsXJdT7JDgqrRVWGnUpX3gfEfxxU2NVLi",
  networkId: NetworkId.solana,
};

export const mainService = {
  id: `${platform.id}-main`,
  name: "Main",
  platformId: platform.id,
  contractsRaw: [mainContract],
};

export const services = [mainService];
