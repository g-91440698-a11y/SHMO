import { Group } from 'three'
import { createAthleteFactory, resetAthletePose } from './athlete-model.js'
import { applyPresentation } from './athlete-identities.js'
import { assignLanes } from './athlete-lane-assignment.js'
import { applyStartingPose } from './athlete-starting-pose.js'
import { validateFormation } from './athlete-contact-validation.js'

export function createRaceFormation(equipment,paint) {
  const group=new Group(), create=createAthleteFactory()
  const entries=assignLanes().map(assignment=>{
    const model=create()
    group.add(model.root)
    const presentation=applyPresentation(model,assignment.identity)
    const crouch=()=>applyStartingPose(model,assignment.block)
    const neutral=()=>{
      resetAthletePose(model)
      // Inspect the standing kit behind the rail, with both shoes on the track.
      model.root.position.x=assignment.block.startX-1.6
      model.root.updateWorldMatrix(true,true)
    }
    crouch()
    return {assignment,model,presentation,neutral,crouch,dispose() {
      presentation.dispose()
      model.dispose()
    }}
  })
  function dispose() {
    entries.forEach(e=>e.dispose())
    group.removeFromParent()
  }
  const results=validateFormation(entries,equipment,paint)
  const errors=results.flatMap(r=>r.errors)
  if (errors.length) {
    dispose()
    throw new Error('Formation constraints: '+errors.join(', '))
  }
  return {group,entries,results,dispose}
}
