import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRackWireDeckModelString } from "./parse-model-string"
import { rackWireDeckModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rackwiredeck",
  schema: rackWireDeckModelDefinitionSchema,
  parse: parseRackWireDeckModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
