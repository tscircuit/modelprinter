import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTSlotWallBracketModelParams } from "./parse-model-string"
import { tSlotWallBracketModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "tslotwallbracket",
  schema: tSlotWallBracketModelDefinitionSchema,
  parse: parseTSlotWallBracketModelParams,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
