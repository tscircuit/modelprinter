import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSpindleCartridgeModelString } from "./parse-model-string"
import { spindleCartridgeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "spindlecartridge",
  schema: spindleCartridgeModelDefinitionSchema,
  parse: parseSpindleCartridgeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
