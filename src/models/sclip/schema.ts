import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSClipProps } from "./validate"

const shape = {
  wireDiameter: positive.default(2),
  overallLength: positive.default(30),
  overallWidth: positive.default(12),
  endHookRadius: positive.default(5),
  bridgeLength: positive.default(8),
  tipEntryGap: positive.default(2),
  sForm: z.boolean().default(true),
  flatPlane: z.boolean().default(true),
}

export const sClipModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSClipProps)

export const sClipModelDefinitionSchema = z
  .object({ fn: z.literal("sclip"), ...shape })
  .strict()
  .superRefine(validateSClipProps)

export type SClipModelPropsInput = z.input<typeof sClipModelPropsSchema>
export type SClipModelProps = z.output<typeof sClipModelPropsSchema>
export type SClipModelDefinition = z.output<typeof sClipModelDefinitionSchema>
