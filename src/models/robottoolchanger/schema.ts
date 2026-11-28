import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRobotToolChangerProps } from "./validate"

const shape = {
  outerDiameter: positive.default(80),
  height: positive.default(40),
  pilotDiameter: positive.default(30),
  pilotLength: positive.default(5),
  baseHoles: z.number().int().min(3).max(8).default(4),
  holeDiameter: positive.default(6.6),
  boltCircleDiameter: positive.default(60),
  ballPockets: z.number().int().min(3).max(12).default(6),
  ballDiameter: positive.default(6),
  ballCircleDiameter: positive.default(50),
  socketDepth: positive.default(15),
  lockStroke: positive.default(3),
  ballClockAngle: z.number().min(0).max(360).default(0),
  mountClockAngle: z.number().min(0).max(360).default(45),
}

export const robotToolChangerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRobotToolChangerProps)

export const robotToolChangerModelDefinitionSchema = z
  .object({ fn: z.literal("robottoolchanger"), ...shape })
  .strict()
  .superRefine(validateRobotToolChangerProps)

export type RobotToolChangerModelPropsInput = z.input<
  typeof robotToolChangerModelPropsSchema
>
export type RobotToolChangerModelProps = z.output<
  typeof robotToolChangerModelPropsSchema
>
export type RobotToolChangerModelDefinition = z.output<
  typeof robotToolChangerModelDefinitionSchema
>
