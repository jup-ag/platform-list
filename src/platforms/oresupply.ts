import { PlatformRaw, ServiceRaw, NetworkId } from "../types";
export const platform: PlatformRaw = {
  id: "oresupply",
  name: "ORE",
  description:
    "ORE is a cryptocurrency mining protocol and token on the Solana blockchain.",
  defiLlamaId: "ore-protocol",
  tags: ["tool"],
  links: {
    website: "https://ore.com/",
    discord: "https://discord.ore.com",
    twitter: "https://x.com/ore",
    github: "https://github.com/regolith-labs/ore",
    documentation: "https://ore.com/mine",
  },
  platformToken: "oreoU2P8bN6jkk3jbaiVxYnG1dCXcYxwhwyK9jSybcp",
};

const contract = {
  name: "Mining",
  address: "poo1sKMYsZtDDS7og73L68etJQYyn6KXhXTLz1hizJc",
  networkId: NetworkId.solana,
};

const legacyStakingContract = {
  name: "V1",
  address: "BoostzzkNfCA9D1qNuN5xZxB5ErbK4zQuBeTHGDpXT1",
  networkId: NetworkId.solana,
};

const v2Contract = {
  name: "V2",
  address: "oreV2ZymfyeXgNgBdqMkumTqqAprVqgBWQfoYkrtKWQ",
  networkId: NetworkId.solana,
};

const v3Contract = {
  name: "V3",
  address: "oreV3EG1i9BEgiAJ8b177Z2S2rMarzak4NMv1kULvWv",
  networkId: NetworkId.solana,
};

export const service: ServiceRaw = {
  id: `${platform.id}-mining`,
  name: "Mining",
  platformId: platform.id,
  contractsRaw: [contract],
  description:
    "Proof-of-work mining pools allowing users to contribute hash power and earn ORE token rewards.",
};

export const v1Service: ServiceRaw = {
  id: `${platform.id}-v1`,
  name: "V1",
  platformId: platform.id,
  contractsRaw: [legacyStakingContract],
};

export const v2Service: ServiceRaw = {
  id: `${platform.id}-v2`,
  name: "V2",
  platformId: platform.id,
  contractsRaw: [v2Contract],
};

export const v3Service: ServiceRaw = {
  id: `${platform.id}-v3`,
  name: "V3",
  platformId: platform.id,
  contractsRaw: [v3Contract],
};

const stakingContract = {
  name: "Staking",
  address: "STkEAu2cEyQp5ktgUauRVq8es6mEP2w6ixw4NEd5tDJ",
  networkId: NetworkId.solana,
};

export const stakingService: ServiceRaw = {
  id: `${platform.id}-staking`,
  name: "Staking",
  platformId: platform.id,
  contractsRaw: [stakingContract],
};

const stakingV2Contract = {
  name: "Staking V2",
  address: "stakecNP3FpiExZPCgZfqRgumVzi6dNqnfrjwXyTgeH",
  networkId: NetworkId.solana,
};

export const stakingV2Service: ServiceRaw = {
  id: `${platform.id}-staking-v2`,
  name: "Staking V2",
  platformId: platform.id,
  contractsRaw: [stakingV2Contract],
};

export const services: ServiceRaw[] = [
  service,
  v1Service,
  v2Service,
  v3Service,
  stakingService,
  stakingV2Service,
];
