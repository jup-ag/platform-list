import { PlatformRaw, ServiceRaw, NetworkId } from "../types";

export const platform: PlatformRaw = {
  id: "holosol",
  name: "Holosol",
  description:
    "Holosol provides sovereign Solana and multi-chain RPC infrastructure with native HTTP 402 (x402 v2) pay-per-call settlement, on-chain Token-2022 payment specifications (HX402), and escrow-backed streaming endpoints.",
  links: {
    website: "https://holosol.xyz/",
    twitter: "https://x.com/staccoverflow",
    github: "https://github.com/staccDOTsol/holosol-iaas",
  },
  tokens: ["CbVwNM5WuBhrGbZTc1Yfxy8Ec2r85trYznuZe4uJb24D"],
  tags: ["infrastructure", "payments", "tool", "ai"],
  addedAt: 1797120000000,
};

const x402SettlementContract = {
  name: "Doublemint x402 Settlement",
  address: "HKiSnPXaozmjKS3LavS4ic6w5JghC15gQKX7RYAwC24V",
  networkId: NetworkId.solana,
};

const holoEscrowContract = {
  name: "Holosol Escrow",
  address: "4GMGc9aorW8GAWhAY3GrskuEX5PWnxwka9XGvYvz8Fvj",
  networkId: NetworkId.solana,
};

const canonicalWrapContract = {
  name: "Canonical Wrap",
  address: "Fwd8W2RJ3ptGutucK1aTUYfe8iXj37WtjQBzUx7awF9K",
  networkId: NetworkId.solana,
};

export const x402Service: ServiceRaw = {
  id: `${platform.id}-x402`,
  name: "x402 Settlement",
  platformId: platform.id,
  contractsRaw: [
    x402SettlementContract,
    holoEscrowContract,
    canonicalWrapContract,
  ],
  link: "https://holosol.xyz/",
  description:
    "On-chain x402 v2 payment specification, receipt settlement, escrow metering, and canonical wrap programs powering Holosol SuperRPC.",
};

export const services: ServiceRaw[] = [x402Service];
export default services;
