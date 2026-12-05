import { z } from "zod"
import { modelLengthSchema } from "../../model-length-schema"

/** Mounted two-cell AA compartment with parallel semicircular cradles, sliding cover, and two fixing tabs; all lengths are millimeters. */
export const batteryBoxDefaults = {
  width: 80,
  depth: 45,
  height: 25,
  wallThickness: 2,
  cellDiameter: 14.5,
  cellLength: 50.5,
  mountCount: 2,
  holeDiameter: 3,
  holePitch: 68,
  aaParallelTwo: true,
  slidingLid: true,
} as const

const length = z
  .union([
    z.number().finite(),
    z
      .string()
      .regex(
        /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|in|inch|mil|ft|feet)?$/i,
        "Expected a complete length with a supported unit",
      )
      .transform((value) => value.toLowerCase()),
  ])
  .pipe(modelLengthSchema)

const positive = length.refine((value) => value > 0, "Length must be positive")

const shape = {
  /** Overall span along X across both end fixing tabs. */
  width: positive.default(batteryBoxDefaults.width),
  /** Housing span along Y across the two parallel cell cradles. */
  depth: positive.default(batteryBoxDefaults.depth),
  /** Overall height along +Z from the base bottom (Z=0) to the sliding cover top. */
  height: positive.default(batteryBoxDefaults.height),
  wallThickness: positive.default(batteryBoxDefaults.wallThickness),
  cellDiameter: positive.default(batteryBoxDefaults.cellDiameter),
  cellLength: positive.default(batteryBoxDefaults.cellLength),
  mountCount: z.literal(2).default(batteryBoxDefaults.mountCount),
  holeDiameter: positive.default(batteryBoxDefaults.holeDiameter),
  holePitch: positive.default(batteryBoxDefaults.holePitch),
  aaParallelTwo: z.literal(true).default(batteryBoxDefaults.aaParallelTwo),
  slidingLid: z.literal(true).default(batteryBoxDefaults.slidingLid),
}

type Props = z.output<z.ZodObject<typeof shape>>

function validate(props: Props, context: z.RefinementCtx) {
  const issue = (path: keyof Props, message: string) =>
    context.addIssue({ code: "custom", path: [path], message })

  if (
    !Object.values(props).every(
      (value) => typeof value !== "number" || Number.isFinite((4 * value) ** 3),
    )
  ) {
    issue("width", "Derived dimensions must be finite")
    return
  }

  if (2 * props.cellDiameter + 3 * props.wallThickness >= props.depth) {
    issue(
      "depth",
      "Depth must enclose two parallel cell cradles, outer walls, and a central partition",
    )
  }

  if (props.cellDiameter + 2 * props.wallThickness >= props.height) {
    issue(
      "height",
      "Height must enclose the floor, cell diameter, and sliding cover",
    )
  }

  if (
    props.cellLength + 2 * props.wallThickness >=
    props.holePitch - props.holeDiameter
  ) {
    issue(
      "holePitch",
      "Mounting holes must clear the enclosed cell compartment walls",
    )
  }

  if (props.holePitch + props.holeDiameter >= props.width) {
    issue(
      "width",
      "Mounting holes must leave positive edge margin within the overall width",
    )
  }

  if (props.holeDiameter >= props.depth - 2 * props.wallThickness) {
    issue("holeDiameter", "Mounting holes must fit within the tab depth")
  }
}

export const batteryBoxModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validate)

export const batteryBoxModelDefinitionSchema = z
  .object({ fn: z.literal("batterybox"), ...shape })
  .strict()
  .superRefine(validate)

export type BatteryBoxModelPropsInput = z.input<
  typeof batteryBoxModelPropsSchema
>
export type BatteryBoxModelProps = z.output<typeof batteryBoxModelPropsSchema>
export type BatteryBoxModelDefinition = z.output<
  typeof batteryBoxModelDefinitionSchema
>

/** Nominal mechanical envelope, dual cradle axes, sliding-lid plane, and mounting-tab holes; no electrical contact rating implied. */
export function getBatteryBoxDimensions(input: BatteryBoxModelPropsInput = {}) {
  const props = batteryBoxModelPropsSchema.parse(input)
  const compartmentWidth = props.cellLength + 2 * props.wallThickness
  const cellRadius = props.cellDiameter / 2
  const cradlePitch = props.cellDiameter + props.wallThickness
  const cradleCenterZ = props.wallThickness + cellRadius
  const lidBottomZ = props.height - props.wallThickness
  return {
    ...props,
    size: [props.width, props.depth, props.height] as [number, number, number],
    bottomZ: 0,
    topZ: props.height,
    compartmentWidth,
    cellRadius,
    cradlePitch,
    cradleCenterZ,
    lidBottomZ,
    cradles: [
      {
        y: -cradlePitch / 2,
        z: cradleCenterZ,
        diameter: props.cellDiameter,
        length: props.cellLength,
      },
      {
        y: cradlePitch / 2,
        z: cradleCenterZ,
        diameter: props.cellDiameter,
        length: props.cellLength,
      },
    ] as const,
    mountingHoles: [
      {
        x: -props.holePitch / 2,
        y: 0,
        z: 0,
        diameter: props.holeDiameter,
        depth: props.wallThickness,
      },
      {
        x: props.holePitch / 2,
        y: 0,
        z: 0,
        diameter: props.holeDiameter,
        depth: props.wallThickness,
      },
    ] as const,
  }
}
