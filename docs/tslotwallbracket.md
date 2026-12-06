# TSlotWallBracket

```text
tslotwallbracket_w40mm_d50mm_h80mm_t5mm_zoffset_holes4_hole6mm_hp(24mm,50mm)
```

Z-offset structural wall bracket centered on XY (`[-width/2..width/2, -depth/2..depth/2]`) with vertical span `Z=0..height`. The lower fixing flange outer face lies on `Y = -depth / 2` (`Z = 0..(height + thickness) / 2`), the upper fixing flange outer face lies on `Y = +depth / 2` (`Z = (height - thickness) / 2..height`), and a horizontal standoff web spans `Z = (height - thickness) / 2..(height + thickness) / 2` between both flanges. Four through-holes of diameter `holeDiameter` are placed at `X = ±pitchX / 2` on the lower flange (`Z = (height - pitchZ) / 2`) and upper flange (`Z = (height + pitchZ) / 2`). Geometry and snapshots belong to `tscircuit/jscad-electronics`.

| Token | Public property | Default |
| --- | --- | --- |
| `w`, `width` | `width` | `40` mm |
| `d`, `depth` | `depth` | `50` mm |
| `h`, `height` | `height` | `80` mm |
| `t`, `thickness` | `thickness` | `5` mm |
| `zoffset` | `zOffset` | `true` |
| `holes`, `holecount` | `holeCount` | `4` |
| `hole`, `holed`, `holediameter` | `holeDiameter` | `6` mm |
| `hp(...)`, `holepitch(...)` | `holePitch` | `[24, 50]` mm |

Lengths accept complete decimals with optional units and normalize to millimeters; `hp(pitchX,pitchZ)` accepts two parenthesized lengths. `_zoffset` is a value-free flag; enum-style selectors (`_shape(...)`), duplicate tokens, unknown properties, and dimensions that eliminate the standoff web, flange margins, or hole clearances are rejected. `tSlotWallBracketModelPropsSchema`, `tSlotWallBracketModelDefinitionSchema`, and `getTSlotWallBracketDimensions` expose the validated parameters and mounting datums.
