import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePipeThreadoletModelString } from "./parse-model-string"
import { pipeThreadoletModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pipethreadolet",
  schema: pipeThreadoletModelDefinitionSchema,
  parse: parsePipeThreadoletModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
