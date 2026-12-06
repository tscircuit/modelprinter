import { expect, test } from "bun:test"
import { mp } from "../src"

test("taperedrollerbearing accepts value-free flags and rejects standalone enum selectors", () => {
  const source =
    "taperedrollerbearing_id25mm_od52mm_w16mm_rows1_contactangle15deg"
  expect(mp.string(`${source}_separable`).json()).toEqual(
    mp.string(source).json(),
  )
  for (const token of [
    "style(separable)",
    "construction(separable)",
    "separable(true)",
    "separable(false)",
    "separable_separable",
  ]) {
    expect(() => mp.string(`${source}_${token}`).json(), token).toThrow()
  }
})
