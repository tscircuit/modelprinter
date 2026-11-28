import {
  type BallValveModelPropsInput,
  ballValveModelPropsSchema,
} from "./schema"

export function getBallValveDimensions(input: BallValveModelPropsInput = {}) {
  const p = ballValveModelPropsSchema.parse(input)
  return {
    ...p,
    pressureHousingWall: (p.bodyOuterDiameter - p.flowBoreDiameter) / 2,
  }
}
