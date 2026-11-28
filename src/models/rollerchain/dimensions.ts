import {
  type RollerChainModelPropsInput,
  rollerChainModelPropsSchema,
} from "./schema"

export function getRollerChainDimensions(
  input: RollerChainModelPropsInput = {},
) {
  const p = rollerChainModelPropsSchema.parse(input)
  return {
    ...p,
    developedChainLength: p.links * p.pitch,
  }
}
