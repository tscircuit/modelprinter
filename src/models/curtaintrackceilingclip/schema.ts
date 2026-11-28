import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCurtainTrackCeilingClipProps } from "./validate"

const shape = {
  trackWidth: positive.default(35),
  trackHeight: positive.default(30),
  clipWidth: positive.default(50),
  clipLength: positive.default(30),
  thickness: positive.default(2),
  returnLipWidth: positive.default(5),
  tabHeight: positive.default(15),
  holeDiameter: positive.default(8.5),
}

export const curtainTrackCeilingClipModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCurtainTrackCeilingClipProps)

export const curtainTrackCeilingClipModelDefinitionSchema = z
  .object({ fn: z.literal("curtaintrackceilingclip"), ...shape })
  .strict()
  .superRefine(validateCurtainTrackCeilingClipProps)

export type CurtainTrackCeilingClipModelPropsInput = z.input<
  typeof curtainTrackCeilingClipModelPropsSchema
>
export type CurtainTrackCeilingClipModelProps = z.output<
  typeof curtainTrackCeilingClipModelPropsSchema
>
export type CurtainTrackCeilingClipModelDefinition = z.output<
  typeof curtainTrackCeilingClipModelDefinitionSchema
>
