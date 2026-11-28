import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePullSolenoidProps } from "./validate"

const shape = {
  width: positive.default(25),
  height: positive.default(25),
  length: positive.default(50),
  plungerDiameter: positive.default(10),
  stroke: positive.default(10),
  holePitch: positive.default(30),
  threadDiameter: positive.default(3),
  eyeBoreDiameter: positive.default(4),
  sideHoles: z.number().int().min(2).max(4).default(2),
}

export const pullSolenoidModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePullSolenoidProps)

export const pullSolenoidModelDefinitionSchema = z
  .object({ fn: z.literal("pullsolenoid"), ...shape })
  .strict()
  .superRefine(validatePullSolenoidProps)

export type PullSolenoidModelPropsInput = z.input<
  typeof pullSolenoidModelPropsSchema
>
export type PullSolenoidModelProps = z.output<
  typeof pullSolenoidModelPropsSchema
>
export type PullSolenoidModelDefinition = z.output<
  typeof pullSolenoidModelDefinitionSchema
>
