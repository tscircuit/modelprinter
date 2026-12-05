import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"

export const tSlotWallBracketDefaults = {
  width: 40,
  depth: 50,
  height: 80,
  thickness: 5,
  zOffset: true,
  holeCount: 4,
  holeDiameter: 6,
  holePitch: [24, 50] as [number, number],
} as const

const shape = {
  /** Bracket width along X, centered around X=0. */
  width: positive.default(tSlotWallBracketDefaults.width),
  /** Standoff envelope along Y between the two parallel outer fixing faces. */
  depth: positive.default(tSlotWallBracketDefaults.depth),
  /** Overall vertical height along +Z from Z=0 to Z=height. */
  height: positive.default(tSlotWallBracketDefaults.height),
  thickness: positive.default(tSlotWallBracketDefaults.thickness),
  zOffset: z.literal(true).default(tSlotWallBracketDefaults.zOffset),
  holeCount: z.literal(4).default(tSlotWallBracketDefaults.holeCount),
  holeDiameter: positive.default(tSlotWallBracketDefaults.holeDiameter),
  /** [horizontal X spacing on each flange, vertical Z spacing between lower and upper hole rows]. */
  holePitch: z.tuple([positive, positive]).default([24, 50]),
}

type Props = z.output<z.ZodObject<typeof shape>>

function validate(props: Props, context: z.RefinementCtx) {
  const issue = (path: keyof Props, message: string) =>
    context.addIssue({ code: "custom", path: [path], message })

  const [pitchX, pitchZ] = props.holePitch
  const maxDim = Math.max(
    props.width,
    props.depth,
    props.height,
    props.thickness,
    props.holeDiameter,
    pitchX,
    pitchZ,
  )
  if (!Number.isFinite((4 * maxDim) ** 3)) {
    issue("height", "Derived dimensions must be finite")
    return
  }

  if (2 * props.thickness >= props.depth) {
    issue(
      "depth",
      "Depth must leave a positive horizontal standoff web between both flanges",
    )
  }

  if (3 * props.thickness >= props.height) {
    issue(
      "height",
      "Height must leave free upper and lower flanges beyond the central web",
    )
  }

  if (pitchX <= props.holeDiameter) {
    issue(
      "holePitch",
      "Horizontal hole pitch must separate paired holes on each flange",
    )
  }

  if (pitchX + props.holeDiameter >= props.width) {
    issue(
      "holePitch",
      "Horizontal hole pitch must leave positive margin inside the bracket width",
    )
  }

  if (pitchZ + props.holeDiameter >= props.height) {
    issue(
      "holePitch",
      "Vertical hole pitch must leave material at the top and bottom edges",
    )
  }

  if (pitchZ - props.holeDiameter <= props.thickness) {
    issue(
      "holePitch",
      "Vertical hole pitch must clear the central horizontal web",
    )
  }
}

export const tSlotWallBracketModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validate)

export const tSlotWallBracketModelDefinitionSchema = z
  .object({ fn: z.literal("tslotwallbracket"), ...shape })
  .strict()
  .superRefine(validate)

export type TSlotWallBracketModelPropsInput = z.input<
  typeof tSlotWallBracketModelPropsSchema
>
export type TSlotWallBracketModelProps = z.output<
  typeof tSlotWallBracketModelPropsSchema
>
export type TSlotWallBracketModelDefinition = z.output<
  typeof tSlotWallBracketModelDefinitionSchema
>

/** Centered XY envelope [-width/2..width/2, -depth/2..depth/2], Z in [0..height]. Lower flange outer face is Y=-depth/2; upper flange outer face is Y=+depth/2. */
export function getTSlotWallBracketDimensions(
  input: TSlotWallBracketModelPropsInput = {},
) {
  const props = tSlotWallBracketModelPropsSchema.parse(input)
  const [pitchX, pitchZ] = props.holePitch
  const webBottomZ = (props.height - props.thickness) / 2
  const webTopZ = (props.height + props.thickness) / 2
  const lowerHoleZ = (props.height - pitchZ) / 2
  const upperHoleZ = (props.height + pitchZ) / 2
  const rearFaceY = -props.depth / 2
  const frontFaceY = props.depth / 2
  return {
    ...props,
    size: [props.width, props.depth, props.height] as [number, number, number],
    bottomZ: 0,
    topZ: props.height,
    webBottomZ,
    webTopZ,
    lowerHoleZ,
    upperHoleZ,
    rearFaceY,
    frontFaceY,
    mountingHoles: [
      {
        flange: "lower" as const,
        center: { x: -pitchX / 2, y: rearFaceY, z: lowerHoleZ },
        direction: { x: 0, y: 1, z: 0 },
        diameter: props.holeDiameter,
        depth: props.thickness,
      },
      {
        flange: "lower" as const,
        center: { x: pitchX / 2, y: rearFaceY, z: lowerHoleZ },
        direction: { x: 0, y: 1, z: 0 },
        diameter: props.holeDiameter,
        depth: props.thickness,
      },
      {
        flange: "upper" as const,
        center: { x: -pitchX / 2, y: frontFaceY, z: upperHoleZ },
        direction: { x: 0, y: -1, z: 0 },
        diameter: props.holeDiameter,
        depth: props.thickness,
      },
      {
        flange: "upper" as const,
        center: { x: pitchX / 2, y: frontFaceY, z: upperHoleZ },
        direction: { x: 0, y: -1, z: 0 },
        diameter: props.holeDiameter,
        depth: props.thickness,
      },
    ] as const,
  }
}
