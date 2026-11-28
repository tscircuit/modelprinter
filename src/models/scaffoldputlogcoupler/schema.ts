import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateScaffoldPutlogCouplerProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(48.3),
  wrapAngle: z.number().gt(0).max(270).default(180),
  saddleThickness: positive.default(6),
  saddleWidth: positive.default(40),
  hingePinDiameter: positive.default(8),
  clampThreadDiameter: positive.default(12),
  bearerWidth: positive.default(40),
  bearerDepth: positive.default(40),
  hookDepth: positive.default(20),
}

export const scaffoldPutlogCouplerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateScaffoldPutlogCouplerProps)

export const scaffoldPutlogCouplerModelDefinitionSchema = z
  .object({ fn: z.literal("scaffoldputlogcoupler"), ...shape })
  .strict()
  .superRefine(validateScaffoldPutlogCouplerProps)

export type ScaffoldPutlogCouplerModelPropsInput = z.input<
  typeof scaffoldPutlogCouplerModelPropsSchema
>
export type ScaffoldPutlogCouplerModelProps = z.output<
  typeof scaffoldPutlogCouplerModelPropsSchema
>
export type ScaffoldPutlogCouplerModelDefinition = z.output<
  typeof scaffoldPutlogCouplerModelDefinitionSchema
>
