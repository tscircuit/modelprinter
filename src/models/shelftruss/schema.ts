import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateShelfTrussProps } from "./validate"

const shape = {
  length: positive.default(900),
  height: positive.default(75),
  wireDiameter: positive.default(6),
  webPitch: positive.default(100),
  endTabs: z.number().int().min(2).max(4).default(2),
  tabWidth: positive.default(20),
  tabLength: positive.default(30),
  holeDiameter: positive.default(6.6),
}

export const shelfTrussModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateShelfTrussProps)

export const shelfTrussModelDefinitionSchema = z
  .object({ fn: z.literal("shelftruss"), ...shape })
  .strict()
  .superRefine(validateShelfTrussProps)

export type ShelfTrussModelPropsInput = z.input<
  typeof shelfTrussModelPropsSchema
>
export type ShelfTrussModelProps = z.output<typeof shelfTrussModelPropsSchema>
export type ShelfTrussModelDefinition = z.output<
  typeof shelfTrussModelDefinitionSchema
>
