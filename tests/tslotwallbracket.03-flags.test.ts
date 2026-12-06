import { expect, test } from "bun:test"
import { mp } from "../src"

test("tslotwallbracket accepts value-free flags and rejects standalone enum selectors", () => {
  const source =
    "tslotwallbracket_w40mm_d50mm_h80mm_t5mm_holes4_hole6mm_hp(24mm,50mm)"
  expect(mp.string(`${source}_zoffset`).json()).toEqual(
    mp.string(source).json(),
  )
  for (const token of [
    "shape(zoffset)",
    "style(zoffset)",
    "zoffset(true)",
    "zoffset(false)",
    "zoffset_zoffset",
  ]) {
    expect(() => mp.string(`${source}_${token}`).json(), token).toThrow()
  }
})
