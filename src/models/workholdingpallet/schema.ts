import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWorkholdingPalletProps } from "./validate"

const shape = {
  length: positive.default(200),
  width: positive.default(150),
  thickness: positive.default(25),
  keys: z.number().int().min(1).max(4).default(2),
  keyWidth: positive.default(10),
  keyHeight: positive.default(5),
  keyLength: positive.default(150),
  keyPitch: positive.default(100),
  seats: z.number().int().min(2).max(8).default(4),
  seatDiameter: positive.default(20),
  seatDepth: positive.default(15),
  pitchX: positive.default(150),
  pitchY: positive.default(100),
}

export const workholdingPalletModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWorkholdingPalletProps)

export const workholdingPalletModelDefinitionSchema = z
  .object({ fn: z.literal("workholdingpallet"), ...shape })
  .strict()
  .superRefine(validateWorkholdingPalletProps)

export type WorkholdingPalletModelPropsInput = z.input<
  typeof workholdingPalletModelPropsSchema
>
export type WorkholdingPalletModelProps = z.output<
  typeof workholdingPalletModelPropsSchema
>
export type WorkholdingPalletModelDefinition = z.output<
  typeof workholdingPalletModelDefinitionSchema
>
