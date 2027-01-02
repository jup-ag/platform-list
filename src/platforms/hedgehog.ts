import { PlatformRaw, ServiceRaw, NetworkId } from "../types";
export const platform: PlatformRaw = {
  id: "hedgehog",
  name: "Hedgehog Markets",
  description:
    "Hedgehog Markets is a prediction markets platform for betting on real-world events and outcomes.",
  defiLlamaId: "hedgehog-markets",
  links: {
    website: "https://hedgehog.markets",
    discord: "http://discord.gg/2KusaG9wH7",
    twitter: "https://x.com/HedgehogMarket",
    github: "https://github.com/Hedgehog-Markets",
    medium: "https://hedgehogmarkets.substack.com/",
  },
  tags: ["dapp", "prediction", "defi"],
};

const ammContract = {
  name: "AMM",
  address: "Hr4whNgXr3yZsJvx3TVSwfsFgXuSEPB1xKmvgrtLhsrM",
  networkId: NetworkId.solana,
};

const swapContract = {
  name: "Swap",
  address: "2ZznCMfx2XP43zaPw9R9wKnjXWiEeEexyhdBPv3UqDtD",
  networkId: NetworkId.solana,
};

const tokensContract = {
  name: "Tokens",
  address: "D8vMVKonxkbBtAXAxBwPPWyTfon8337ARJmHvwtsF98G",
  networkId: NetworkId.solana,
};

export const governanceV1Service: ServiceRaw = {
  id: `${platform.id}-markets`,
  name: "Markets",
  platformId: platform.id,
  contractsRaw: [ammContract, swapContract, tokensContract],
};

const p2pContract = {
  name: "P2P",
  address: "P2PzLraW8YF87BxqZTZ5kgrfvzcrKGPnqUBNhqmcV9B",
  networkId: NetworkId.solana,
};

export const p2pService: ServiceRaw = {
  id: `${platform.id}-p2p`,
  name: "P2P",
  platformId: platform.id,
  contractsRaw: [p2pContract],
};

const parimutuelContract = {
  name: "Parimutuel",
  address: "PARrVs6F5egaNuz8g6pKJyU4ze3eX5xGZCFb3GLiVvu",
  networkId: NetworkId.solana,
};

export const parimutuelService: ServiceRaw = {
  id: `${platform.id}-parimutuel`,
  name: "Parimutuel",
  platformId: platform.id,
  contractsRaw: [parimutuelContract],
};

const parlayContract = {
  name: "Parlay",
  address: "PLYaNRbQs9GWyVQdcLrzPvvZu7NH4W2sneyHcEimLr7",
  networkId: NetworkId.solana,
};

export const parlayService: ServiceRaw = {
  id: `${platform.id}-parlay`,
  name: "Parlay",
  platformId: platform.id,
  contractsRaw: [parlayContract],
};

export const services: ServiceRaw[] = [
  governanceV1Service,
  p2pService,
  parimutuelService,
  parlayService,
];
