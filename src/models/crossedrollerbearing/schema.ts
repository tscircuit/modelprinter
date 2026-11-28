import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCrossedRollerBearingProps } from "./validate"

const shape = {
  innerDiameter: positive.default(50),
  outerDiameter: positive.default(80),
  width: positive.default(13),
  rows: z.number().int().min(1).max(2).default(1),
  boltPcd: positive.default(68),
  holeDiameter: positive.default(3),
  faceHoles: z.boolean().default(true),
}

export const crossedRollerBearingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCrossedRollerBearingProps)

export const crossedRollerBearingModelDefinitionSchema = z
  .object({ fn: z.literal("crossedrollerbearing"), ...shape })
  .strict()
  .superRefine(validateCrossedRollerBearingProps)

export type CrossedRollerBearingModelPropsInput = z.input<
  typeof crossedRollerBearingModelPropsSchema
>
export type CrossedRollerBearingModelProps = z.output<
  typeof crossedRollerBearingModelPropsSchema
>
export type CrossedRollerBearingModelDefinition = z.output<
  typeof crossedRollerBearingModelDefinitionSchema
>
