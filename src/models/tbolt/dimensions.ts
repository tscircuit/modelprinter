import { type TBoltModelPropsInput, tBoltModelPropsSchema } from "./schema"

export function getTBoltDimensions(input: TBoltModelPropsInput = {}) {
  const p = tBoltModelPropsSchema.parse(input)
  return {
    ...p,
    slotUnderhangPerSide: (p.headWidth - p.neckWidth) / 2,
  }
}
