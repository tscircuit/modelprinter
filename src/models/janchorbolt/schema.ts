import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateJAnchorBoltProps } from "./validate"

const shape = {
  rodDiameter: positive.default(10),
  straightLength: positive.default(150),
  threadLength: positive.default(40),
  hookCenterRadius: positive.default(20),
  hookAngle: z.number().gt(0).max(210).default(180),
  flatTip: z.boolean().default(true),
}

export const jAnchorBoltModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateJAnchorBoltProps)

export const jAnchorBoltModelDefinitionSchema = z
  .object({ fn: z.literal("janchorbolt"), ...shape })
  .strict()
  .superRefine(validateJAnchorBoltProps)

export type JAnchorBoltModelPropsInput = z.input<
  typeof jAnchorBoltModelPropsSchema
>
export type JAnchorBoltModelProps = z.output<typeof jAnchorBoltModelPropsSchema>
export type JAnchorBoltModelDefinition = z.output<
  typeof jAnchorBoltModelDefinitionSchema
>
