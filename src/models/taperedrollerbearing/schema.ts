import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"

export const taperedRollerBearingDefaults = {
  innerDiameter: 25,
  outerDiameter: 52,
  width: 16,
  rows: 1,
  contactAngle: 15,
  separable: true,
} as const

const shape = {
  innerDiameter: positive.default(taperedRollerBearingDefaults.innerDiameter),
  outerDiameter: positive.default(taperedRollerBearingDefaults.outerDiameter),
  /** Overall axial width along +Z from Z=0 to Z=width. */
  width: positive.default(taperedRollerBearingDefaults.width),
  rows: z.literal(1).default(taperedRollerBearingDefaults.rows),
  /** Cup raceway half-cone contact angle in degrees. */
  contactAngle: z
    .number()
    .finite()
    .min(5, "Contact angle must be at least 5 degrees")
    .max(45, "Contact angle must be at most 45 degrees")
    .default(taperedRollerBearingDefaults.contactAngle),
  separable: z.literal(true).default(taperedRollerBearingDefaults.separable),
}

type Props = z.output<z.ZodObject<typeof shape>>

function validate(props: Props, context: z.RefinementCtx) {
  const issue = (path: keyof Props, message: string) =>
    context.addIssue({ code: "custom", path: [path], message })

  const maxDim = Math.max(props.innerDiameter, props.outerDiameter, props.width)
  if (!Number.isFinite((4 * maxDim) ** 3)) {
    issue("outerDiameter", "Derived dimensions must be finite")
    return
  }

  if (props.outerDiameter <= props.innerDiameter) {
    issue("outerDiameter", "Outer diameter must exceed inner diameter")
    return
  }

  const radialSection = (props.outerDiameter - props.innerDiameter) / 2
  const axialTaperRise =
    props.width * Math.tan((props.contactAngle * Math.PI) / 180)
  if (axialTaperRise >= radialSection * 0.8) {
    issue(
      "contactAngle",
      "Contact angle and width must leave positive cone, roller, and cup walls within the radial section",
    )
  }
}

export const taperedRollerBearingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validate)

export const taperedRollerBearingModelDefinitionSchema = z
  .object({ fn: z.literal("taperedrollerbearing"), ...shape })
  .strict()
  .superRefine(validate)

export type TaperedRollerBearingModelPropsInput = z.input<
  typeof taperedRollerBearingModelPropsSchema
>
export type TaperedRollerBearingModelProps = z.output<
  typeof taperedRollerBearingModelPropsSchema
>
export type TaperedRollerBearingModelDefinition = z.output<
  typeof taperedRollerBearingModelDefinitionSchema
>

/** Single-row separable tapered-roller bearing centered on Z-axis from Z=0 (back face) to Z=width (front face). */
export function getTaperedRollerBearingDimensions(
  input: TaperedRollerBearingModelPropsInput = {},
) {
  const props = taperedRollerBearingModelPropsSchema.parse(input)
  const innerRadius = props.innerDiameter / 2
  const outerRadius = props.outerDiameter / 2
  const radialSection = outerRadius - innerRadius
  const pitchRadius = (innerRadius + outerRadius) / 2
  const angleRad = (props.contactAngle * Math.PI) / 180
  const rollerLength = props.width * 0.72
  const rollerMeanRadius = radialSection * 0.22
  const rollerCount = Math.max(
    8,
    Math.min(
      32,
      Math.floor((Math.PI * pitchRadius) / (rollerMeanRadius * 2.45)),
    ),
  )
  return {
    ...props,
    size: [props.outerDiameter, props.outerDiameter, props.width] as [
      number,
      number,
      number,
    ],
    bottomZ: 0,
    topZ: props.width,
    innerRadius,
    outerRadius,
    radialSection,
    pitchRadius,
    contactAngleRadians: angleRad,
    rollerLength,
    rollerMeanRadius,
    rollerCount,
  }
}
