import {
  type SolidRivetModelPropsInput,
  solidRivetModelPropsSchema,
} from "./schema"

export function getSolidRivetDimensions(input: SolidRivetModelPropsInput = {}) {
  const p = solidRivetModelPropsSchema.parse(input)
  return {
    ...p,
    headBearingShoulderWidth: (p.headOuterDiameter - p.shankDiameter) / 2,
  }
}
