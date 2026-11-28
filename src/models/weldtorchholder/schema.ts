import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWeldTorchHolderProps } from "./validate"

const shape = {
  saddleSpan: positive.default(60),
  vGrooveAngle: z.number().gt(0).max(150).default(90),
  vGrooveDepth: positive.default(12.5),
  saddles: z.number().int().min(2).max(4).default(2),
  saddleWidth: positive.default(15),
  baseSize: positive.default(80),
  baseThickness: positive.default(8),
  pivotPinDiameter: positive.default(8),
  tiltAngle: z.number().min(0).max(90).default(30),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(60),
  pitchY: positive.default(40),
}

export const weldTorchHolderModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWeldTorchHolderProps)

export const weldTorchHolderModelDefinitionSchema = z
  .object({ fn: z.literal("weldtorchholder"), ...shape })
  .strict()
  .superRefine(validateWeldTorchHolderProps)

export type WeldTorchHolderModelPropsInput = z.input<
  typeof weldTorchHolderModelPropsSchema
>
export type WeldTorchHolderModelProps = z.output<
  typeof weldTorchHolderModelPropsSchema
>
export type WeldTorchHolderModelDefinition = z.output<
  typeof weldTorchHolderModelDefinitionSchema
>
