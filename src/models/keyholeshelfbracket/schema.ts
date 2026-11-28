import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateKeyholeShelfBracketProps } from "./validate"

const shape = {
  length: positive.default(300),
  height: positive.default(150),
  thickness: positive.default(3),
  edgeFlangeWidth: positive.default(15),
  hooks: z.number().int().min(2).max(8).default(3),
  hookPitch: positive.default(25),
  hookWidth: positive.default(7.5),
  hookHeight: positive.default(8),
  hookDepth: positive.default(10),
  throatWidth: positive.default(3),
}

export const keyholeShelfBracketModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateKeyholeShelfBracketProps)

export const keyholeShelfBracketModelDefinitionSchema = z
  .object({ fn: z.literal("keyholeshelfbracket"), ...shape })
  .strict()
  .superRefine(validateKeyholeShelfBracketProps)

export type KeyholeShelfBracketModelPropsInput = z.input<
  typeof keyholeShelfBracketModelPropsSchema
>
export type KeyholeShelfBracketModelProps = z.output<
  typeof keyholeShelfBracketModelPropsSchema
>
export type KeyholeShelfBracketModelDefinition = z.output<
  typeof keyholeShelfBracketModelDefinitionSchema
>
