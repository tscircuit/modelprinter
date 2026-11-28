import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRivnutProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "flathead"]).default("custom"),
  threadDiameter: positive.default(4),
  bodyOuterDiameter: positive.default(6),
  overallLength: positive.default(11),
  flangeOuterDiameter: positive.default(9),
  flangeHeight: positive.default(1),
  gripWallThickness: positive.default(0.8),
  threadLength: positive.default(5),
  bodyProfile: z.enum(["round", "hex", "splined"]).default("round"),
  endStyle: z.enum(["open", "closed"]).default("open"),
  installedState: z.enum(["unset", "set"]).default("unset"),
}

export const rivnutModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRivnutProps)

export const rivnutModelDefinitionSchema = z
  .object({ fn: z.literal("rivnut"), ...shape })
  .strict()
  .superRefine(validateRivnutProps)

export type RivnutModelPropsInput = z.input<typeof rivnutModelPropsSchema>
export type RivnutModelProps = z.output<typeof rivnutModelPropsSchema>
export type RivnutModelDefinition = z.output<typeof rivnutModelDefinitionSchema>
