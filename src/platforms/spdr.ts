import { NetworkId, PlatformRaw, ServiceRaw } from "../types";
export const platform: PlatformRaw = {
  id: "spdr",
  name: "Spiderswap",
  description: "Aggregator for Everyone",
  links: {
    website: "https://www.spiderswap.io/staking",
    discord: "https://discord.com/invite/spiderswap",
    telegram: "https://t.me/Tolysspider",
    twitter: "https://x.com/carbium",
    github: "https://github.com/itsmodsiw/spidy",
    documentation: "https://webpaper.spiderswap.io/whitepaper",
  },
  platformToken: "AT79ReYU9XtHUTF5vM6Q4oa9K8w7918Fp5SU7G1MDMQY",
  isDeprecated: true,
  deprecatedAt: 1767711747000,
  tags: ["dapp"],
};

const contract = {
  name: "Staking",
  address: "GTavkffQHnDKDH36YNFpk7uxwHNseTRo24tV4HGC8MNY",
  networkId: NetworkId.solana,
};

const service: ServiceRaw = {
  id: `${platform.id}-staking`,
  name: "Staking",
  platformId: platform.id,
  contractsRaw: [contract],
};

export const services: ServiceRaw[] = [service];
