import { expect, test } from "bun:test"
import {
  mp,
  taperedRollerBearingModelDefinitionSchema,
  taperedRollerBearingModelPropsSchema,
} from "../src"

test("taperedrollerbearing rejects ambiguous, duplicate and unsupported strings", () => {
  for (const source of [
    "taperedrollerbearing25",
    "taperedrollerbearing_unknown1mm",
    "taperedrollerbearing_id25mm_innerdiameter25mm",
    "taperedrollerbearing_od52mm_outerdiameter52mm",
    "taperedrollerbearing_w16mm_width16mm",
    "taperedrollerbearing_rows1_rowcount1",
    "taperedrollerbearing_rows2",
    "taperedrollerbearing_contactangle4deg",
    "taperedrollerbearing_contactangle50deg",
    "taperedrollerbearing_separable_separable",
    "taperedrollerbearing_style(separable)",
    "taperedrollerbearing_separable(true)",
    "taperedrollerbearing_id",
    "taperedrollerbearing_id25mmjunk",
    "taperedrollerbearing_id25mm__od52mm",
  ]) {
    expect(() => mp.string(source).json(), source).toThrow()
  }
})

test("taperedrollerbearing refuses impossible bore, outer race and taper geometry", () => {
  for (const props of [
    { innerDiameter: 52, outerDiameter: 52 },
    { innerDiameter: 60, outerDiameter: 52 },
    { innerDiameter: 25, outerDiameter: 30, width: 16, contactAngle: 25 },
    { contactAngle: 3 },
    { contactAngle: 48 },
    { rows: 2 },
    { separable: false },
    { style: "separable" },
    { innerDiameter: 0 },
    { outerDiameter: -5 },
    { width: NaN },
    { outerDiameter: 1e200 },
  ]) {
    expect(taperedRollerBearingModelPropsSchema.safeParse(props).success).toBe(
      false,
    )
    expect(
      taperedRollerBearingModelDefinitionSchema.safeParse({
        fn: "taperedrollerbearing",
        ...props,
      }).success,
    ).toBe(false)
  }
})
