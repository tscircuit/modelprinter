import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateGrabChainHookProps } from "./validate"

const shape = {
  overallHeight: positive.default(80),
  overallWidth: positive.default(50),
  bodyThickness: positive.default(16),
  slotWidth: positive.default(8),
  slotDepth: positive.default(20),
  saddleBendRadius: positive.default(12),
  eyeInnerDiameter: positive.default(12),
  eyeOuterDiameter: positive.default(28),
}

export const grabChainHookModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateGrabChainHookProps)

export const grabChainHookModelDefinitionSchema = z
  .object({ fn: z.literal("grabchainhook"), ...shape })
  .strict()
  .superRefine(validateGrabChainHookProps)

export type GrabChainHookModelPropsInput = z.input<
  typeof grabChainHookModelPropsSchema
>
export type GrabChainHookModelProps = z.output<
  typeof grabChainHookModelPropsSchema
>
export type GrabChainHookModelDefinition = z.output<
  typeof grabChainHookModelDefinitionSchema
>
