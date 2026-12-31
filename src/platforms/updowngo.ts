import { NetworkId, PlatformRaw, ServiceRaw } from "../types";

export const platform: PlatformRaw = {
  id: "updowngo",
  name: "UpDownGo",
  description:
    "UpDownGo is a perpetual futures trading app on Solana. Traders can take long or short positions on markets backed by price feeds.",
  tags: ["dapp", "trading", "defi"],
  links: {
    website: "https://updowngo.app",
    twitter: "https://x.com/updowngo_app",
  },
};

export const services: ServiceRaw[] = [
  {
    id: "updowngo-perps",
    name: "Perpetuals",
    platformId: platform.id,
    link: "https://app.updowngo.app",
    contractsRaw: [
      {
        name: "UpDownGo",
        address: "7aoTmNjT8irQ5sFwjQQ6LezDjsUFrnCXCt8ynzJVP3zV",
        networkId: NetworkId.solana,
      },
    ],
  },
];

export default services;
