import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateToolTurretDiscProps } from "./validate"

const shape = {
  outerDiameter: positive.default(200),
  thickness: positive.default(40),
  pockets: z.number().int().min(3).max(16).default(6),
  pocketWidth: positive.default(20),
  pocketHeight: positive.default(20),
  pocketDepth: positive.default(25),
  boreDiameter: positive.default(40),
  keywayWidth: positive.default(12),
  keywayDepth: positive.default(3),
  holes: z.number().int().min(3).max(12).default(4),
  holeDiameter: positive.default(9),
  boltCircleDiameter: positive.default(70),
  clockAngle: z.number().min(0).max(360).default(0),
}

export const toolTurretDiscModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateToolTurretDiscProps)

export const toolTurretDiscModelDefinitionSchema = z
  .object({ fn: z.literal("toolturretdisc"), ...shape })
  .strict()
  .superRefine(validateToolTurretDiscProps)

export type ToolTurretDiscModelPropsInput = z.input<
  typeof toolTurretDiscModelPropsSchema
>
export type ToolTurretDiscModelProps = z.output<
  typeof toolTurretDiscModelPropsSchema
>
export type ToolTurretDiscModelDefinition = z.output<
  typeof toolTurretDiscModelDefinitionSchema
>
