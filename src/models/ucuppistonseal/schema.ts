import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateUCupPistonSealProps } from "./validate"

const shape = {
  innerDiameter: positive.default(20),
  outerDiameter: positive.default(30),
  height: positive.default(6),
  grooveDepth: positive.default(4),
  lipThickness: positive.default(1),
  outwardLip: z.boolean().default(true),
}

export const uCupPistonSealModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateUCupPistonSealProps)

export const uCupPistonSealModelDefinitionSchema = z
  .object({ fn: z.literal("ucuppistonseal"), ...shape })
  .strict()
  .superRefine(validateUCupPistonSealProps)

export type UCupPistonSealModelPropsInput = z.input<
  typeof uCupPistonSealModelPropsSchema
>
export type UCupPistonSealModelProps = z.output<
  typeof uCupPistonSealModelPropsSchema
>
export type UCupPistonSealModelDefinition = z.output<
  typeof uCupPistonSealModelDefinitionSchema
>
