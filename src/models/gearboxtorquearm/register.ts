import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseGearboxTorqueArmModelString } from "./parse-model-string"
import { gearboxTorqueArmModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "gearboxtorquearm",
  schema: gearboxTorqueArmModelDefinitionSchema,
  parse: parseGearboxTorqueArmModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
