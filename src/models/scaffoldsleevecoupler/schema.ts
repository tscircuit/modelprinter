import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateScaffoldSleeveCouplerProps } from "./validate"

const shape = {
  innerDiameter: positive.default(48.3),
  wallThickness: positive.default(4),
  length: positive.default(200),
  splitGap: positive.default(4),
  gates: z.number().int().min(2).max(4).default(2),
  gateWidth: positive.default(25),
  gatePitch: positive.default(120),
  hingePinDiameter: positive.default(8),
  clampThreadDiameter: positive.default(12),
}

export const scaffoldSleeveCouplerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateScaffoldSleeveCouplerProps)

export const scaffoldSleeveCouplerModelDefinitionSchema = z
  .object({ fn: z.literal("scaffoldsleevecoupler"), ...shape })
  .strict()
  .superRefine(validateScaffoldSleeveCouplerProps)

export type ScaffoldSleeveCouplerModelPropsInput = z.input<
  typeof scaffoldSleeveCouplerModelPropsSchema
>
export type ScaffoldSleeveCouplerModelProps = z.output<
  typeof scaffoldSleeveCouplerModelPropsSchema
>
export type ScaffoldSleeveCouplerModelDefinition = z.output<
  typeof scaffoldSleeveCouplerModelDefinitionSchema
>
