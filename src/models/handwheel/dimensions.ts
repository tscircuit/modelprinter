import {
  type HandwheelModelPropsInput,
  handwheelModelPropsSchema,
} from "./schema"

export function getHandwheelDimensions(input: HandwheelModelPropsInput = {}) {
  const p = handwheelModelPropsSchema.parse(input)
  return {
    ...p,
    outerRadius: p.outerDiameter / 2,
  }
}
