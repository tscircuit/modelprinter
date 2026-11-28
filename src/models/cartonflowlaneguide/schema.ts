import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCartonFlowLaneGuideProps } from "./validate"

const shape = {
  length: positive.default(600),
  height: positive.default(100),
  thickness: positive.default(2),
  baseWidth: positive.default(30),
  entryWidth: positive.default(60),
  entryLength: positive.default(50),
  hooks: z.number().int().min(2).max(4).default(2),
  hookWidth: positive.default(6),
  hookDepth: positive.default(10),
  hookThroat: positive.default(3),
}

export const cartonFlowLaneGuideModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCartonFlowLaneGuideProps)

export const cartonFlowLaneGuideModelDefinitionSchema = z
  .object({ fn: z.literal("cartonflowlaneguide"), ...shape })
  .strict()
  .superRefine(validateCartonFlowLaneGuideProps)

export type CartonFlowLaneGuideModelPropsInput = z.input<
  typeof cartonFlowLaneGuideModelPropsSchema
>
export type CartonFlowLaneGuideModelProps = z.output<
  typeof cartonFlowLaneGuideModelPropsSchema
>
export type CartonFlowLaneGuideModelDefinition = z.output<
  typeof cartonFlowLaneGuideModelDefinitionSchema
>
