import { PlatformRaw, ServiceRaw, NetworkId } from "../types";

export const platform: PlatformRaw = {
  id: "torosol",
  name: "toroSOL",
  description:
    "toroSOL is a 100% SOL-backed Token-2022 Liquid Staking Token running on the unmodified Sanctum SPL Stake Pool, combining native Solana validator staking with epoch-scheduled transfer-fee burn mechanics that raise SOL-per-token NAV.",
  links: {
    website: "https://torosol.fun/",
    twitter: "https://x.com/staccoverflow",
    github: "https://github.com/staccDOTsol/torosol",
  },
  tokens: ["Gmd2K22WVRjhMH7eFfAWNa2y782zKSgHcgd8Gd457Mzt"],
  tags: ["lst", "defi", "dapp"],
  addedAt: 1797120000000,
};

const protocolContract = {
  name: "Toro Protocol",
  address: "toroWtvp7DNVwSBp3RiYf3g8yydrmRUgmmvfHkwBbqG",
  networkId: NetworkId.solana,
};

const protocolV3Contract = {
  name: "Toro Protocol v3",
  address: "62sN5ruWpmEssLxmfwgvEPpsE9oAcUAhJgtWeDdNahHP",
  networkId: NetworkId.solana,
};

export const protocolService: ServiceRaw = {
  id: `${platform.id}-protocol`,
  name: "Toro Protocol",
  platformId: platform.id,
  contractsRaw: [protocolContract, protocolV3Contract],
  link: "https://torosol.fun/",
  description:
    "Token-2022 appreciating LST launchpad, fee-burn crank, and protocol-owned liquidity engine backing toroSOL.",
};

export const services: ServiceRaw[] = [protocolService];
export default services;
