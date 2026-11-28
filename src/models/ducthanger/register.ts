import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctHangerModelString } from "./parse-model-string"
import { ductHangerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ducthanger",
  schema: ductHangerModelDefinitionSchema,
  parse: parseDuctHangerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
