import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFrictionDiscBrakeProps } from "./validate"

const shape = {
  discDiameter: positive.default(100),
  thickness: positive.default(5),
  caliperWidth: positive.default(55),
  holePitch: positive.default(40),
  holeDiameter: positive.default(6),
  rotorBoltPcd: positive.default(50),
  rotorHoles: z.number().int().min(3).max(8).default(4),
  caliperMount: z.boolean().default(true),
}

export const frictionDiscBrakeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFrictionDiscBrakeProps)

export const frictionDiscBrakeModelDefinitionSchema = z
  .object({ fn: z.literal("frictiondiscbrake"), ...shape })
  .strict()
  .superRefine(validateFrictionDiscBrakeProps)

export type FrictionDiscBrakeModelPropsInput = z.input<
  typeof frictionDiscBrakeModelPropsSchema
>
export type FrictionDiscBrakeModelProps = z.output<
  typeof frictionDiscBrakeModelPropsSchema
>
export type FrictionDiscBrakeModelDefinition = z.output<
  typeof frictionDiscBrakeModelDefinitionSchema
>
