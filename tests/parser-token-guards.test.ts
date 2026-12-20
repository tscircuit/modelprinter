import { describe, expect, test } from "bun:test"
import { parseModelString, parseModelStringParams } from "../src/index"

describe("parseModelStringParams reserved metadata token guard", () => {
  test("prevents parameter tokens from overwriting fn or string metadata", () => {
    expect(() => parseModelStringParams("hexsocketbolt_m4_l20_fn99")).toThrow(
      /Invalid model string token "fn99"/,
    )
    expect(() =>
      parseModelStringParams("hexsocketbolt_m4_l20_string10"),
    ).toThrow(/Invalid model string token "string10"/)
  })
})

describe("FlexScreen parser prototype and bare integer guards", () => {
  test("rejects Object.prototype tokens and bare integer tokens without numeric values", () => {
    expect(() => parseModelString("flexscreen_constructor")).toThrow(
      /Unknown FlexScreen model token/,
    )
    expect(() => parseModelString("flexscreen_pincount")).toThrow(
      /Invalid positive integer in FlexScreen token/,
    )
    expect(() => parseModelString("flexscreen_conductors")).toThrow(
      /Invalid positive integer in FlexScreen token/,
    )
  })
})

describe("Spur gear parser prototype key guard", () => {
  test("rejects Object.prototype token names as unknown tokens", () => {
    expect(() => parseModelString("spurgear20_constructor10")).toThrow(
      /Unknown spur gear token "constructor10"/,
    )
  })
})

describe("NEMA motor parser prototype key guard", () => {
  test("rejects Object.prototype token names as unknown tokens", () => {
    expect(() => parseModelString("nema17_constructor10")).toThrow(
      /Unknown NEMA motor token "constructor10"/,
    )
  })
})

describe("Sheet metal feature parser prototype key guard", () => {
  test("reports Object.prototype keys as unknown rather than duplicate", () => {
    expect(() =>
      parseModelString(
        "sheetmetal_plate_w50_l50_t2_hole1(bottomface_d5_constructor)",
      ),
    ).toThrow(/Unknown constructor in hole1/)
  })
})
