import { PlatformRaw, ServiceRaw, NetworkId } from "../types";
export const platform: PlatformRaw = {
  id: "reflect",
  name: "Reflect",
  description: "Autonomous money designed for the stablecoin era",
  links: {
    website: "https://www.reflect.money/",
    twitter: "https://x.com/reflectmoney",
    documentation: "https://docs.reflect.money/",
  },
  tags: ["dapp", "stablecoin", "defi"],
  tokens: ["usd63SVWcKqLeyNHpmVhZGYAqfE5RHE8jwqjRA2ida2"],
};

const contract = {
  name: "USDC+ Mint",
  address: "rFLctqnUuxLmYsW5r9zNujfJx9hGpnP1csXr9PYwVgX",
  networkId: NetworkId.solana,
};

export const service: ServiceRaw = {
  id: `${platform.id}-mint`,
  name: "Stablecoins",
  platformId: platform.id,
  contractsRaw: [contract],
};

const amplifiedContract = {
  name: "RLP",
  address: "JrXLmS6aYJNJDVxdAfjNJE5wikT8ubf3TA9iL2JA9Av",
  networkId: NetworkId.solana,
};

export const amplifiedService: ServiceRaw = {
  id: `${platform.id}-amplified`,
  name: "Amplified",
  platformId: platform.id,
  contractsRaw: [amplifiedContract],
};

export const services: ServiceRaw[] = [service, amplifiedService];
