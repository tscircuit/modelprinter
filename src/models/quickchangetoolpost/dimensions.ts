import {
  type QuickChangeToolPostModelPropsInput,
  quickChangeToolPostModelPropsSchema,
} from "./schema"

export function getQuickChangeToolPostDimensions(
  input: QuickChangeToolPostModelPropsInput = {},
) {
  const p = quickChangeToolPostModelPropsSchema.parse(input)
  return {
    ...p,
    coreWallAroundCenterBore:
      (Math.min(p.baseWidth, p.baseDepth) - p.centerBoreDiameter) / 2,
  }
}
