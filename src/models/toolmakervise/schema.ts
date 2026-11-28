import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateToolmakerViseProps } from "./validate"

const shape = {
  jawWidth: positive.default(50),
  jawHeight: positive.default(20),
  maxOpening: positive.default(60),
  length: positive.default(150),
  width: positive.default(60),
  height: positive.default(40),
  mountGrooveWidth: positive.default(3),
  mountGrooveDepth: positive.default(3),
  mountGrooveZ: positive.default(10),
}

export const toolmakerViseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateToolmakerViseProps)

export const toolmakerViseModelDefinitionSchema = z
  .object({ fn: z.literal("toolmakervise"), ...shape })
  .strict()
  .superRefine(validateToolmakerViseProps)

export type ToolmakerViseModelPropsInput = z.input<
  typeof toolmakerViseModelPropsSchema
>
export type ToolmakerViseModelProps = z.output<
  typeof toolmakerViseModelPropsSchema
>
export type ToolmakerViseModelDefinition = z.output<
  typeof toolmakerViseModelDefinitionSchema
>
