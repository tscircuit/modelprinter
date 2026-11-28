import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseElectronicsChassisModelString } from "./parse-model-string"
import { electronicsChassisModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "electronicschassis",
  schema: electronicsChassisModelDefinitionSchema,
  parse: parseElectronicsChassisModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
