import { expect, test } from "bun:test"
import {
  getRollerChainDimensions,
  modelDefinitionSchema,
  parseModelString,
  rollerChainModelPropsSchema,
} from "../src"

test("rollerchain resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rollerchain_pitch12.7mm_links20_rollerd7.92mm_outerw16mm_style(bushedroller)_pind3.96mm_innerw7.85mm_bushingod5.1mm",
  )
  expect(parsed).toEqual({
    fn: "rollerchain",
    pitch: 12.7,
    links: 20,
    rollerDiameter: 7.92,
    outerWidth: 16,
    chainStyle: "bushedroller",
    pinDiameter: 3.96,
    innerClearanceWidth: 7.85,
    bushingOuterDiameter: 5.1,
  })
  expect(getRollerChainDimensions().developedChainLength).toBeCloseTo(254, 6)
})

test("rollerchain supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rollerchain_pitch15.875mm_links24_rollerd10.16mm_outerw20mm_style(bushedroller)_pind5.08mm_innerw9.65mm_bushingod6.5mm",
  )
  expect(parsed.fn).toBe("rollerchain")
  if (parsed.fn !== "rollerchain") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rollerChainModelPropsSchema.parse({})).toBeDefined()
})

test("rollerchain rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("rollerchain_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("rollerchain_rollerd6mm_bushingod7mm"),
  ).toThrow()
})
