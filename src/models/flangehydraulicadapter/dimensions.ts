import {
  type FlangeHydraulicAdapterModelPropsInput,
  flangeHydraulicAdapterModelPropsSchema,
} from "./schema"

export function getFlangeHydraulicAdapterDimensions(
  input: FlangeHydraulicAdapterModelPropsInput = {},
) {
  const p = flangeHydraulicAdapterModelPropsSchema.parse(input)
  return {
    ...p,
    rearSpigotLength: p.overallLength - p.flangeThickness,
  }
}
