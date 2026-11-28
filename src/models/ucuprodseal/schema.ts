import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateUCupRodSealProps } from "./validate"

const shape = {
  innerDiameter: positive.default(12),
  outerDiameter: positive.default(20),
  height: positive.default(6),
  grooveDepth: positive.default(4),
  lipThickness: positive.default(1),
  inwardLip: z.boolean().default(true),
}

export const uCupRodSealModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateUCupRodSealProps)

export const uCupRodSealModelDefinitionSchema = z
  .object({ fn: z.literal("ucuprodseal"), ...shape })
  .strict()
  .superRefine(validateUCupRodSealProps)

export type UCupRodSealModelPropsInput = z.input<
  typeof uCupRodSealModelPropsSchema
>
export type UCupRodSealModelProps = z.output<typeof uCupRodSealModelPropsSchema>
export type UCupRodSealModelDefinition = z.output<
  typeof uCupRodSealModelDefinitionSchema
>
