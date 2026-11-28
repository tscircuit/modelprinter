import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateZeroPointClampProps } from "./validate"

const shape = {
  outerDiameter: positive.default(80),
  height: positive.default(35),
  socketDiameter: positive.default(20),
  socketDepth: positive.default(20),
  flangeDiameter: positive.default(100),
  flangeThickness: positive.default(8),
  mounts: z.number().int().min(3).max(8).default(4),
  holeDiameter: positive.default(6.6),
  boltCircleDiameter: positive.default(90),
  portThreadDiameter: positive.default(6),
  portZ: positive.default(15),
  ballPockets: z.number().int().min(3).max(12).default(6),
  ballDiameter: positive.default(6),
  ballCircleDiameter: positive.default(23),
}

export const zeroPointClampModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateZeroPointClampProps)

export const zeroPointClampModelDefinitionSchema = z
  .object({ fn: z.literal("zeropointclamp"), ...shape })
  .strict()
  .superRefine(validateZeroPointClampProps)

export type ZeroPointClampModelPropsInput = z.input<
  typeof zeroPointClampModelPropsSchema
>
export type ZeroPointClampModelProps = z.output<
  typeof zeroPointClampModelPropsSchema
>
export type ZeroPointClampModelDefinition = z.output<
  typeof zeroPointClampModelDefinitionSchema
>
