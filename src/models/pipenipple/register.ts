import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePipeNippleModelString } from "./parse-model-string"
import { pipeNippleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pipenipple",
  schema: pipeNippleModelDefinitionSchema,
  parse: parsePipeNippleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
