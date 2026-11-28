import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWeldonLiftingTrunnionModelString } from "./parse-model-string"
import { weldonLiftingTrunnionModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "weldonliftingtrunnion",
  schema: weldonLiftingTrunnionModelDefinitionSchema,
  parse: parseWeldonLiftingTrunnionModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
