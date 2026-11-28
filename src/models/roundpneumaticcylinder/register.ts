import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRoundPneumaticCylinderModelString } from "./parse-model-string"
import { roundPneumaticCylinderModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "roundpneumaticcylinder",
  schema: roundPneumaticCylinderModelDefinitionSchema,
  parse: parseRoundPneumaticCylinderModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
