import { PlatformRaw, ContractRaw } from "../types";
import { platform as jupiterPlatform } from "./jupiter-exchange";

export const platform: PlatformRaw = {
  id: "jupiter-vaults",
  name: "Jupiter Vaults",
  description:
    "Jupiter Vaults, curated vaults whose shares are valued in USD across up to eight assets.",
  links: {
    website: "https://jup.ag/earn",
    discord: "https://discord.gg/jup",
    twitter: "https://x.com/JupiterExchange",
    github: "https://github.com/jup-ag",
  },
  tags: ["vault"],
  parentId: jupiterPlatform.id,
};

export const contracts: ContractRaw[] = [
  { name: "Vaults", address: "JUPVau1tSdENvv7KCwFY6Geer1a442q9mAfmaRXm83g" },
];
