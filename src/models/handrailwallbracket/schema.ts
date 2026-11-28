import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHandrailWallBracketProps } from "./validate"

const shape = {
  railOuterDiameter: positive.default(40),
  saddleRadius: positive.default(20),
  saddleAngle: z.number().gt(0).max(180).default(120),
  saddleWidth: positive.default(30),
  wallReach: positive.default(75),
  armDiameter: positive.default(12),
  baseDiameter: positive.default(65),
  baseThickness: positive.default(6),
  holes: z.number().int().min(2).max(6).default(3),
  holeDiameter: positive.default(6.6),
  boltCircleDiameter: positive.default(45),
  clockAngle: z.number().gt(0).max(360).default(90),
}

export const handrailWallBracketModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHandrailWallBracketProps)

export const handrailWallBracketModelDefinitionSchema = z
  .object({ fn: z.literal("handrailwallbracket"), ...shape })
  .strict()
  .superRefine(validateHandrailWallBracketProps)

export type HandrailWallBracketModelPropsInput = z.input<
  typeof handrailWallBracketModelPropsSchema
>
export type HandrailWallBracketModelProps = z.output<
  typeof handrailWallBracketModelPropsSchema
>
export type HandrailWallBracketModelDefinition = z.output<
  typeof handrailWallBracketModelDefinitionSchema
>
