import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateToolChangeGripperProps } from "./validate"

const shape = {
  jawSpan: positive.default(65),
  overallHeight: positive.default(50),
  plateThickness: positive.default(10),
  seatInnerDiameter: positive.default(63),
  wrapAngle: z.number().gt(0).max(240).default(180),
  grooveWidth: positive.default(5),
  grooveDepth: positive.default(3),
  mounts: z.number().int().min(2).max(6).default(2),
  mountHoleDiameter: positive.default(6.6),
  mountPitch: positive.default(30),
}

export const toolChangeGripperModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateToolChangeGripperProps)

export const toolChangeGripperModelDefinitionSchema = z
  .object({ fn: z.literal("toolchangegripper"), ...shape })
  .strict()
  .superRefine(validateToolChangeGripperProps)

export type ToolChangeGripperModelPropsInput = z.input<
  typeof toolChangeGripperModelPropsSchema
>
export type ToolChangeGripperModelProps = z.output<
  typeof toolChangeGripperModelPropsSchema
>
export type ToolChangeGripperModelDefinition = z.output<
  typeof toolChangeGripperModelDefinitionSchema
>
