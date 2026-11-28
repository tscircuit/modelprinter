import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTankLegBracketModelString } from "./parse-model-string"
import { tankLegBracketModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "tanklegbracket",
  schema: tankLegBracketModelDefinitionSchema,
  parse: parseTankLegBracketModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
