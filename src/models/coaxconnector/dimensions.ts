import {
  type CoaxConnectorModelPropsInput,
  coaxConnectorModelPropsSchema,
} from "./schema"

export function getCoaxConnectorDimensions(
  input: CoaxConnectorModelPropsInput = {},
) {
  const p = coaxConnectorModelPropsSchema.parse(input)
  return {
    ...p,
    frontBarrelLength: p.overallLength - p.hexHeight - p.solderTailLength,
  }
}
