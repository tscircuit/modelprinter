import {
  type MixingNozzleHolderModelPropsInput,
  mixingNozzleHolderModelPropsSchema,
} from "./schema"

export function getMixingNozzleHolderDimensions(
  input: MixingNozzleHolderModelPropsInput = {},
) {
  const p = mixingNozzleHolderModelPropsSchema.parse(input)
  return {
    ...p,
    taperDiameterReduction: p.seatEntryDiameter - p.seatExitDiameter,
  }
}
