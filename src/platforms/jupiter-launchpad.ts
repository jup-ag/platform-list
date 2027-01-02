import { PlatformRaw, ServiceRaw, NetworkId } from "../types";
import { platform as jupiterPlatform } from "./jupiter-exchange";

export const platform: PlatformRaw = {
  id: "jupiter-launchpad",
  name: "Jupiter Launchpad",
  description: "Ultimate decentralised distribution stack",
  links: {
    website: "https://lfg.jup.ag/",
  },
  parentId: jupiterPlatform.id,
  tags: ["tool"],
};

const lfgContract = {
  name: "LFG",
  address: "DiSLRwcSFvtwvMWSs7ubBMvYRaYNYupa76ZSuYLe6D7j",
  networkId: NetworkId.solana,
};

const dtfContract = {
  name: "DTF",
  address: "presSVxnf9UU8jMxhgSMqaRwNiT36qeBdNeTRKjTdbj",
  networkId: NetworkId.solana,
};

export const lfgService: ServiceRaw = {
  id: `${platform.id}-lfg`,
  name: "LFG",
  platformId: platform.id,
  contractsRaw: [lfgContract],
  description:
    "Token launch platform enabling new projects to raise capital through community-driven fair launches.",
};

export const dtfService: ServiceRaw = {
  id: `${platform.id}-dtf`,
  name: "DTF",
  platformId: platform.id,
  contractsRaw: [dtfContract],
  description:
    "Direct Token Financing presale system enabling projects to distribute tokens directly to community members.",
};

const dtfPresaleContract = {
  name: "DTF Presale",
  address: "wtfdJKwQG9A4ayuouBEip6Hoi1DcsAAHVxeHmG5HG7E",
  networkId: NetworkId.solana,
};

export const dtfPresaleService: ServiceRaw = {
  id: `${platform.id}-dtf-presale`,
  name: "DTF Presale",
  platformId: platform.id,
  contractsRaw: [dtfPresaleContract],
};

export const services: ServiceRaw[] = [
  lfgService,
  dtfService,
  dtfPresaleService,
];
