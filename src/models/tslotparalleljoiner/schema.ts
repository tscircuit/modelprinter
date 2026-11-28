import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateTSlotParallelJoinerProps } from "./validate"

const shape = {
  width: positive.default(50),
  height: positive.default(20),
  depth: positive.default(15),
  saddles: z.number().int().min(2).max(4).default(2),
  saddleWidth: positive.default(20),
  saddleGap: positive.default(10),
  holes: z.number().int().min(2).max(6).default(2),
  holeDiameter: positive.default(5),
}

export const tSlotParallelJoinerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateTSlotParallelJoinerProps)

export const tSlotParallelJoinerModelDefinitionSchema = z
  .object({ fn: z.literal("tslotparalleljoiner"), ...shape })
  .strict()
  .superRefine(validateTSlotParallelJoinerProps)

export type TSlotParallelJoinerModelPropsInput = z.input<
  typeof tSlotParallelJoinerModelPropsSchema
>
export type TSlotParallelJoinerModelProps = z.output<
  typeof tSlotParallelJoinerModelPropsSchema
>
export type TSlotParallelJoinerModelDefinition = z.output<
  typeof tSlotParallelJoinerModelDefinitionSchema
>
