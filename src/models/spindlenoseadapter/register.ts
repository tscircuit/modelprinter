import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSpindleNoseAdapterModelString } from "./parse-model-string"
import { spindleNoseAdapterModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "spindlenoseadapter",
  schema: spindleNoseAdapterModelDefinitionSchema,
  parse: parseSpindleNoseAdapterModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
