import {
  type KeySwitchModelPropsInput,
  keySwitchModelPropsSchema,
} from "./schema"

export function getKeySwitchDimensions(input: KeySwitchModelPropsInput = {}) {
  const p = keySwitchModelPropsSchema.parse(input)
  return {
    ...p,
    bezelRadialFlange: (p.bezelOuterDiameter - p.panelCutoutDiameter) / 2,
  }
}
