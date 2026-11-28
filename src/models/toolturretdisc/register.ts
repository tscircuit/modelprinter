import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseToolTurretDiscModelString } from "./parse-model-string"
import { toolTurretDiscModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "toolturretdisc",
  schema: toolTurretDiscModelDefinitionSchema,
  parse: parseToolTurretDiscModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
