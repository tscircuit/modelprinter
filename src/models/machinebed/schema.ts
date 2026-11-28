import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateMachineBedProps } from "./validate"

const shape = {
  length: positive.default(600),
  width: positive.default(200),
  height: positive.default(100),
  wallThickness: positive.default(10),
  railWidth: positive.default(30),
  railHeight: positive.default(15),
  railPitch: positive.default(120),
  ribs: z.number().int().min(2).max(16).default(5),
  ribThickness: positive.default(8),
  mounts: z.number().int().min(4).max(12).default(6),
  holeDiameter: positive.default(12),
  pitchX: positive.default(250),
  pitchY: positive.default(160),
}

export const machineBedModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateMachineBedProps)

export const machineBedModelDefinitionSchema = z
  .object({ fn: z.literal("machinebed"), ...shape })
  .strict()
  .superRefine(validateMachineBedProps)

export type MachineBedModelPropsInput = z.input<
  typeof machineBedModelPropsSchema
>
export type MachineBedModelProps = z.output<typeof machineBedModelPropsSchema>
export type MachineBedModelDefinition = z.output<
  typeof machineBedModelDefinitionSchema
>
