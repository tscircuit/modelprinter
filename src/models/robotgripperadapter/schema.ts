import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRobotGripperAdapterProps } from "./validate"

const shape = {
  width: positive.default(80),
  height: positive.default(60),
  baseDiameter: positive.default(80),
  baseThickness: positive.default(10),
  basePilotDiameter: positive.default(31.5),
  pilotHeight: positive.default(4),
  baseBoltCircleDiameter: positive.default(50),
  baseHoles: z.number().int().min(3).max(8).default(4),
  baseHoleDiameter: positive.default(6.6),
  forkGap: positive.default(30),
  earThickness: positive.default(8),
  earHoles: z.number().int().min(1).max(4).default(2),
  earBoreDiameter: positive.default(5.5),
  earHolePitch: positive.default(40),
}

export const robotGripperAdapterModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRobotGripperAdapterProps)

export const robotGripperAdapterModelDefinitionSchema = z
  .object({ fn: z.literal("robotgripperadapter"), ...shape })
  .strict()
  .superRefine(validateRobotGripperAdapterProps)

export type RobotGripperAdapterModelPropsInput = z.input<
  typeof robotGripperAdapterModelPropsSchema
>
export type RobotGripperAdapterModelProps = z.output<
  typeof robotGripperAdapterModelPropsSchema
>
export type RobotGripperAdapterModelDefinition = z.output<
  typeof robotGripperAdapterModelDefinitionSchema
>
