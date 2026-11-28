import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateVacuumFixturePlateProps } from "./validate"

const shape = {
  length: positive.default(200),
  width: positive.default(150),
  thickness: positive.default(20),
  grooveWidth: positive.default(3),
  grooveDepth: positive.default(2),
  gridPitch: positive.default(25),
  edgeMargin: positive.default(25),
  portBsppNominal: positive.default(3.175),
  mounts: z.number().int().min(2).max(12).default(4),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(180),
  pitchY: positive.default(130),
}

export const vacuumFixturePlateModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateVacuumFixturePlateProps)

export const vacuumFixturePlateModelDefinitionSchema = z
  .object({ fn: z.literal("vacuumfixtureplate"), ...shape })
  .strict()
  .superRefine(validateVacuumFixturePlateProps)

export type VacuumFixturePlateModelPropsInput = z.input<
  typeof vacuumFixturePlateModelPropsSchema
>
export type VacuumFixturePlateModelProps = z.output<
  typeof vacuumFixturePlateModelPropsSchema
>
export type VacuumFixturePlateModelDefinition = z.output<
  typeof vacuumFixturePlateModelDefinitionSchema
>
