import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateInlineWaterFilterProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  canisterOuterDiameter: positive.default(35),
  overallLength: positive.default(100),
  ends: z
    .tuple([z.enum(["barb", "pushfit"]), z.enum(["barb", "pushfit"])])
    .default(["barb", "barb"]),
  housingConstruction: z
    .enum(["weldedcaps", "threadedbowl", "molded"])
    .default("weldedcaps"),
  elementTopology: z
    .enum(["radialcartridge", " axialdisc", "radialscreen", "pleated"])
    .default("radialcartridge"),
  barbOuterDiameter: positive.default(7),
  endCapLength: positive.default(10),
}

export const inlineWaterFilterModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateInlineWaterFilterProps)

export const inlineWaterFilterModelDefinitionSchema = z
  .object({ fn: z.literal("inlinewaterfilter"), ...shape })
  .strict()
  .superRefine(validateInlineWaterFilterProps)

export type InlineWaterFilterModelPropsInput = z.input<
  typeof inlineWaterFilterModelPropsSchema
>
export type InlineWaterFilterModelProps = z.output<
  typeof inlineWaterFilterModelPropsSchema
>
export type InlineWaterFilterModelDefinition = z.output<
  typeof inlineWaterFilterModelDefinitionSchema
>
