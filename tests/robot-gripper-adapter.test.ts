import { expect, test } from "bun:test"
import {
  getRobotGripperAdapterDimensions,
  modelDefinitionSchema,
  parseModelString,
  robotGripperAdapterModelPropsSchema,
} from "../src"

test("robotgripperadapter resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "robotgripperadapter_w80mm_h60mm_based80mm_baset10mm_basepilotmale31.5mm_piloth4mm_basepcd50mm_baseholes4_basehole6.6mm_gap30mm_eart8mm_earholes2_earbore5.5mm_earpitch40mm",
  )
  expect(parsed).toEqual({
    fn: "robotgripperadapter",
    width: 80,
    height: 60,
    baseDiameter: 80,
    baseThickness: 10,
    basePilotDiameter: 31.5,
    pilotHeight: 4,
    baseBoltCircleDiameter: 50,
    baseHoles: 4,
    baseHoleDiameter: 6.6,
    forkGap: 30,
    earThickness: 8,
    earHoles: 2,
    earBoreDiameter: 5.5,
    earHolePitch: 40,
  })
  expect(getRobotGripperAdapterDimensions().forkOuterSpan).toBeCloseTo(46, 6)
})

test("robotgripperadapter supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "robotgripperadapter_w95mm_based95mm_basepcd63mm_gap36mm_h70mm",
  )
  expect(parsed.fn).toBe("robotgripperadapter")
  if (parsed.fn !== "robotgripperadapter") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(robotGripperAdapterModelPropsSchema.parse({})).toBeDefined()
})

test("robotgripperadapter rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("robotgripperadapter_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("robotgripperadapter_based80mm_basepcd78mm_basehole6.6mm"),
  ).toThrow()
})
