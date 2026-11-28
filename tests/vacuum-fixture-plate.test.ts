import { expect, test } from "bun:test"
import {
  getVacuumFixturePlateDimensions,
  modelDefinitionSchema,
  parseModelString,
  vacuumFixturePlateModelPropsSchema,
} from "../src"

test("vacuumfixtureplate resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "vacuumfixtureplate_l200mm_w150mm_t20mm_groovew3mm_grooved2mm_pitch25mm_edge25mm_portbspp0.125in_mounts4_hole6.6mm_pitchx180mm_pitchy130mm",
  )
  expect(parsed).toEqual({
    fn: "vacuumfixtureplate",
    length: 200,
    width: 150,
    thickness: 20,
    grooveWidth: 3,
    grooveDepth: 2,
    gridPitch: 25,
    edgeMargin: 25,
    portBsppNominal: 3.175,
    mounts: 4,
    holeDiameter: 6.6,
    pitchX: 180,
    pitchY: 130,
  })
  expect(getVacuumFixturePlateDimensions().floorWebBelowGrooves).toBeCloseTo(
    18,
    6,
  )
})

test("vacuumfixtureplate supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "vacuumfixtureplate_l250mm_w200mm_t25mm_pitchx220mm_pitchy170mm",
  )
  expect(parsed.fn).toBe("vacuumfixtureplate")
  if (parsed.fn !== "vacuumfixtureplate") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(vacuumFixturePlateModelPropsSchema.parse({})).toBeDefined()
})

test("vacuumfixtureplate rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("vacuumfixtureplate_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("vacuumfixtureplate_t20mm_grooved18mm"),
  ).toThrow()
})
