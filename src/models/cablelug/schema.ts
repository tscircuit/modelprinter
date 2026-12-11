import { z } from "zod"
import { positiveModelLengthSchema } from "../../model-length-schema"

const length = z
  .union([
    z.number().finite(),
    z
      .string()
      .regex(/^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:mm|cm|m|inch|in|mil|ft|feet)?$/i),
  ])
  .pipe(positiveModelLengthSchema)

const shape = {
  ringCrimp: z.literal(true).default(true),
  barrelInsideDiameter: length,
  barrelOutsideDiameter: length,
  barrelLength: length,
  palmLength: length,
  palmWidth: length,
  palmThickness: length,
  holeDiameter: length,
  /** From the rounded palm tip back towards the barrel, along X. */
  holeOffset: length,
}

type ResolvedProps = z.output<z.ZodObject<typeof shape>>

function validate(p: ResolvedProps, ctx: z.RefinementCtx) {
  if (p.barrelInsideDiameter >= p.barrelOutsideDiameter) {
    ctx.addIssue({
      code: "custom",
      path: ["barrelInsideDiameter"],
      message: "Wire bore must leave a positive barrel wall",
    })
  }
  if (p.palmLength < p.palmWidth / 2) {
    ctx.addIssue({
      code: "custom",
      path: ["palmLength"],
      message: "Palm is too short for its semicircular tip",
    })
  }
  if (p.holeDiameter >= p.palmWidth) {
    ctx.addIssue({
      code: "custom",
      path: ["holeDiameter"],
      message: "Mounting hole must leave material on both sides of the palm",
    })
  }
  const radius = p.holeDiameter / 2
  if (p.holeOffset <= radius || p.palmLength - p.holeOffset <= radius) {
    ctx.addIssue({
      code: "custom",
      path: ["holeOffset"],
      message:
        "Mounting hole must clear both the palm tip and the barrel junction",
    })
  }
  if (!Number.isFinite(p.barrelLength + p.palmLength)) {
    ctx.addIssue({
      code: "custom",
      path: ["palmLength"],
      message: "Overall lug length must be finite",
    })
  }
}

export const cableLugModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validate)
export const cableLugModelDefinitionSchema = z
  .object({ fn: z.literal("cablelug"), ...shape })
  .strict()
  .superRefine(validate)
export type CableLugModelPropsInput = z.input<typeof cableLugModelPropsSchema>
export type CableLugModelProps = z.output<typeof cableLugModelPropsSchema>
export type CableLugModelDefinition = z.output<
  typeof cableLugModelDefinitionSchema
>

/** Nominal uncrimped geometry about the butt joint at X=0 and mounting face at Z=0. */
export function getCableLugDimensions(input: CableLugModelPropsInput) {
  const p = cableLugModelPropsSchema.parse(input)
  const halfWidth = Math.max(p.barrelOutsideDiameter, p.palmWidth) / 2
  return {
    bounds: [
      [-p.barrelLength, -halfWidth, 0],
      [
        p.palmLength,
        halfWidth,
        Math.max(p.barrelOutsideDiameter, p.palmThickness),
      ],
    ] as const,
    overallLength: p.barrelLength + p.palmLength,
    barrelAxisHeight: p.barrelOutsideDiameter / 2,
    barrelWallThickness: (p.barrelOutsideDiameter - p.barrelInsideDiameter) / 2,
    palmTipRadius: p.palmWidth / 2,
    holeCenterOnMountingFace: [p.palmLength - p.holeOffset, 0, 0] as const,
  }
}
