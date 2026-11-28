import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSpindleCartridgeProps } from "./validate"

const shape = {
  bodyOuterDiameter: positive.default(80),
  length: positive.default(180),
  flangeOuterDiameter: positive.default(120),
  flangeThickness: positive.default(12),
  rearPilotDiameter: positive.default(60),
  pilotLength: positive.default(10),
  holes: z.number().int().min(3).max(12).default(4),
  holeDiameter: positive.default(9),
  boltCircleDiameter: positive.default(100),
  noseDiameter: positive.default(40),
  noseLength: positive.default(30),
  axisBoreDiameter: positive.default(20),
}

export const spindleCartridgeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSpindleCartridgeProps)

export const spindleCartridgeModelDefinitionSchema = z
  .object({ fn: z.literal("spindlecartridge"), ...shape })
  .strict()
  .superRefine(validateSpindleCartridgeProps)

export type SpindleCartridgeModelPropsInput = z.input<
  typeof spindleCartridgeModelPropsSchema
>
export type SpindleCartridgeModelProps = z.output<
  typeof spindleCartridgeModelPropsSchema
>
export type SpindleCartridgeModelDefinition = z.output<
  typeof spindleCartridgeModelDefinitionSchema
>
