import { z } from "zod"
import {
  nonnegativeGearLengthSchema as nonneg,
  positiveGearLengthSchema as positive,
} from "../../gear-parameter-schemas"
import { validateInstrumentCaseProps } from "./validate"

const shape = {
  width: positive.default(180),
  depth: positive.default(130),
  height: positive.default(75),
  wallThickness: positive.default(2),
  outerCornerRadius: nonneg.default(5),
  frontBezelDepth: positive.default(6),
  pcbGuideLipProjection: positive.default(2),
  lidClosureStyle: z
    .enum(["rearscrew", "topclam", "snap"])
    .default("rearscrew"),
  screws: z.number().int().min(2).max(12).default(4),
  rearScrewPitch: z.tuple([positive, positive]).default([160, 55]),
}

export const instrumentCaseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateInstrumentCaseProps)

export const instrumentCaseModelDefinitionSchema = z
  .object({ fn: z.literal("instrumentcase"), ...shape })
  .strict()
  .superRefine(validateInstrumentCaseProps)

export type InstrumentCaseModelPropsInput = z.input<
  typeof instrumentCaseModelPropsSchema
>
export type InstrumentCaseModelProps = z.output<
  typeof instrumentCaseModelPropsSchema
>
export type InstrumentCaseModelDefinition = z.output<
  typeof instrumentCaseModelDefinitionSchema
>
