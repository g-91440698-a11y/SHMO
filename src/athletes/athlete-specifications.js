// Engineering dimensions in metres. Local +X forward, +Y up, +Z right.
// Profiles run from bottom to top: y, full depth, full width, forward offset, colour.
const skin = 0xb87955, hair = 0x29232a, vest = 0x146677, navy = 0x192d45
const white = 0xf4f1df, trim = 0x64d7c5
function freeze(value) {
  if (value && typeof value === 'object') Object.values(value).forEach(freeze)
  return Object.freeze(value)
}
export function createAthleteSpecifications() {
  const ankle = 0.078125
  const pivots = {
    root: [null,0,0,0], pelvis: ['root',0,.94,0], torso: ['pelvis',0,.08,0],
    neck: ['torso',0,.42,0], head: ['neck',.012,.09,0]
  }
  for (const [side,s] of [['left',-1],['right',1]]) {
    pivots[side+'Shoulder'] = ['torso',0,.385,s*.19]
    pivots[side+'Elbow'] = [side+'Shoulder',-.02,-.3,s*.047]
    pivots[side+'Wrist'] = [side+'Elbow',.036,-.255,s*.014]
    pivots[side+'Hip'] = ['pelvis',0,0,s*.091]
    pivots[side+'Knee'] = [side+'Hip',.012,-.43,s*.012]
    pivots[side+'Ankle'] = [side+'Knee',-.012,ankle-.51,s*.009]
  }
  const profiles = {
    head: [[-.015,.075,.075,.036,skin],[.014,.154,.124,.016],[.075,.192,.158,.006],
      [.113,.197,.16,0],[.148,.196,.158,0,hair],[.19,.154,.135,-.009],[.216,.071,.072,-.01],[.22,.001,.001,-.01]],
    neck: [[-.02,.125,.136,0,skin],[.045,.104,.102,0],[.105,.11,.11,0]],
    torso: [[-.035,.19,.274,0,vest],[.07,.182,.26,0],[.21,.206,.32,0],
      [.312,.232,.372,.007],[.33,.232,.376,.006,trim],[.343,.232,.38,.005,vest],
      [.382,.201,.401,0],[.41,.15,.27,0],[.425,.12,.133,0]],
    pelvis: [[-.058,.152,.242,0,navy],[.019,.217,.326,-.008],[.093,.201,.29,0],[.105,.193,.277,0]],
    UpperArm: [[-.336,.046,.046,-.02,skin],[-.298,.083,.078,-.02],[-.153,.102,.094,-.009],
      [-.057,.118,.112,0],[.005,.115,.109,0],[.044,.068,.064,0],[.052,.001,.001,0]],
    Forearm: [[-.27,.055,.048,.036,skin],[-.228,.059,.052,.033],[-.086,.092,.079,.012],
      [0,.083,.076,0],[.024,.044,.04,0]],
    Hand: [[-.168,.024,.018,.019,skin],[-.148,.066,.031,.018],[-.069,.085,.044,.011],[.01,.055,.047,0]],
    Thigh: [[-.471,.065,.068,.012,skin],[-.423,.109,.11,.012],[-.315,.143,.133,.01],
      [-.19,.17,.148,.004],[-.189,.182,.16,.004,navy],[-.17,.184,.161,.004,trim],
      [-.16,.185,.162,.004,navy],[0,.213,.161,-.005],[.05,.169,.147,0]],
    Shin: [[-.45,.052,.051,-.012,skin],[-.392,.068,.06,-.01],[-.25,.089,.082,-.019],
      [-.139,.127,.11,-.018],[0,.108,.108,0],[.023,.087,.09,0]],
    Foot: [[-ankle,.26,.101,.066,navy],[-.066,.273,.108,.066,white],[-.047,.267,.106,.065],
      [-.04,.265,.105,.064,vest],[-.015,.222,.102,.042],[.018,.135,.094,.002],[.036,.099,.083,-.009,white]]
  }
  return freeze({height:1.75, pivots, profiles})
}
export const body = createAthleteSpecifications()
