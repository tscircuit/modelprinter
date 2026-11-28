import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRoundPneumaticCylinderProps } from "./validate"

const shape = {
  boreDiameter: positive.default(20),
  strokeLength: positive.default(50),
  barrelOuterDiameter: positive.default(25),
  cylinderAction: z.enum(["double", "single"]).default("double"),
  pistonRodDiameter: positive.default(8),
  endCapConstruction: z
    .enum(["threaded", "crimped", "welded"])
    .default("threaded"),
  mountStyle: z
    .enum(["rearreye", "reareye", "nosemount", "foot"])
    .default("rearreye"),
  rearEyeHoleDiameter: positive.default(6),
  endCapLength: positive.default(10),
  portPipeSize: positive.default(3.175),
  ports: z.number().int().min(1).max(4).default(2),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
  portGender: z.enum(["female", "male"]).default("female"),
  portLayout: z.enum(["sideendcaps", "axialrear"]).default("sideendcaps"),
}

export const roundPneumaticCylinderModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRoundPneumaticCylinderProps)

export const roundPneumaticCylinderModelDefinitionSchema = z
  .object({ fn: z.literal("roundpneumaticcylinder"), ...shape })
  .strict()
  .superRefine(validateRoundPneumaticCylinderProps)

export type RoundPneumaticCylinderModelPropsInput = z.input<
  typeof roundPneumaticCylinderModelPropsSchema
>
export type RoundPneumaticCylinderModelProps = z.output<
  typeof roundPneumaticCylinderModelPropsSchema
>
export type RoundPneumaticCylinderModelDefinition = z.output<
  typeof roundPneumaticCylinderModelDefinitionSchema
>
