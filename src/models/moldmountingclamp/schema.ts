import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateMoldMountingClampProps } from "./validate"

const shape = {
  length: positive.default(100),
  width: positive.default(50),
  height: positive.default(45),
  hookLength: positive.default(20),
  hookDrop: positive.default(10),
  pivotDiameter: positive.default(12),
  wedgeAngle: z.number().gt(0).max(45).default(12),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(8.5),
  pitchX: positive.default(80),
  pitchY: positive.default(30),
  wedgeLength: positive.default(40),
  wedgeWidth: positive.default(20),
  driveThreadDiameter: positive.default(12),
}

export const moldMountingClampModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateMoldMountingClampProps)

export const moldMountingClampModelDefinitionSchema = z
  .object({ fn: z.literal("moldmountingclamp"), ...shape })
  .strict()
  .superRefine(validateMoldMountingClampProps)

export type MoldMountingClampModelPropsInput = z.input<
  typeof moldMountingClampModelPropsSchema
>
export type MoldMountingClampModelProps = z.output<
  typeof moldMountingClampModelPropsSchema
>
export type MoldMountingClampModelDefinition = z.output<
  typeof moldMountingClampModelDefinitionSchema
>
