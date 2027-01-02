import { Group } from 'three'
import { CORRIDOR, WORLD_CONFIG } from '../config/world-config.js'
import { createAthleteFactory } from './athlete-model.js'

export function createAthletePreview() {
  const group = new Group(), create = createAthleteFactory()
  group.position.set(CORRIDOR.centerX,WORLD_CONFIG.groundY,CORRIDOR.maxZ+6)
  const models = Array.from({length:8},(_,i) => {
    const model = create()
    model.root.position.z = (i-3.5)*1.04
    group.add(model.root)
    return model
  })
  group.updateMatrixWorld(true)
  return {group,models,dispose() {
    models.forEach(m => m.dispose())
    group.removeFromParent()
  }}
}
