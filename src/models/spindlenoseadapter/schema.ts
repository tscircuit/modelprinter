import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSpindleNoseAdapterProps } from "./validate"

const shape = {
  outerDiameter: positive.default(120),
  thickness: positive.default(25),
  pilotDiameter: positive.default(60),
  pilotHeight: positive.default(5),
  boreDiameter: positive.default(20),
  holes: z.number().int().min(2).max(12).default(6),
  holeDiameter: positive.default(8.5),
  boltCircleDiameter: positive.default(90),
  driveKeys: z.number().int().min(1).max(6).default(3),
  keyWidth: positive.default(10),
  keyDepth: positive.default(5),
  keyRadius: positive.default(50),
  holeClockAngle: z.number().min(0).max(360).default(30),
  keyClockAngle: z.number().min(0).max(360).default(0),
}

export const spindleNoseAdapterModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSpindleNoseAdapterProps)

export const spindleNoseAdapterModelDefinitionSchema = z
  .object({ fn: z.literal("spindlenoseadapter"), ...shape })
  .strict()
  .superRefine(validateSpindleNoseAdapterProps)

export type SpindleNoseAdapterModelPropsInput = z.input<
  typeof spindleNoseAdapterModelPropsSchema
>
export type SpindleNoseAdapterModelProps = z.output<
  typeof spindleNoseAdapterModelPropsSchema
>
export type SpindleNoseAdapterModelDefinition = z.output<
  typeof spindleNoseAdapterModelDefinitionSchema
>
