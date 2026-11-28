import {
  type DuctRegisterModelPropsInput,
  ductRegisterModelPropsSchema,
} from "./schema"

export function getDuctRegisterDimensions(
  input: DuctRegisterModelPropsInput = {},
) {
  const p = ductRegisterModelPropsSchema.parse(input)
  return {
    ...p,
    bezelWidthMargin: (p.faceWidth - p.neckWidth) / 2,
  }
}
