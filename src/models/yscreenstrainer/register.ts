import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseYScreenStrainerModelString } from "./parse-model-string"
import { yScreenStrainerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "yscreenstrainer",
  schema: yScreenStrainerModelDefinitionSchema,
  parse: parseYScreenStrainerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
