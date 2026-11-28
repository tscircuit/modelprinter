import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateJibCranePivotMountProps } from "./validate"

const shape = {
  plateWidth: positive.default(150),
  plateHeight: positive.default(250),
  pivotReach: positive.default(120),
  wallThickness: positive.default(12),
  pivotBores: z.number().int().min(2).max(4).default(2),
  pivotBoreDiameter: positive.default(40),
  pivotBorePitch: positive.default(180),
  mounts: z.number().int().min(2).max(8).default(4),
  mountHoleDiameter: positive.default(14),
  mountPitchX: positive.default(110),
  mountPitchZ: positive.default(200),
}

export const jibCranePivotMountModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateJibCranePivotMountProps)

export const jibCranePivotMountModelDefinitionSchema = z
  .object({ fn: z.literal("jibcranepivotmount"), ...shape })
  .strict()
  .superRefine(validateJibCranePivotMountProps)

export type JibCranePivotMountModelPropsInput = z.input<
  typeof jibCranePivotMountModelPropsSchema
>
export type JibCranePivotMountModelProps = z.output<
  typeof jibCranePivotMountModelPropsSchema
>
export type JibCranePivotMountModelDefinition = z.output<
  typeof jibCranePivotMountModelDefinitionSchema
>
