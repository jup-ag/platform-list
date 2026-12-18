import { NetworkId, PlatformRaw, ServiceRaw } from "../types";
export const platform: PlatformRaw = {
  id: "spdr",
  name: "SPDR",
  description: "Staking platform for the SPDR token on Solana",
  links: {
    website: "https://spdr.live",
    discord: "https://discord.com/invite/spiderswap",
    telegram: "https://t.me/Tolysspider",
    twitter: "https://x.com/WebWeaversHub",
    github: "https://github.com/itsmodsiw/spidy",
    documentation: "https://spdr.live/whitepaper",
  },
  platformToken: "SPDRqi64yCd5seujmhHs6sdzCkkS5BqgJ4BN3arDDWA",
  tags: ["dapp"],
};

const contract = {
  name: "Staking",
  address: "CarbeVCzypPEbtPJsdCboEkqxYxqT75nmhNUNBtyNPiz",
  networkId: NetworkId.solana,
};

const service: ServiceRaw = {
  id: `${platform.id}-staking`,
  name: "Staking",
  platformId: platform.id,
  contractsRaw: [contract],
};

export const services: ServiceRaw[] = [service];
