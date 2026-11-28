import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSolidRivetModelString } from "./parse-model-string"
import { solidRivetModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "solidrivet",
  schema: solidRivetModelDefinitionSchema,
  parse: parseSolidRivetModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
