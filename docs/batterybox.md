# BatteryBox

```text
batterybox_w80mm_d45mm_h25mm_wall2mm_aaparallel2_cellod14.5mm_celll50.5mm_slidinglid_mounts2_hole3mm_hp68mm
```

Mounted two-cell AA battery compartment centered on XY with the base underside at `Z=0` and the sliding cover top at `Z=height`. Overall `width` runs along X across both end fixing tabs, `depth` runs along Y across the two parallel semicircular cell cradles, and `height` runs along `+Z`. Two fixing through-holes of diameter `holeDiameter` are centered on `Y=0` at `X = ±holePitch / 2` through the end tabs (`Z=0..wallThickness`). Geometry and snapshots belong to `tscircuit/jscad-electronics`.

| Token | Public property | Default |
| --- | --- | --- |
| `w`, `width` | `width` | `80` mm |
| `d`, `depth` | `depth` | `45` mm |
| `h`, `height` | `height` | `25` mm |
| `wall`, `wallthickness` | `wallThickness` | `2` mm |
| `cellod`, `celldiameter` | `cellDiameter` | `14.5` mm |
| `celll`, `celllength` | `cellLength` | `50.5` mm |
| `mounts`, `mountcount` | `mountCount` | `2` |
| `hole`, `holed`, `holediameter` | `holeDiameter` | `3` mm |
| `hp`, `holepitch` | `holePitch` | `68` mm |
| `aaparallel2` | `aaParallelTwo` | `true` |
| `slidinglid` | `slidingLid` | `true` |

Lengths accept complete decimals with optional units and normalize to millimeters. `_aaparallel2` and `_slidinglid` are value-free flags; enum-style selectors (`_cells(...)`, `_lid(...)`), duplicate aliases, unknown fields, and dimensions that violate wall, cradle, cover, or tab-hole clearances are rejected. `batteryBoxModelPropsSchema`, `batteryBoxModelDefinitionSchema`, and `getBatteryBoxDimensions` form the public contract; no electrical contact rating is implied.
