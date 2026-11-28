import {
  type DuctElbowModelPropsInput,
  ductElbowModelPropsSchema,
} from "./schema"

export function getDuctElbowDimensions(input: DuctElbowModelPropsInput = {}) {
  const p = ductElbowModelPropsSchema.parse(input)
  return {
    ...p,
    throatRadius: p.centerlineRadius - p.outerDiameter / 2,
  }
}
