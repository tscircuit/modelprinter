import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateNeedleValveProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  endToEndLength: positive.default(45),
  knobOuterDiameter: positive.default(25),
  ends: z
    .tuple([
      z.enum(["female", "male", "twinferrule"]),
      z.enum(["female", "male", "twinferrule"]),
    ])
    .default(["female", "female"]),
  bonnetStyle: z
    .enum(["straightbonnet", "anglebonnet", "integral"])
    .default("straightbonnet"),
  bodyWidth: positive.default(20),
  bodyHeight: positive.default(20),
  bonnetProjectionLength: positive.default(30),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
  stemAxisOrientation: z.enum(["vertical", "angled"]).default("vertical"),
}

export const needleValveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateNeedleValveProps)

export const needleValveModelDefinitionSchema = z
  .object({ fn: z.literal("needlevalve"), ...shape })
  .strict()
  .superRefine(validateNeedleValveProps)

export type NeedleValveModelPropsInput = z.input<
  typeof needleValveModelPropsSchema
>
export type NeedleValveModelProps = z.output<typeof needleValveModelPropsSchema>
export type NeedleValveModelDefinition = z.output<
  typeof needleValveModelDefinitionSchema
>
