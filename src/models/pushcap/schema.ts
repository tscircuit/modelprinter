import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushCapProps } from "./validate"

const shape = {
  shaftDiameter: positive.default(4),
  rootInnerDiameter: positive.default(8),
  outerDiameter: positive.default(10),
  height: positive.default(6),
  wallThickness: positive.default(0.6),
  teeth: z.number().int().min(3).max(16).default(8),
  toothLength: positive.default(2.2),
  toothAngle: z.number().gt(0).max(60).default(20),
  closedCap: z.boolean().default(true),
}

export const pushCapModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushCapProps)

export const pushCapModelDefinitionSchema = z
  .object({ fn: z.literal("pushcap"), ...shape })
  .strict()
  .superRefine(validatePushCapProps)

export type PushCapModelPropsInput = z.input<typeof pushCapModelPropsSchema>
export type PushCapModelProps = z.output<typeof pushCapModelPropsSchema>
export type PushCapModelDefinition = z.output<
  typeof pushCapModelDefinitionSchema
>
