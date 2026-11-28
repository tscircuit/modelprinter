import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateEyeBoltProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "din580"]).default("custom"),
  threadDiameter: positive.default(6),
  studLength: positive.default(25),
  threadCoverage: z.enum(["full", "partial"]).default("full"),
  eyeInnerDiameter: positive.default(15),
  eyeSectionDiameter: positive.default(4),
  shoulderOuterDiameter: positive.default(10),
  shoulderHeight: positive.default(3),
  eyeClosure: z.enum(["closed", "welded", "bent"]).default("closed"),
  eyeOrientationPlane: z.enum(["axial", "transverse"]).default("axial"),
}

export const eyeBoltModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateEyeBoltProps)

export const eyeBoltModelDefinitionSchema = z
  .object({ fn: z.literal("eyebolt"), ...shape })
  .strict()
  .superRefine(validateEyeBoltProps)

export type EyeBoltModelPropsInput = z.input<typeof eyeBoltModelPropsSchema>
export type EyeBoltModelProps = z.output<typeof eyeBoltModelPropsSchema>
export type EyeBoltModelDefinition = z.output<
  typeof eyeBoltModelDefinitionSchema
>
