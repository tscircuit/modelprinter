import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseKeyholeShelfBracketModelString } from "./parse-model-string"
import { keyholeShelfBracketModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "keyholeshelfbracket",
  schema: keyholeShelfBracketModelDefinitionSchema,
  parse: parseKeyholeShelfBracketModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
