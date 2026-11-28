import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRackPunchDeckProps } from "./validate"

const shape = {
  width: positive.default(900),
  depth: positive.default(600),
  sheetThickness: positive.default(2),
  overallHeight: positive.default(40),
  punchHoleDiameter: positive.default(8),
  holePitchX: positive.default(20),
  holePitchY: positive.default(20),
  edgeMargin: positive.default(10),
  ribs: z.number().int().min(1).max(8).default(3),
  ribHeight: positive.default(30),
  ribWidth: positive.default(20),
  ribPitch: positive.default(300),
  waterfallLip: positive.default(40),
}

export const rackPunchDeckModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRackPunchDeckProps)

export const rackPunchDeckModelDefinitionSchema = z
  .object({ fn: z.literal("rackpunchdeck"), ...shape })
  .strict()
  .superRefine(validateRackPunchDeckProps)

export type RackPunchDeckModelPropsInput = z.input<
  typeof rackPunchDeckModelPropsSchema
>
export type RackPunchDeckModelProps = z.output<
  typeof rackPunchDeckModelPropsSchema
>
export type RackPunchDeckModelDefinition = z.output<
  typeof rackPunchDeckModelDefinitionSchema
>
