import { getLaneById, getLaneCenterPosition } from '../environment/lanes.js'
import { getStartingBlockDefinition, getFootplateContactMetadata } from '../environment/starting-blocks.js'
import { identityById, identities } from './athlete-identities.js'

export function assignLanes(records=identities) {
  if (!Array.isArray(records) || records.length!==8) throw new RangeError('Eight assignments required')
  const ids = new Set(), lanes = new Set()
  return Object.freeze(records.map(a=>{
    if (!a || ids.has(a.id)) throw new Error('Duplicate or missing identity')
    if (lanes.has(a.lane)) throw new Error('Duplicate lane')
    const identity = identityById(a.id), lane = getLaneById(a.lane)
    if (!identity || !lane || identity.lane!==a.lane || identity.bib!==a.bib || identity.colour!==a.colour)
      throw new Error('Invalid assignment')
    ids.add(a.id)
    lanes.add(a.lane)
    const block = getStartingBlockDefinition(a.lane)
    const centre = getLaneCenterPosition(a.lane,block.startX)
    return Object.freeze({identity,lane,block,centre,pads:getFootplateContactMetadata(a.lane)})
  }))
}
