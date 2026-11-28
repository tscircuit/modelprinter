import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBallValveProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  bodyEndToEndLength: positive.default(50),
  handleLeverLength: positive.default(60),
  ends: z
    .tuple([z.enum(["female", "male"]), z.enum(["female", "male"])])
    .default(["female", "female"]),
  bodyConstruction: z.enum(["1piece", "2piece", "3piece"]).default("2piece"),
  portRating: z.enum(["full", "reduced", "standard"]).default("full"),
  flowBoreDiameter: positive.default(10),
  bodyOuterDiameter: positive.default(25),
  handleWidth: positive.default(10),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const ballValveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBallValveProps)

export const ballValveModelDefinitionSchema = z
  .object({ fn: z.literal("ballvalve"), ...shape })
  .strict()
  .superRefine(validateBallValveProps)

export type BallValveModelPropsInput = z.input<typeof ballValveModelPropsSchema>
export type BallValveModelProps = z.output<typeof ballValveModelPropsSchema>
export type BallValveModelDefinition = z.output<
  typeof ballValveModelDefinitionSchema
>
