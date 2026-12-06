# TaperedRollerBearing

```text
taperedrollerbearing_id25mm_od52mm_w16mm_rows1_contactangle15deg_separable
```

Single-row separable tapered-roller bearing centered coaxial with the Z-axis from `Z=0` (back face) to `Z=width` (front face). `innerDiameter` defines the inner cone bore, `outerDiameter` defines the outer cup diameter, and `contactAngle` (`5`–`45` degrees) defines the cup raceway half-cone angle. Geometry and snapshots belong to `tscircuit/jscad-electronics`.

| Token | Public property | Default |
| --- | --- | --- |
| `id`, `innerdiameter` | `innerDiameter` | `25` mm |
| `od`, `outerdiameter` | `outerDiameter` | `52` mm |
| `w`, `width` | `width` | `16` mm |
| `rows`, `rowcount` | `rows` | `1` |
| `contactangle` | `contactAngle` | `15` deg |
| `separable` | `separable` | `true` |

Lengths accept complete decimals with optional units and normalize to millimeters; `contactangle` accepts degrees (for example `15deg` or `15`). `_separable` is a value-free flag; enum-style selectors (`_style(...)`), duplicate aliases, unknown properties, `outerDiameter <= innerDiameter`, and combinations of `width` and `contactAngle` that leave insufficient radial wall thickness for cone, rollers, and cup are rejected. `taperedRollerBearingModelPropsSchema`, `taperedRollerBearingModelDefinitionSchema`, and `getTaperedRollerBearingDimensions` form the public contract; load ratings and preload are not specified.
