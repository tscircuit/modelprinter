import { expect, test } from "bun:test"
import { mp } from "../src"

test("batterybox accepts value-free flags and rejects standalone enum selectors", () => {
  const source =
    "batterybox_w80mm_d45mm_h25mm_wall2mm_cellod14.5mm_celll50.5mm_mounts2_hole3mm_hp68mm"
  expect(mp.string(`${source}_aaparallel2_slidinglid`).json()).toEqual(
    mp.string(source).json(),
  )
  for (const token of [
    "cells(AAparallel2)",
    "cells(aaparallel2)",
    "lid(sliding)",
    "style(slidinglid)",
    "aaparallel2(true)",
    "slidinglid(true)",
    "slidinglid(false)",
    "aaparallel2_aaparallel2",
    "slidinglid_slidinglid",
  ]) {
    expect(() => mp.string(`${source}_${token}`).json(), token).toThrow()
  }
})
