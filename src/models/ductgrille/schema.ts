import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctGrilleProps } from "./validate"

const shape = {
  faceWidth: positive.default(250),
  faceHeight: positive.default(150),
  neckWidth: positive.default(220),
  neckHeight: positive.default(120),
  neckDepth: positive.default(15),
  bars: z.number().int().min(2).max(60).default(15),
  barThickness: positive.default(2),
  barPitch: positive.default(15),
  mounts: z.number().int().min(2).max(12).default(4),
  holeDiameter: positive.default(5.5),
  pitchX: positive.default(235),
  pitchY: positive.default(135),
}

export const ductGrilleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctGrilleProps)

export const ductGrilleModelDefinitionSchema = z
  .object({ fn: z.literal("ductgrille"), ...shape })
  .strict()
  .superRefine(validateDuctGrilleProps)

export type DuctGrilleModelPropsInput = z.input<
  typeof ductGrilleModelPropsSchema
>
export type DuctGrilleModelProps = z.output<typeof ductGrilleModelPropsSchema>
export type DuctGrilleModelDefinition = z.output<
  typeof ductGrilleModelDefinitionSchema
>
