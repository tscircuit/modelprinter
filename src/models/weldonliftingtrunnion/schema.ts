import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWeldonLiftingTrunnionProps } from "./validate"

const shape = {
  pinDiameter: positive.default(50),
  pinLength: positive.default(100),
  capDiameter: positive.default(70),
  capThickness: positive.default(15),
  saddleWidth: positive.default(150),
  saddleHeight: positive.default(120),
  saddleThickness: positive.default(12),
  saddleRadius: positive.default(300),
}

export const weldonLiftingTrunnionModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWeldonLiftingTrunnionProps)

export const weldonLiftingTrunnionModelDefinitionSchema = z
  .object({ fn: z.literal("weldonliftingtrunnion"), ...shape })
  .strict()
  .superRefine(validateWeldonLiftingTrunnionProps)

export type WeldonLiftingTrunnionModelPropsInput = z.input<
  typeof weldonLiftingTrunnionModelPropsSchema
>
export type WeldonLiftingTrunnionModelProps = z.output<
  typeof weldonLiftingTrunnionModelPropsSchema
>
export type WeldonLiftingTrunnionModelDefinition = z.output<
  typeof weldonLiftingTrunnionModelDefinitionSchema
>
