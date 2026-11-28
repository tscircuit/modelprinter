import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCartonFlowBrakeRollerProps } from "./validate"

const shape = {
  outerDiameter: positive.default(50),
  faceWidth: positive.default(45),
  shellWall: positive.default(2),
  axleDiameter: positive.default(8),
  shoes: z.number().int().min(2).max(6).default(3),
  shoeOuterDiameter: positive.default(36),
  shoeAxialWidth: positive.default(10),
  shoeArcAngle: z.number().gt(0).max(120).default(60),
  shoePivotDiameter: positive.default(4),
  endCapThickness: positive.default(3),
}

export const cartonFlowBrakeRollerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCartonFlowBrakeRollerProps)

export const cartonFlowBrakeRollerModelDefinitionSchema = z
  .object({ fn: z.literal("cartonflowbrakeroller"), ...shape })
  .strict()
  .superRefine(validateCartonFlowBrakeRollerProps)

export type CartonFlowBrakeRollerModelPropsInput = z.input<
  typeof cartonFlowBrakeRollerModelPropsSchema
>
export type CartonFlowBrakeRollerModelProps = z.output<
  typeof cartonFlowBrakeRollerModelPropsSchema
>
export type CartonFlowBrakeRollerModelDefinition = z.output<
  typeof cartonFlowBrakeRollerModelDefinitionSchema
>
