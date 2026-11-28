import {
  type BeamCarriageModelPropsInput,
  beamCarriageModelPropsSchema,
} from "./schema"

export function getBeamCarriageDimensions(
  input: BeamCarriageModelPropsInput = {},
) {
  const p = beamCarriageModelPropsSchema.parse(input)
  return {
    ...p,
    sideClearancePerSide: (p.carriageWidth - p.beamFlangeWidth) / 2,
  }
}
