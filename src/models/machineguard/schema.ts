import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateMachineGuardProps } from "./validate"

const shape = {
  width: positive.default(400),
  height: positive.default(300),
  depth: positive.default(150),
  wallThickness: positive.default(3),
  frontRadius: positive.default(200),
  tabs: z.number().int().min(2).max(8).default(4),
  tabWidth: positive.default(20),
  tabThickness: positive.default(3),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(440),
  pitchY: positive.default(130),
}

export const machineGuardModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateMachineGuardProps)

export const machineGuardModelDefinitionSchema = z
  .object({ fn: z.literal("machineguard"), ...shape })
  .strict()
  .superRefine(validateMachineGuardProps)

export type MachineGuardModelPropsInput = z.input<
  typeof machineGuardModelPropsSchema
>
export type MachineGuardModelProps = z.output<
  typeof machineGuardModelPropsSchema
>
export type MachineGuardModelDefinition = z.output<
  typeof machineGuardModelDefinitionSchema
>
