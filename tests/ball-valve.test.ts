import { expect, test } from "bun:test"
import {
  ballValveModelPropsSchema,
  getBallValveDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ballvalve resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ballvalve_npt0.25in_l50mm_handlel60mm_ends(female,female)_construction(2piece)_port(full)_bore10mm_bodyod25mm_handlew10mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "ballvalve",
    nominalPipeSize: 6.35,
    bodyEndToEndLength: 50,
    handleLeverLength: 60,
    ends: ["female", "female"],
    bodyConstruction: "2piece",
    portRating: "full",
    flowBoreDiameter: 10,
    bodyOuterDiameter: 25,
    handleWidth: 10,
    threadStandard: "asmeb1.20.1",
  })
  expect(getBallValveDimensions().pressureHousingWall).toBeCloseTo(7.5, 6)
})

test("ballvalve supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ballvalve_npt0.5in_l62mm_handlel85mm_ends(female,female)_construction(2piece)_port(full)_bore14mm_bodyod32mm_handlew12mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("ballvalve")
  if (parsed.fn !== "ballvalve") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ballValveModelPropsSchema.parse({})).toBeDefined()
})

test("ballvalve rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("ballvalve_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("ballvalve_bore24mm_bodyod22mm")).toThrow()
})
