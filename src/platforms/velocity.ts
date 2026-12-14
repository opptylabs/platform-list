import { PlatformRaw, ContractRaw } from "../types";

export const platform: PlatformRaw = {
  id: "velocity",
  name: "Velocity",
  description:
    "Velocity brings on-chain, cross-margined perpetual futures and a money market to Solana, where one collateral balance backs positions and is lent to borrowers.",
  tags: ["perpetuals", "lending"],
  links: {
    website: "https://velocity.exchange/",
    discord: "https://discord.com/invite/95kByNnDy5",
    twitter: "https://x.com/VelocityDEX",
    github: "https://github.com/velocity-exchange",
    documentation: "https://docs.velocity.exchange/",
  },
  addedAt: 1790319958000,
};

export const contracts: ContractRaw[] = [
  { name: "Velocity", address: "vELoC1audYbSYVRXn1vPaV8Axoa9oU6BYmNGZZBDZ1P" },
  {
    name: "Jit Proxy",
    address: "J1TPRoXCtGuMcWiWFE6RB9eZU8U35PBMETCwNQLCNPhQ",
  },
];
