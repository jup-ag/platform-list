import { PlatformRaw, ServiceRaw, NetworkId } from "../types";

export const platform: PlatformRaw = {
  id: "sat-rush",
  name: "Sat Rush",
  description:
    "Sat Rush is a Bitcoin mining game on Solana. Each round, players place USDC on some of 21 blocks; the winning block is paid in Bitcoin, claimed as cbBTC, and every miner in the round earns RUSH. RUSH stakers earn cbBTC from a share of protocol fees.",
  defiLlamaId: "sat-rush",
  links: {
    website: "https://satrush.io/",
    twitter: "https://x.com/SatRush",
    telegram: "https://t.me/satrushio",
    documentation: "https://satrush.io/docs/",
  },
  platformToken: "SATqS9DYpLQsM2z51P4QCoqJRHa5wboV4qjJerJRUSH",
  tags: ["gaming", "dapp", "bitcoin"],
  addedAt: 1796688000000,
};

const gameContract = {
  name: "Game",
  address: "satRushGBRY2vgapeTAkoxz26vL2cYqyPi6CnBj7Tco",
  networkId: NetworkId.solana,
};

const stakingContract = {
  name: "Staking",
  address: "SaTsTaKpGdTfUEPSSwyYgLKkfnZu8uL3D1DbLXshdb7",
  networkId: NetworkId.solana,
};

export const gameService: ServiceRaw = {
  id: `${platform.id}-game`,
  name: "Game",
  platformId: platform.id,
  contractsRaw: [gameContract],
  link: "https://satrush.io/",
  description:
    "Mining rounds, the autominer, and the Sats and RUSH vaults that hold a miner's winnings until claimed.",
};

export const stakingService: ServiceRaw = {
  id: `${platform.id}-staking`,
  name: "Staking",
  platformId: platform.id,
  contractsRaw: [stakingContract],
  link: "https://satrush.io/stake",
  description: "RUSH staking pool that streams cbBTC rewards to stakers.",
};

export const services: ServiceRaw[] = [gameService, stakingService];
