import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRackCaseProps } from "./validate"

const shape = {
  rackInterfaceStandard: z
    .enum(["eia310d19in1u", "eia310d19in2u", "custom"])
    .default("eia310d19in1u"),
  panelSpanWidth: positive.default(482.6),
  chassisBodyWidth: positive.default(440),
  chassisDepth: positive.default(250),
  panelHeight: positive.default(43.7),
  rackUnitPitch: positive.default(44.45),
  sheetThickness: positive.default(2),
  earHoleDiameter: positive.default(6.5),
  earHolePitch: z.tuple([positive, positive]).default([465.1, 31.75]),
  earPosition: z.enum(["front", "mid", "both"]).default("front"),
}

export const rackCaseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRackCaseProps)

export const rackCaseModelDefinitionSchema = z
  .object({ fn: z.literal("rackcase"), ...shape })
  .strict()
  .superRefine(validateRackCaseProps)

export type RackCaseModelPropsInput = z.input<typeof rackCaseModelPropsSchema>
export type RackCaseModelProps = z.output<typeof rackCaseModelPropsSchema>
export type RackCaseModelDefinition = z.output<
  typeof rackCaseModelDefinitionSchema
>
