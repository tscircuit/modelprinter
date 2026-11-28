import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateScaffoldSwivelCouplerProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(48.3),
  wrapAngle: z.number().gt(0).max(270).default(180),
  saddleThickness: positive.default(6),
  saddleWidth: positive.default(40),
  centerGap: positive.default(55),
  swivelPinDiameter: positive.default(12),
  hingePinDiameter: positive.default(8),
  clampThreadDiameter: positive.default(12),
  swivelAngle: z.number().gt(0).max(180).default(45),
}

export const scaffoldSwivelCouplerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateScaffoldSwivelCouplerProps)

export const scaffoldSwivelCouplerModelDefinitionSchema = z
  .object({ fn: z.literal("scaffoldswivelcoupler"), ...shape })
  .strict()
  .superRefine(validateScaffoldSwivelCouplerProps)

export type ScaffoldSwivelCouplerModelPropsInput = z.input<
  typeof scaffoldSwivelCouplerModelPropsSchema
>
export type ScaffoldSwivelCouplerModelProps = z.output<
  typeof scaffoldSwivelCouplerModelPropsSchema
>
export type ScaffoldSwivelCouplerModelDefinition = z.output<
  typeof scaffoldSwivelCouplerModelDefinitionSchema
>
