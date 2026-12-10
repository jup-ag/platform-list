import { PlatformRaw, ServiceRaw, NetworkId } from "../types";
export const platform: PlatformRaw = {
  id: "collectorcrypt",
  name: "Collector Crypt",
  description: "RWA Pokemon cards on Solana",
  links: {
    website: "https://collectorcrypt.com/",
    twitter: "https://x.com/Collector_Crypt",
    discord: "https://discord.gg/dzYKMkQQKk",
    telegram: "https://t.me/CollectorChat",
  },
  defiLlamaId: "collector-crypt",
  tags: ["rwa", "nft-marketplace", "dapp"],
  platformToken: "CARDSccUMFKoPRZxt5vt3ksUbxEFEcnZ3H2pd3dKxYjp",
};

const marketplaceContract = {
  name: "Marketplace",
  address: "CcmRKTuZCGJBWQwMHvDYApBRvSZNHqGJXkznqpDTSQUr",
  networkId: NetworkId.solana,
};

export const marketplaceService: ServiceRaw = {
  id: `${platform.id}-marketplace`,
  name: "Marketplace",
  platformId: platform.id,
  contractsRaw: [marketplaceContract],
};

export const services: ServiceRaw[] = [marketplaceService];
