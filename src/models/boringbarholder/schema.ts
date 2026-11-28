import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBoringBarHolderProps } from "./validate"

const shape = {
  length: positive.default(80),
  width: positive.default(50),
  height: positive.default(40),
  boreDiameter: positive.default(20),
  boreZ: positive.default(25),
  splitSlotWidth: positive.default(3),
  clampHoles: z.number().int().min(1).max(4).default(2),
  clampThreadDiameter: positive.default(6),
  clampPitch: positive.default(50),
  mounts: z.number().int().min(2).max(6).default(2),
  mountBoreDiameter: positive.default(6.6),
  mountPitch: positive.default(60),
}

export const boringBarHolderModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBoringBarHolderProps)

export const boringBarHolderModelDefinitionSchema = z
  .object({ fn: z.literal("boringbarholder"), ...shape })
  .strict()
  .superRefine(validateBoringBarHolderProps)

export type BoringBarHolderModelPropsInput = z.input<
  typeof boringBarHolderModelPropsSchema
>
export type BoringBarHolderModelProps = z.output<
  typeof boringBarHolderModelPropsSchema
>
export type BoringBarHolderModelDefinition = z.output<
  typeof boringBarHolderModelDefinitionSchema
>
