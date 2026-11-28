import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseVacuumFixturePlateModelString } from "./parse-model-string"
import { vacuumFixturePlateModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "vacuumfixtureplate",
  schema: vacuumFixturePlateModelDefinitionSchema,
  parse: parseVacuumFixturePlateModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
