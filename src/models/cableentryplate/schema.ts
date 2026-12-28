import { z } from "zod"
import { positiveModelLengthSchema } from "../../model-length-schema"

// Reject trailing text before the shared millimeter converter parses the number.
const length = z
  .union([
    z.number().finite(),
    z
      .string()
      .regex(/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i),
  ])
  .pipe(positiveModelLengthSchema)
const pitch = z.tuple([length, length])
const count = z.number().int().positive().safe()
const shape = {
  width: length,
  height: length,
  thickness: length,
  flangeWidth: length,
  apertureCount: count,
  apertureDiameter: length,
  gridPitch: pitch,
  rows: count,
  holeDiameter: length,
  holePitch: pitch,
}
type Plate = z.output<z.ZodObject<typeof shape>>

function grid(p: Plate) {
  const columns = p.apertureCount / p.rows
  const spanX = (columns - 1) * p.gridPitch[0]
  const spanY = (p.rows - 1) * p.gridPitch[1]
  return { columns, spanX, spanY }
}

function validate(p: Plate, ctx: z.RefinementCtx) {
  const issue = (field: keyof Plate, message: string) =>
    ctx.addIssue({ code: "custom", path: [field], message })
  if (p.apertureCount % p.rows !== 0) {
    issue("rows", "Each row must contain the same number of cable apertures")
    return
  }
  const { columns, spanX, spanY } = grid(p)
  const [dx, dy] = p.gridPitch
  const [hx, hy] = p.holePitch
  const innerWidth = p.width - 2 * p.flangeWidth
  const innerHeight = p.height - 2 * p.flangeWidth
  if (innerWidth <= 0 || innerHeight <= 0) {
    issue("flangeWidth", "The flange must leave room for a cable field")
    return
  }

  if (
    (columns > 1 && dx <= p.apertureDiameter) ||
    (p.rows > 1 && dy <= p.apertureDiameter)
  )
    issue("gridPitch", "Adjacent apertures must leave material between them")
  if (
    spanX + p.apertureDiameter > innerWidth ||
    spanY + p.apertureDiameter > innerHeight
  )
    issue("gridPitch", "The entire cable openings must fit inside the flange")

  if (hx < innerWidth || hy < innerHeight)
    issue("holePitch", "Mounting centers must lie on the four flange corners")
  if (hx + p.holeDiameter >= p.width || hy + p.holeDiameter >= p.height)
    issue("holePitch", "Mounting holes must leave material at the plate edges")
  if (p.holeDiameter >= Math.min(hx, hy))
    issue("holeDiameter", "Mounting holes must be separate")

  // Both patterns are centered. At each corner the closest aperture is
  // the outermost one. Compare doubled distances to avoid enumerating holes.
  if (Math.hypot(hx - spanX, hy - spanY) <= p.holeDiameter + p.apertureDiameter)
    issue("holePitch", "Mounting holes must clear the cable apertures")
}

export const cableEntryPlateModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validate)
export const cableEntryPlateModelDefinitionSchema = z
  .object({
    fn: z.literal("cableentryplate"),
    ...shape,
  })
  .strict()
  .superRefine(validate)

export type CableEntryPlateModelPropsInput = z.input<
  typeof cableEntryPlateModelPropsSchema
>
export type CableEntryPlateModelProps = z.output<
  typeof cableEntryPlateModelPropsSchema
>
export type CableEntryPlateModelDefinition = z.output<
  typeof cableEntryPlateModelDefinitionSchema
>

/** Millimeter datums with the back face at Z=0 and the plate centered in X/Y. */
export function getCableEntryPlateDimensions(
  input: CableEntryPlateModelPropsInput,
) {
  const p = cableEntryPlateModelPropsSchema.parse(input)
  const { columns, spanX, spanY } = grid(p)
  const x = p.holePitch[0] / 2
  const y = p.holePitch[1] / 2
  return {
    bounds: [
      [-p.width / 2, -p.height / 2, 0],
      [p.width / 2, p.height / 2, p.thickness],
    ] as const,
    apertures: {
      columns,
      rows: p.rows,
      firstCenter: [
        columns === 1 ? 0 : -spanX / 2,
        p.rows === 1 ? 0 : -spanY / 2,
      ] as const,
      pitch: p.gridPitch,
      diameter: p.apertureDiameter,
    },
    holeCenters: [
      [-x, -y],
      [x, -y],
      [-x, y],
      [x, y],
    ] as const,
    holeDiameter: p.holeDiameter,
  }
}
