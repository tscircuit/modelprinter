import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWireCornerCollarModelString } from "./parse-model-string"
import { wireCornerCollarModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "wirecornercollar",
  schema: wireCornerCollarModelDefinitionSchema,
  parse: parseWireCornerCollarModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
