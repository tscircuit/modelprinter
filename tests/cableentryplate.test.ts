import { expect, test } from "bun:test"
import {
  mp,
  modelprinter,
  modelDefinitionSchema,
  cableEntryPlateModelPropsSchema,
  cableEntryPlateModelDefinitionSchema,
  getCableEntryPlateDimensions,
  type CableEntryPlateModelProps,
} from "../src"

const example =
  "cableentryplate_w100mm_h50mm_t8mm_flange5mm_apertures8_id6mm_grid(20mm,15mm)_rows2_hole4mm_hp(90mm,40mm)"

const expected: CableEntryPlateModelProps = {
  width: 100,
  height: 50,
  thickness: 8,
  flangeWidth: 5,
  apertureCount: 8,
  apertureDiameter: 6,
  gridPitch: [20, 15],
  rows: 2,
  holeDiameter: 4,
  holePitch: [90, 40],
}

test("cable entry plate resolves the eight-bore example from roadmap 0880", () => {
  const plate = mp.string(example).json()
  expect(plate).toEqual({ fn: "cableentryplate", ...expected })
  expect(modelprinter.getModelNames()).toContain("cableentryplate")
  expect(modelDefinitionSchema.parse(plate)).toEqual(plate)
})

test("centered bores and four flange mounts use independent pitches", () => {
  const { bounds, apertures, holeCenters, holeDiameter } =
    getCableEntryPlateDimensions(expected)
  expect(bounds).toEqual([
    [-50, -25, 0],
    [50, 25, 8],
  ])
  expect(apertures).toEqual({
    columns: 4,
    rows: 2,
    firstCenter: [-30, -7.5],
    pitch: [20, 15],
    diameter: 6,
  })
  expect(holeCenters).toEqual([
    [-45, -20],
    [45, -20],
    [-45, 20],
    [45, 20],
  ])
  expect(holeDiameter).toBe(4)
})

test("lengths normalize independently in both pitch tuples and round trip", () => {
  const mixed =
    "CABLEENTRYPLATE_HP(9cm,40mm)_ROWS2_T0.8CM_HOLE4_W10cm_APERTURES8_GRID(2cm,15mm)_FLANGE5MM_ID.6cm_H50mm"
  const model = mp.string(mixed).json()
  if (model.fn !== "cableentryplate") throw new Error("Unexpected model family")
  expect(model).toEqual({ fn: "cableentryplate", ...expected })
  expect(cableEntryPlateModelDefinitionSchema.parse(model)).toEqual(model)
  expect(
    cableEntryPlateModelPropsSchema.parse({
      ...expected,
      width: "10cm",
      holePitch: ["9cm", "4cm"],
    }),
  ).toEqual(expected)
})

test("a single aperture is centered and ignores unused pitch directions", () => {
  const single = getCableEntryPlateDimensions({
    ...expected,
    apertureCount: 1,
    rows: 1,
    gridPitch: [1, 1],
  })
  expect(single.apertures.firstCenter).toEqual([0, 0])
  const column = getCableEntryPlateDimensions({
    ...expected,
    apertureCount: 3,
    rows: 3,
    gridPitch: [1, 12],
  })
  expect(column.apertures.firstCenter).toEqual([0, -12])
  const row = getCableEntryPlateDimensions({
    ...expected,
    rows: 1,
    apertureCount: 3,
    gridPitch: [40, 1],
  })
  expect(row.apertures.firstCenter).toEqual([-40, 0])
})

test("the grid must fit including the bore radii, without touching another bore", () => {
  for (const props of [
    { rows: 3 },
    { rows: 0 },
    { apertureCount: 2.5 },
    { apertureCount: Number.MAX_SAFE_INTEGER + 1 },
    { gridPitch: [6, 15] },
    { gridPitch: [20, 5] },
    { gridPitch: [29, 15] },
    { gridPitch: [20, 35] },
    { flangeWidth: 25 },
    { thickness: 0 },
    { apertureDiameter: -2 },
    { height: Infinity },
    { gridPitch: [NaN, 15] },
    { gridPitch: [20, "15mm?"] },
    { unexpected: 1 },
  ]) {
    expect(
      cableEntryPlateModelPropsSchema.safeParse({ ...expected, ...props })
        .success,
    ).toBe(false)
  }
})

test("mounts clear the outside edges, each other and the nearest cable opening", () => {
  const valid = (props: Partial<CableEntryPlateModelProps>) =>
    cableEntryPlateModelPropsSchema.safeParse({ ...expected, ...props }).success
  expect(valid({ holePitch: [89, 40] })).toBe(false)
  expect(valid({ holePitch: [96, 40] })).toBe(false)
  expect(valid({ holePitch: [90, 47] })).toBe(false)
  expect(
    valid({ height: 13, rows: 1, apertureDiameter: 2, holePitch: [90, 3] }),
  ).toBe(false)
  // Each corner bore is 3 mm away on both axes. The combined radii
  // decide if the holes overlap even though both center patterns fit.
  expect(valid({ gridPitch: [28, 34], holeDiameter: 2 })).toBe(true)
  expect(valid({ gridPitch: [28, 34], holeDiameter: 4 })).toBe(false)
})

test("malformed strings cannot silently overwrite or drop an input", () => {
  for (const invalid of [
    example + "_rows2",
    example + "_W100mm",
    example + "_unknown1",
    example + "_width4",
    example.replace("rows2", "rows2mm"),
    example.replace("apertures8", "apertures8.0"),
    example.replace("grid(20mm,15mm)", "grid(20mm)"),
    example.replace("hp(90mm,40mm)", "hp(90,40,2)"),
    example.replace("grid(20mm,15mm)", "grid(20mm,15mm)extra"),
    example.replace("_id6mm", ""),
    example.replace("id6mm", "id6.1.1mm"),
    example.replace("cableentryplate", "cableentryplate2"),
    example.replace("hp(", "hp(("),
  ])
    expect(() => mp.string(invalid).json()).toThrow()
})
