import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBenchViseProps } from "./validate"

const shape = {
  jawWidth: positive.default(100),
  jawHeight: positive.default(30),
  jawOpening: positive.default(120),
  bodyLength: positive.default(250),
  bodyWidth: positive.default(120),
  bodyHeight: positive.default(100),
  swivelBaseDiameter: positive.default(160),
  mounts: z.number().int().min(2).max(6).default(3),
  mountBoltCircle: positive.default(130),
  mountSlotWidth: positive.default(10),
  mountSlotLength: positive.default(20),
  leadscrewDiameter: positive.default(20),
}

export const benchViseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBenchViseProps)

export const benchViseModelDefinitionSchema = z
  .object({ fn: z.literal("benchvise"), ...shape })
  .strict()
  .superRefine(validateBenchViseProps)

export type BenchViseModelPropsInput = z.input<typeof benchViseModelPropsSchema>
export type BenchViseModelProps = z.output<typeof benchViseModelPropsSchema>
export type BenchViseModelDefinition = z.output<
  typeof benchViseModelDefinitionSchema
>
