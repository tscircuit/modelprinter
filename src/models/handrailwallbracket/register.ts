import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHandrailWallBracketModelString } from "./parse-model-string"
import { handrailWallBracketModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "handrailwallbracket",
  schema: handrailWallBracketModelDefinitionSchema,
  parse: parseHandrailWallBracketModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
