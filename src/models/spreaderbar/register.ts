import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSpreaderBarModelString } from "./parse-model-string"
import { spreaderBarModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "spreaderbar",
  schema: spreaderBarModelDefinitionSchema,
  parse: parseSpreaderBarModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
