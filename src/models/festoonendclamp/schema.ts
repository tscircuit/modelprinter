import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFestoonEndClampProps } from "./validate"

const shape = {
  trackWidth: positive.default(40),
  trackHeight: positive.default(30),
  clipWallThickness: positive.default(4),
  overallWidth: positive.default(100),
  overallHeight: positive.default(90),
  cableWindowWidth: positive.default(60),
  saddleRadius: positive.default(30),
  clamps: z.number().int().min(1).max(4).default(2),
  clampThreadDiameter: positive.default(6),
  clampPitch: positive.default(40),
  mountThreadDiameter: positive.default(8),
}

export const festoonEndClampModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFestoonEndClampProps)

export const festoonEndClampModelDefinitionSchema = z
  .object({ fn: z.literal("festoonendclamp"), ...shape })
  .strict()
  .superRefine(validateFestoonEndClampProps)

export type FestoonEndClampModelPropsInput = z.input<
  typeof festoonEndClampModelPropsSchema
>
export type FestoonEndClampModelProps = z.output<
  typeof festoonEndClampModelPropsSchema
>
export type FestoonEndClampModelDefinition = z.output<
  typeof festoonEndClampModelDefinitionSchema
>
