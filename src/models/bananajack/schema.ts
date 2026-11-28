import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBananaJackProps } from "./validate"

const shape = {
  boreDiameter: positive.default(4),
  headOuterDiameter: positive.default(8),
  overallLength: positive.default(25),
  mountThreadDiameter: positive.default(8),
  threadPitch: positive.default(0.75),
  panelMount: z.boolean().default(true),
  solderLug: z.boolean().default(true),
  axialEntry: z.boolean().default(true),
}

export const bananaJackModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBananaJackProps)

export const bananaJackModelDefinitionSchema = z
  .object({ fn: z.literal("bananajack"), ...shape })
  .strict()
  .superRefine(validateBananaJackProps)

export type BananaJackModelPropsInput = z.input<
  typeof bananaJackModelPropsSchema
>
export type BananaJackModelProps = z.output<typeof bananaJackModelPropsSchema>
export type BananaJackModelDefinition = z.output<
  typeof bananaJackModelDefinitionSchema
>
