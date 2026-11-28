import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRackBeamConnectorModelString } from "./parse-model-string"
import { rackBeamConnectorModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rackbeamconnector",
  schema: rackBeamConnectorModelDefinitionSchema,
  parse: parseRackBeamConnectorModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
