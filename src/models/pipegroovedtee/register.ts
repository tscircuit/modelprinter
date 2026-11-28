import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePipeGroovedTeeModelString } from "./parse-model-string"
import { pipeGroovedTeeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pipegroovedtee",
  schema: pipeGroovedTeeModelDefinitionSchema,
  parse: parsePipeGroovedTeeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
