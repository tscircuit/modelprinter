# Ring crimp cable lug

`cablelug_type(ringcrimp)_barrelid2.8mm_barrelod5mm_barrell11mm_palml14mm_palmw12mm_palmt2mm_hole6.4mm_holeoffset6mm`

This model describes the nominal uncrimped shape. The wire enters a circular barrel and the flat palm bolts to a mounting face through a single round hole. All eight dimensions are required. Lengths normalize to millimeters. The type defaults to ring crimp. Use the value-free `ringcrimp` flag or the roadmap spelling `type(ringcrimp)` to select it explicitly.

The barrel meets the palm at X=0. Its axis runs from X=−barrelLength to X=0, centered on Y=0 at Z=barrelOutsideDiameter/2. The wire bore spans the barrel length. The palm's flat mounting face lies on Z=0 and its top face is at Z=palmThickness. The palm extends along +X with straight parallel sides and a semicircular tip of radius palmWidth/2. The cylindrical barrel and palm meet directly, with zero extra neck length, edge fillet, or chamfer.

The mounting hole passes through the palm along Z. Its center is on Y=0, measured backwards from the palm tip by holeOffset. In the example the butt joint is at X=0, the tip is at X=14 mm, and the mounting hole is centered at X=8 mm. The barrel wall and the material around the mounting hole must have positive thickness. `getCableLugDimensions` returns the mounting-hole center, barrel axis height, barrel wall thickness, tip radius, overall length and outer bounds.
