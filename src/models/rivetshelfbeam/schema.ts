import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRivetShelfBeamProps } from "./validate"

const shape = {
  length: positive.default(900),
  height: positive.default(65),
  width: positive.default(35),
  thickness: positive.default(2),
  stepWidth: positive.default(20),
  stepHeight: positive.default(20),
  studsPerEnd: z.number().int().min(1).max(4).default(2),
  studPitch: positive.default(38),
  stemDiameter: positive.default(6),
  headDiameter: positive.default(12),
  headThickness: positive.default(3),
  neckLength: positive.default(3),
}

export const rivetShelfBeamModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRivetShelfBeamProps)

export const rivetShelfBeamModelDefinitionSchema = z
  .object({ fn: z.literal("rivetshelfbeam"), ...shape })
  .strict()
  .superRefine(validateRivetShelfBeamProps)

export type RivetShelfBeamModelPropsInput = z.input<
  typeof rivetShelfBeamModelPropsSchema
>
export type RivetShelfBeamModelProps = z.output<
  typeof rivetShelfBeamModelPropsSchema
>
export type RivetShelfBeamModelDefinition = z.output<
  typeof rivetShelfBeamModelDefinitionSchema
>
