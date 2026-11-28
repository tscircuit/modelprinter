import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pipeThreadoletModelDefinitionSchema } from "./schema"

const lengths = {
  pipeod: "runPipeOuterDiameter",
  bore: "outletBore",
  h: "height",
  basew: "baseWidth",
  basel: "baseLength",
} as const

export function parsePipeThreadoletModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pipethreadolet" ||
    tokens[0]?.toLowerCase() !== "pipethreadolet"
  ) {
    throw new Error("Expected pipethreadolet without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pipethreadolet" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pipethreadolet`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "saddleboss") {
      if (Object.hasOwn(props, "saddleBoss")) {
        throw new Error("Duplicate pipethreadolet saddleboss flag")
      }
      props.saddleBoss = true
      continue
    }
    if (lower === "femaleoutlet") {
      if (Object.hasOwn(props, "femaleOutlet")) {
        throw new Error("Duplicate pipethreadolet femaleoutlet flag")
      }
      props.femaleOutlet = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pipethreadolet property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pipethreadolet token "${token}"`)
    }
  }
  return pipeThreadoletModelDefinitionSchema.parse(props)
}
