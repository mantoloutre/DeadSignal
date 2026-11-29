export type ItemType = "tool" | "consumable" | "key";

export interface Item {
  readonly name: string;
  readonly type: ItemType;
  readonly description: string;
}

export const ITEMS = {
  crowbar: {
    name: "Crowbar",
    type: "tool",
    description: "A simple fine looking and sturdy red crowbar.",
  },
  flare: {
    name: "Flare",
    type: "consumable",
    description:
      "emit a blinding red light and intense heat for a short amount of time.",
  },
  encryption_key: {
    name: "military encryption key",
    type: "tool",
    description: "a USB key found on the technician.",
  },
  winter_gloves: {
    name: "Winter Gloves",
    type: "tool",
    description: "a warm pair of gloves, be careful to not burn them.",
  },
  truck_insurance_papers: {
    name: "The truck insurance Paper",
    type: "consumable",
    description: "i mean... its the truck's insurance papers..",
  },
  duct_tape: {
    name: "roll of duct tape",
    type: "consumable",
    description: "a roll of heavy duty duct tape",
  },
  adjustable_wrench: {
    name: "adjustable wrench",
    type: "tool",
    description: "an adjustable wrench",
  },
  insulated_wirecutter: {
    name: "insulated Wirecutter",
    type: "tool",
    description:
      "a pair of insulated wire cutter. protects from electricity when using with breaker box",
  },
  keller_keycard: {
    name: "Keller's keycard",
    type: "tool",
    description:
      "the the access keycard you took from Keller's body. The QG never mentioned a keycard?",
  },
  keller_credential: {
    name: "Keller's credentials",
    type: "tool",
    description:
      "A little usb key that serves as login for the main console and the relay's console",
  },
  robot_memory_module: {
    name: "Robot's memory module",
    type: "tool",
    description:
      "its the memory module, you can check the log at a functioning console.",
  },
  dsp_board: {
    name: "dsp_board",
    description: "the dsp board needed to repair the relay station B-02", //todo dont say that in description?
    type: "consumable",
  },
  breaker_fuse: {
    name: "beaker fuse",
    description: "a fuse for a breaker panel",
    type: "consumable",
  },
} as const satisfies Record<string, Item>;
// exporting the type
export type ItemId = keyof typeof ITEMS;
