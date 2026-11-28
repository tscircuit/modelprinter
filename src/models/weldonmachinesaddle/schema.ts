import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWeldonMachineSaddleProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(100),
  wrapAngle: z.number().gt(0).max(270).default(120),
  axialWidth: positive.default(100),
  saddleThickness: positive.default(6),
  earHeight: positive.default(50),
  earWidth: positive.default(30),
  earThickness: positive.default(10),
  earHoles: z.number().int().min(2).max(6).default(2),
  holeDiameter: positive.default(12.5),
  earPitch: positive.default(130),
  gussetThickness: positive.default(6),
}

export const weldonMachineSaddleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWeldonMachineSaddleProps)

export const weldonMachineSaddleModelDefinitionSchema = z
  .object({ fn: z.literal("weldonmachinesaddle"), ...shape })
  .strict()
  .superRefine(validateWeldonMachineSaddleProps)

export type WeldonMachineSaddleModelPropsInput = z.input<
  typeof weldonMachineSaddleModelPropsSchema
>
export type WeldonMachineSaddleModelProps = z.output<
  typeof weldonMachineSaddleModelPropsSchema
>
export type WeldonMachineSaddleModelDefinition = z.output<
  typeof weldonMachineSaddleModelDefinitionSchema
>
