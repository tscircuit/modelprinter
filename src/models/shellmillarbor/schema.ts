import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateShellMillArborProps } from "./validate"

const shape = {
  shankDiameter: positive.default(20),
  shankLength: positive.default(40),
  length: positive.default(100),
  pilotDiameter: positive.default(22),
  pilotLength: positive.default(15),
  flangeDiameter: positive.default(40),
  flangeThickness: positive.default(10),
  keys: z.number().int().min(1).max(4).default(2),
  keyWidth: positive.default(6),
  keyHeight: positive.default(4),
  keyLength: positive.default(10),
  retainingThreadDiameter: positive.default(10),
}

export const shellMillArborModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateShellMillArborProps)

export const shellMillArborModelDefinitionSchema = z
  .object({ fn: z.literal("shellmillarbor"), ...shape })
  .strict()
  .superRefine(validateShellMillArborProps)

export type ShellMillArborModelPropsInput = z.input<
  typeof shellMillArborModelPropsSchema
>
export type ShellMillArborModelProps = z.output<
  typeof shellMillArborModelPropsSchema
>
export type ShellMillArborModelDefinition = z.output<
  typeof shellMillArborModelDefinitionSchema
>
