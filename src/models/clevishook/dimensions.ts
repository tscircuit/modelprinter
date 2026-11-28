import {
  type ClevisHookModelPropsInput,
  clevisHookModelPropsSchema,
} from "./schema"

export function getClevisHookDimensions(input: ClevisHookModelPropsInput = {}) {
  const p = clevisHookModelPropsSchema.parse(input)
  return {
    ...p,
    clevisTotalWidth: p.forkGap + 2 * p.forkEarThickness,
  }
}
