import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateShoulderBoltProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "iso7379"]).default("custom"),
  threadDiameter: positive.default(5),
  shoulderDiameter: positive.default(6),
  shoulderLength: positive.default(15),
  threadLength: positive.default(5),
  headOuterDiameter: positive.default(10),
  headHeight: positive.default(4),
  driveStyle: z.enum(["hexsocket", "torx", "slotted"]).default("hexsocket"),
  socketAcrossFlats: positive.default(3),
  socketDepth: positive.default(2.5),
}

export const shoulderBoltModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateShoulderBoltProps)

export const shoulderBoltModelDefinitionSchema = z
  .object({ fn: z.literal("shoulderbolt"), ...shape })
  .strict()
  .superRefine(validateShoulderBoltProps)

export type ShoulderBoltModelPropsInput = z.input<
  typeof shoulderBoltModelPropsSchema
>
export type ShoulderBoltModelProps = z.output<
  typeof shoulderBoltModelPropsSchema
>
export type ShoulderBoltModelDefinition = z.output<
  typeof shoulderBoltModelDefinitionSchema
>
