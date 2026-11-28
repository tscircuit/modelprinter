import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSerratedLocatorBlockProps } from "./validate"

const shape = {
  length: positive.default(50),
  width: positive.default(30),
  height: positive.default(25),
  rackPitch: positive.default(10),
  rackDepth: positive.default(3),
  rackAngle: z.number().gt(0).max(120).default(60),
  slotWidth: positive.default(6),
  slotLength: positive.default(20),
  stepHeight: positive.default(10),
  stepDepth: positive.default(10),
}

export const serratedLocatorBlockModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSerratedLocatorBlockProps)

export const serratedLocatorBlockModelDefinitionSchema = z
  .object({ fn: z.literal("serratedlocatorblock"), ...shape })
  .strict()
  .superRefine(validateSerratedLocatorBlockProps)

export type SerratedLocatorBlockModelPropsInput = z.input<
  typeof serratedLocatorBlockModelPropsSchema
>
export type SerratedLocatorBlockModelProps = z.output<
  typeof serratedLocatorBlockModelPropsSchema
>
export type SerratedLocatorBlockModelDefinition = z.output<
  typeof serratedLocatorBlockModelDefinitionSchema
>
