import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRackPunchDeckModelString } from "./parse-model-string"
import { rackPunchDeckModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rackpunchdeck",
  schema: rackPunchDeckModelDefinitionSchema,
  parse: parseRackPunchDeckModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
