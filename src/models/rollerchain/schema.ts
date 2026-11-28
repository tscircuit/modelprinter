import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRollerChainProps } from "./validate"

const shape = {
  pitch: positive.default(12.7),
  links: z.number().int().min(2).max(200).default(20),
  rollerDiameter: positive.default(7.92),
  outerWidth: positive.default(16),
  chainStyle: z
    .enum(["bushedroller", "leaf", "doublepitch"])
    .default("bushedroller"),
  pinDiameter: positive.default(3.96),
  innerClearanceWidth: positive.default(7.85),
  bushingOuterDiameter: positive.default(5.1),
}

export const rollerChainModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRollerChainProps)

export const rollerChainModelDefinitionSchema = z
  .object({ fn: z.literal("rollerchain"), ...shape })
  .strict()
  .superRefine(validateRollerChainProps)

export type RollerChainModelPropsInput = z.input<
  typeof rollerChainModelPropsSchema
>
export type RollerChainModelProps = z.output<typeof rollerChainModelPropsSchema>
export type RollerChainModelDefinition = z.output<
  typeof rollerChainModelDefinitionSchema
>
