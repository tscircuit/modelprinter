import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRivetShelfBeamModelString } from "./parse-model-string"
import { rivetShelfBeamModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rivetshelfbeam",
  schema: rivetShelfBeamModelDefinitionSchema,
  parse: parseRivetShelfBeamModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
