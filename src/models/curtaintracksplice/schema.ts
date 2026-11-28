import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCurtainTrackSpliceProps } from "./validate"

const shape = {
  insideWidth: positive.default(35),
  insideHeight: positive.default(30),
  length: positive.default(100),
  thickness: positive.default(2),
  bottomSlotWidth: positive.default(10),
  stopWidth: positive.default(2),
  stopPosition: positive.default(50),
  setscrews: z.number().int().min(2).max(6).default(2),
  setscrewThreadDiameter: positive.default(4),
  screwPitch: positive.default(60),
}

export const curtainTrackSpliceModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCurtainTrackSpliceProps)

export const curtainTrackSpliceModelDefinitionSchema = z
  .object({ fn: z.literal("curtaintracksplice"), ...shape })
  .strict()
  .superRefine(validateCurtainTrackSpliceProps)

export type CurtainTrackSpliceModelPropsInput = z.input<
  typeof curtainTrackSpliceModelPropsSchema
>
export type CurtainTrackSpliceModelProps = z.output<
  typeof curtainTrackSpliceModelPropsSchema
>
export type CurtainTrackSpliceModelDefinition = z.output<
  typeof curtainTrackSpliceModelDefinitionSchema
>
