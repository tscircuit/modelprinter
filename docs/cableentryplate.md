# Cable entry plate

`cableentryplate_w100mm_h50mm_t8mm_flange5mm_apertures8_id6mm_grid(20mm,15mm)_rows2_hole4mm_hp(90mm,40mm)`

The plate is centered on X and Y. Its back face is at Z = 0. All twelve openings in this example pass through the 8 mm thickness. Dimensions normalize to millimeters.

The eight cable bores form two rows of four. The first center is at (-30, -7.5) mm. Moving 20 mm along X reaches the next column. Moving 15 mm along Y reaches the second row. The four mounting holes are centered at (±45, ±20) mm.

| Token | Meaning |
| --- | --- |
| `w`, `h`, `t` | Overall width, height and thickness |
| `flange` | Width of the border on each side |
| `apertures`, `rows` | Total cable bores and number of equal rows |
| `id`, `grid(x,y)` | Cable bore diameter and center spacing |
| `hole`, `hp(x,y)` | Mounting hole diameter and center spacing |

All tokens are required. The cable openings must stay inside the inner rectangle. A mounting center may lie on the inner corner of the flange, as in the example. Each mounting hole must clear the outside edges, the other mounting holes and the cable bores.

For example, changing only the grid to `grid(28mm,34mm)` puts the nearest cable center at (42, 17) mm. That is about 4.24 mm from the mounting center at (45, 20) mm. The radii add up to 5 mm, so the two openings would overlap. The parser rejects that layout.

```ts
import { getCableEntryPlateDimensions, mp } from "@tscircuit/modelprinter"

const plate = mp.string(
  "cableentryplate_w100mm_h50mm_t8mm_flange5mm_apertures8_id6mm_grid(20mm,15mm)_rows2_hole4mm_hp(90mm,40mm)",
).json()

if (plate.fn === "cableentryplate") {
  const { fn, ...props } = plate
  const { apertures, holeCenters } = getCableEntryPlateDimensions(props)
  console.log(apertures.firstCenter, holeCenters)
}
```
