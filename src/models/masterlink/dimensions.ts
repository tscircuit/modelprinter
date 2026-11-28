import {
  type MasterLinkModelPropsInput,
  masterLinkModelPropsSchema,
} from "./schema"

export function getMasterLinkDimensions(input: MasterLinkModelPropsInput = {}) {
  const p = masterLinkModelPropsSchema.parse(input)
  return {
    ...p,
    innerClearWidth: p.outerWidth - 2 * p.stockDiameter,
  }
}
