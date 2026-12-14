import { PlatformRaw, ContractRaw } from "../types";

export const platform: PlatformRaw = {
  id: "leaps-finance",
  name: "Leaps Finance",
  description: "Leaps Finance is a Solana DeFi options protocol.",
  tags: ["perpetuals"],
  links: {
    website: "https://www.leaps.finance/",
    twitter: "https://x.com/leaps_finance",
    telegram: "https://t.me/leaps_finance",
    documentation: "https://devdocs.leaps.finance/",
  },
  addedAt: 1789689600000,
};

export const contracts: ContractRaw[] = [
  { name: "Options", address: "34KB5Vft9tBhxt5R7svx3YdDTFKNDLA61j5pwSgaTD8t" },
];
