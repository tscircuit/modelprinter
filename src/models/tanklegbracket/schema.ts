import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateTankLegBracketProps } from "./validate"

const shape = {
  tankOuterDiameter: positive.default(600),
  padWidth: positive.default(120),
  padHeight: positive.default(150),
  padThickness: positive.default(8),
  socketEntryWidth: positive.default(60),
  socketBottomWidth: positive.default(50),
  socketDepth: positive.default(100),
  socketWall: positive.default(5),
  crossBoltDiameter: positive.default(12),
  crossBoltElevation: positive.default(50),
}

export const tankLegBracketModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateTankLegBracketProps)

export const tankLegBracketModelDefinitionSchema = z
  .object({ fn: z.literal("tanklegbracket"), ...shape })
  .strict()
  .superRefine(validateTankLegBracketProps)

export type TankLegBracketModelPropsInput = z.input<
  typeof tankLegBracketModelPropsSchema
>
export type TankLegBracketModelProps = z.output<
  typeof tankLegBracketModelPropsSchema
>
export type TankLegBracketModelDefinition = z.output<
  typeof tankLegBracketModelDefinitionSchema
>
