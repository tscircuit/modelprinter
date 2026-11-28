import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePipeFlangeModelString } from "./parse-model-string"
import { pipeFlangeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pipeflange",
  schema: pipeFlangeModelDefinitionSchema,
  parse: parsePipeFlangeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
