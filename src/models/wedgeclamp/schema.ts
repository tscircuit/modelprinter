import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWedgeClampProps } from "./validate"

const shape = {
  length: positive.default(60),
  width: positive.default(40),
  height: positive.default(20),
  jawTravel: positive.default(5),
  wedgeAngle: z.number().gt(0).max(45).default(15),
  jawWidth: positive.default(15),
  jawHeight: positive.default(15),
  driveThreadDiameter: positive.default(6),
  mounts: z.number().int().min(2).max(6).default(2),
  holeDiameter: positive.default(6.6),
  mountPitch: positive.default(40),
}

export const wedgeClampModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWedgeClampProps)

export const wedgeClampModelDefinitionSchema = z
  .object({ fn: z.literal("wedgeclamp"), ...shape })
  .strict()
  .superRefine(validateWedgeClampProps)

export type WedgeClampModelPropsInput = z.input<
  typeof wedgeClampModelPropsSchema
>
export type WedgeClampModelProps = z.output<typeof wedgeClampModelPropsSchema>
export type WedgeClampModelDefinition = z.output<
  typeof wedgeClampModelDefinitionSchema
>
