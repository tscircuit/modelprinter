import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCoilCradleProps } from "./validate"

const shape = {
  width: positive.default(200),
  length: positive.default(300),
  height: positive.default(80),
  rails: z.number().int().min(2).max(4).default(2),
  railWidth: positive.default(30),
  railHeight: positive.default(20),
  wedgeAngle: z.number().gt(0).max(75).default(45),
  wedgeThickness: positive.default(30),
  mounts: z.number().int().min(2).max(8).default(4),
  mountHoleDiameter: positive.default(8.5),
  mountPitchX: positive.default(260),
  mountPitchY: positive.default(160),
}

export const coilCradleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCoilCradleProps)

export const coilCradleModelDefinitionSchema = z
  .object({ fn: z.literal("coilcradle"), ...shape })
  .strict()
  .superRefine(validateCoilCradleProps)

export type CoilCradleModelPropsInput = z.input<
  typeof coilCradleModelPropsSchema
>
export type CoilCradleModelProps = z.output<typeof coilCradleModelPropsSchema>
export type CoilCradleModelDefinition = z.output<
  typeof coilCradleModelDefinitionSchema
>
