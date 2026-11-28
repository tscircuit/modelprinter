import {
  type BlindRivetModelPropsInput,
  blindRivetModelPropsSchema,
} from "./schema"

export function getBlindRivetDimensions(input: BlindRivetModelPropsInput = {}) {
  const p = blindRivetModelPropsSchema.parse(input)
  return {
    ...p,
    sleeveRadialWall: (p.shankDiameter - p.mandrelStemDiameter) / 2,
  }
}
