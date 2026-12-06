import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBatteryBoxModelParams } from "./parse-model-string"
import { batteryBoxModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "batterybox",
  schema: batteryBoxModelDefinitionSchema,
  parse: parseBatteryBoxModelParams,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
