import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCurtainTrackHangerProps } from "./validate"

const shape = {
  insideWidth: positive.default(35),
  insideHeight: positive.default(30),
  overallWidth: positive.default(60),
  overallHeight: positive.default(80),
  thickness: positive.default(4),
  forkGap: positive.default(10),
  eyeHoleDiameter: positive.default(10.5),
  eyeOuterDiameter: positive.default(30),
  eyeThickness: positive.default(6),
}

export const curtainTrackHangerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCurtainTrackHangerProps)

export const curtainTrackHangerModelDefinitionSchema = z
  .object({ fn: z.literal("curtaintrackhanger"), ...shape })
  .strict()
  .superRefine(validateCurtainTrackHangerProps)

export type CurtainTrackHangerModelPropsInput = z.input<
  typeof curtainTrackHangerModelPropsSchema
>
export type CurtainTrackHangerModelProps = z.output<
  typeof curtainTrackHangerModelPropsSchema
>
export type CurtainTrackHangerModelDefinition = z.output<
  typeof curtainTrackHangerModelDefinitionSchema
>
