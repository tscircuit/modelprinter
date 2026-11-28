import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateMachineViseProps } from "./validate"

const shape = {
  jawWidth: positive.default(100),
  jawHeight: positive.default(30),
  jawOpening: positive.default(100),
  bodyLength: positive.default(250),
  bodyWidth: positive.default(120),
  overallHeight: positive.default(80),
  mountSlots: z.number().int().min(2).max(8).default(4),
  slotWidth: positive.default(10),
  slotLength: positive.default(25),
  mountPitchX: positive.default(190),
  mountPitchY: positive.default(100),
}

export const machineViseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateMachineViseProps)

export const machineViseModelDefinitionSchema = z
  .object({ fn: z.literal("machinevise"), ...shape })
  .strict()
  .superRefine(validateMachineViseProps)

export type MachineViseModelPropsInput = z.input<
  typeof machineViseModelPropsSchema
>
export type MachineViseModelProps = z.output<typeof machineViseModelPropsSchema>
export type MachineViseModelDefinition = z.output<
  typeof machineViseModelDefinitionSchema
>
