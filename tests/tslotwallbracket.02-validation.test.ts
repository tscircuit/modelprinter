import { expect, test } from "bun:test"
import {
  mp,
  tSlotWallBracketModelDefinitionSchema,
  tSlotWallBracketModelPropsSchema,
} from "../src"

test("tslotwallbracket rejects ambiguous, duplicate and unsupported strings", () => {
  for (const source of [
    "tslotwallbracket40",
    "tslotwallbracket_unknown1mm",
    "tslotwallbracket_w40mm_width40mm",
    "tslotwallbracket_hole6mm_holed6mm",
    "tslotwallbracket_hp(24mm,50mm)_holepitch(24mm,50mm)",
    "tslotwallbracket_holes4_holecount4",
    "tslotwallbracket_holes2",
    "tslotwallbracket_holes4.5",
    "tslotwallbracket_zoffset_zoffset",
    "tslotwallbracket_shape(zoffset)",
    "tslotwallbracket_zoffset(true)",
    "tslotwallbracket_hp24mm",
    "tslotwallbracket_hp(24mm)",
    "tslotwallbracket_hp(24mm,50mm,10mm)",
    "tslotwallbracket_w",
    "tslotwallbracket_w40mmjunk",
    "tslotwallbracket_w40mm__d50mm",
  ]) {
    expect(() => mp.string(source).json(), source).toThrow()
  }
})

test("tslotwallbracket refuses impossible standoff, web and four-hole layouts", () => {
  for (const props of [
    { depth: 10 }, // 2*thickness >= depth leaves no horizontal standoff web
    { height: 15, holePitch: [24, 8] }, // 3*thickness >= height
    { holePitch: [6, 50] }, // paired holes touch horizontally
    { holePitch: [34, 50] }, // paired holes touch bracket width edge
    { holePitch: [24, 74] }, // holes touch top/bottom edges
    { holePitch: [24, 11] }, // holes touch central horizontal web (11 - 6 <= 5)
    { holeCount: 2 },
    { zOffset: false },
    { shape: "zoffset" },
    { width: 0 },
    { width: -1 },
    { width: NaN },
    { height: 1e200 },
  ]) {
    expect(tSlotWallBracketModelPropsSchema.safeParse(props).success).toBe(
      false,
    )
    expect(
      tSlotWallBracketModelDefinitionSchema.safeParse({
        fn: "tslotwallbracket",
        ...props,
      }).success,
    ).toBe(false)
  }
})
