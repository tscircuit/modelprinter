import {
  type TwistLockConnectorModelPropsInput,
  twistLockConnectorModelPropsSchema,
} from "./schema"

export function getTwistLockConnectorDimensions(
  input: TwistLockConnectorModelPropsInput = {},
) {
  const p = twistLockConnectorModelPropsSchema.parse(input)
  return {
    ...p,
    rearBodyLength: p.overallLength - p.flangeThickness,
  }
}
