import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBananaJackModelString } from "./parse-model-string"
import { bananaJackModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "bananajack",
  schema: bananaJackModelDefinitionSchema,
  parse: parseBananaJackModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
