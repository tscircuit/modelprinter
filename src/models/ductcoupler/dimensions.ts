import {
  type DuctCouplerModelPropsInput,
  ductCouplerModelPropsSchema,
} from "./schema"

export function getDuctCouplerDimensions(
  input: DuctCouplerModelPropsInput = {},
) {
  const p = ductCouplerModelPropsSchema.parse(input)
  return {
    ...p,
    insertionDepthBottom: p.stopBeadZ - p.stopBeadWidth / 2,
  }
}
