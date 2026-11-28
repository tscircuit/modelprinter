import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateTwistLockConnectorProps } from "./validate"

const shape = {
  bodyOuterDiameter: positive.default(35),
  overallLength: positive.default(55),
  flangeOuterDiameter: positive.default(52),
  flangeThickness: positive.default(3),
  blades: z.number().int().min(2).max(5).default(3),
  mountHoleDiameter: positive.default(4),
  mountBoltCircle: positive.default(45),
  panelFlange: z.boolean().default(true),
}

export const twistLockConnectorModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateTwistLockConnectorProps)

export const twistLockConnectorModelDefinitionSchema = z
  .object({ fn: z.literal("twistlockconnector"), ...shape })
  .strict()
  .superRefine(validateTwistLockConnectorProps)

export type TwistLockConnectorModelPropsInput = z.input<
  typeof twistLockConnectorModelPropsSchema
>
export type TwistLockConnectorModelProps = z.output<
  typeof twistLockConnectorModelPropsSchema
>
export type TwistLockConnectorModelDefinition = z.output<
  typeof twistLockConnectorModelDefinitionSchema
>
