import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateScaffoldRightAngleCouplerProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(48.3),
  wrapAngle: z.number().gt(0).max(270).default(180),
  saddleThickness: positive.default(6),
  saddleWidth: positive.default(40),
  centerGap: positive.default(55),
  crossingAngle: z.number().gt(0).max(180).default(90),
  hingePinDiameter: positive.default(8),
  clampThreadDiameter: positive.default(12),
}

export const scaffoldRightAngleCouplerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateScaffoldRightAngleCouplerProps)

export const scaffoldRightAngleCouplerModelDefinitionSchema = z
  .object({ fn: z.literal("scaffoldrightanglecoupler"), ...shape })
  .strict()
  .superRefine(validateScaffoldRightAngleCouplerProps)

export type ScaffoldRightAngleCouplerModelPropsInput = z.input<
  typeof scaffoldRightAngleCouplerModelPropsSchema
>
export type ScaffoldRightAngleCouplerModelProps = z.output<
  typeof scaffoldRightAngleCouplerModelPropsSchema
>
export type ScaffoldRightAngleCouplerModelDefinition = z.output<
  typeof scaffoldRightAngleCouplerModelDefinitionSchema
>
