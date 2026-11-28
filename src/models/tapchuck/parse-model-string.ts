import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { tapChuckModelDefinitionSchema } from "./schema"

const lengths = {
  shank: "shankDiameter",
  shankl: "shankLength",
  body: "bodyDiameter",
  l: "overallLength",
  float: "axialFloat",
  socket: "socketBore",
  socketl: "socketDepth",
  drivekeyw: "driveKeyWidth",
  drivekeyd: "driveKeyDepth",
  collar: "collarDiameter",
  collarh: "collarHeight",
} as const

export function parseTapChuckModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "tapchuck" || tokens[0]?.toLowerCase() !== "tapchuck") {
    throw new Error("Expected tapchuck without an inline value")
  }
  const props: Record<string, unknown> = { fn: "tapchuck" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for tapchuck`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate tapchuck property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown tapchuck token "${token}"`)
    }
  }
  return tapChuckModelDefinitionSchema.parse(props)
}
