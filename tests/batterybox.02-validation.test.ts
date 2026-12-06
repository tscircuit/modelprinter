import { expect, test } from "bun:test"
import {
  batteryBoxDefaults,
  batteryBoxModelDefinitionSchema,
  batteryBoxModelPropsSchema,
  mp,
} from "../src"

test("batterybox rejects ambiguous, duplicate and unsupported strings", () => {
  for (const source of [
    "batterybox80",
    "batterybox_unknown1mm",
    "batterybox_w80mm_width80mm",
    "batterybox_hole3mm_holed3mm",
    "batterybox_hp68mm_holepitch68mm",
    "batterybox_mounts2_mountcount2",
    "batterybox_mounts3",
    "batterybox_mounts2.5",
    "batterybox_aaparallel2_aaparallel2",
    "batterybox_slidinglid_slidinglid",
    "batterybox_cells(AAparallel2)",
    "batterybox_lid(sliding)",
    "batterybox_aaparallel2(true)",
    "batterybox_slidinglid(false)",
    "batterybox_w",
    "batterybox_w80mmjunk",
    "batterybox_w8e1mm",
    "batterybox_w(80mm)",
    "batterybox_w80mm__d45mm",
  ]) {
    expect(() => mp.string(source).json(), source).toThrow()
  }
})

test("batterybox refuses impossible cradle, cover and mounting-tab geometry", () => {
  for (const props of [
    { depth: 35 }, // no clearance beyond 2*cellDiameter + 3*wallThickness
    { height: 18.5 }, // no vertical clearance beyond floor + cell + lid
    { holePitch: 57.5 }, // mounting holes touch compartment outer walls
    { width: 71 }, // mounting holes reach overall width ends
    { holeDiameter: 41 }, // mounting holes reach tab depth edges
    { mountCount: 4 },
    { aaParallelTwo: false },
    { slidingLid: false },
    { cells: "AAparallel2" },
    { lid: "sliding" },
    { width: "80mmjunk" },
    { width: "8e1mm" },
    { cellDiameter: "14.5mm " },
  ]) {
    expect(batteryBoxModelPropsSchema.safeParse(props).success).toBe(false)
    expect(
      batteryBoxModelDefinitionSchema.safeParse({
        fn: "batterybox",
        ...props,
      }).success,
    ).toBe(false)
  }
  for (const key of Object.keys(batteryBoxDefaults).filter(
    (key) => !["aaParallelTwo", "slidingLid", "mountCount"].includes(key),
  )) {
    for (const value of [0, -1, NaN, Infinity, "NaN", "Infinity", "2px"]) {
      expect(
        batteryBoxModelPropsSchema.safeParse({ [key]: value }).success,
      ).toBe(false)
    }
  }
  expect(batteryBoxModelPropsSchema.safeParse({ width: 1e200 }).success).toBe(
    false,
  )
})
