import { PlatformRaw, ServiceRaw, NetworkId } from "../types";
export const platform: PlatformRaw = {
  id: "solsea",
  name: "Solsea",
  isDeprecated: true,
  deprecatedAt: 1764317338000,
  links: {
    website: "https://solsea.io/",
    twitter: "https://x.com/SolSeaNFT",
  },
  tags: ["nft-marketplace"],
};

export const contract = {
  name: "Marketplace",
  address: "617jbWo616ggkDxvW1Le8pV38XLbVSyWY8ae6QUmGBAU",
  networkId: NetworkId.solana,
};

export const solanaStakingService: ServiceRaw = {
  id: `${platform.id}-marketplace`,
  name: "Marketplace",
  platformId: platform.id,
  contractsRaw: [contract],
};

export const services: ServiceRaw[] = [solanaStakingService];
