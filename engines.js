// engines.js — all engine data
window.ENGINES = {

  liquid: {
    id: 'liquid',
    name: 'Conventional Liquid Rocket',
    source: 'NASA',
    sourceClass: 'nasa',
    notes: [
      'In a conventional rocket, fuel and oxygen are mixed together and exploded in a combustion chamber. This produces hot gas, which is passed through a nozzle to generate thrust. In a liquid rocket, the propellants (fuel and oxygen) are stored separately as liquids in tanks. This would travel to Proxima Centauri in 80,000 years.'
    ],
    stats: [
      { label: 'TRAVEL TIME TO PROXIMA CENTAURI', value: '~80,000 years' },
      { label: 'APPROXIMATE SPEED', value: '37,000 mph' },
      { label: 'PROPELLANT', value: 'Liquid fuel + liquid oxidizer' },
      { label: 'TECHNOLOGY READINESS', value: 'Operational today' }
    ],
    arrivalYears: '80,000',
    arrivalMPH: '37,000',
    sentence: 'Travelling at <strong>37,000 mph</strong>, a conventional liquid rocket would take <strong>80,000 years</strong> to reach Proxima Centauri, the closest star to our solar system.',
    flavor: 'For context: 80,000 years ago, humans were starting to leave Africa.'
  },

  lightsail: {
    id: 'lightsail',
    name: 'Laser Lightsail',
    source: 'NSF',
    sourceClass: 'nsf',
    notes: [
      'The lightsail is a concept that requires you to create a sail out of nanoscopically thin material, which is propelled with an array of ultrapowerful lasers, capable of propelling it at one-fifth of the speed of light. This will travel to Alpha Centauri in 20 years, not 80,000 with the conventional rocket. The sail would need to be designed to handle constant, almost unfathomable light intensity, so it is quite a design challenge.'
    ],
    stats: [
      { label: 'TRAVEL TIME TO PROXIMA CENTAURI', value: '~20 years' },
      { label: 'APPROXIMATE SPEED', value: '134,000,000 mph (0.2c)' },
      { label: 'PROPELLANT', value: 'None — photon pressure' },
      { label: 'TECHNOLOGY READINESS', value: 'Early research phase' }
    ],
    arrivalYears: '20',
    arrivalMPH: '134,000,000',
    sentence: 'Riding a beam of laser light at <strong>0.2× the speed of light</strong>, the lightsail arrives at Proxima Centauri in <strong>20 years</strong>.',
    flavor: 'That\'s 4,000× faster than any spacecraft ever launched.'
  },

  antimatter: {
    id: 'antimatter',
    name: 'Antimatter Engine',
    source: 'NASA',
    sourceClass: 'nasa',
    notes: [
      'Antimatter is a “mirror” particle. It has the same lifespan, but opposite charges and magnetic movement. When an antimatter particle comes in contact with a matter particle, they explode (for lack of a better term). Antimatter costs almost 62.5 trillion dollars per gram, and you need, with the most efficient rocket, 17 grams to get to Proxima Centauri. This makes it way too expensive for consideration in the 21st century, but viable in the 22nd or 23rd.'
    ],
    stats: [
      { label: 'TRAVEL TIME TO PROXIMA CENTAURI', value: '~10 years (est.)' },
      { label: 'APPROXIMATE SPEED', value: '~268,000,000 mph (0.4c)' },
      { label: 'FUEL COST (17g)', value: '$62.5 trillion per gram' },
      { label: 'TECHNOLOGY READINESS', value: '22nd–23rd century' }
    ],
    arrivalYears: '~10',
    arrivalMPH: '268,000,000',
    sentence: 'This can propel a spacecraft at <strong>0.4× the speed of light</strong>, and it would take approximately <strong>10 years</strong>, but costing over a quadrillion dollars in fuel.',
    flavor: 'The time and cost are estimates based on calculations of current data.'
  },

  zpinch: {
    id: 'zpinch',
    name: 'Z-Pinch Fusion Engine',
    source: 'I4IS',
    sourceClass: 'i4is',
    notes: [
      'In a Z- Pinch fusion engine, a high current is driven through plasma, compressing it enough to start nuclear fusion. Nuclear fusion is where two atoms fuse together, creating a burst of energy, because normally, atoms cannot touch because of the magnetic field. This could reach Proxima Centauri in 100 years (4.2 light-years)'
    ],
    stats: [
      { label: 'TRAVEL TIME TO PROXIMA CENTAURI', value: '~100 years' },
      { label: 'APPROXIMATE SPEED', value: '~26,800,000 mph' },
      { label: 'MECHANISM', value: 'Magnetic plasma compression → fusion' },
      { label: 'TECHNOLOGY READINESS', value: 'Advanced concept / prototype' }
    ],
    arrivalYears: '100',
    arrivalMPH: '26,800,000',
    sentence: 'This works by nuclear fusion driven by magnetic compression, covering 4.2 light-years in <strong>100 years</strong>, moving at roughly <strong>26.8 million mph</strong>.',
    flavor: '800× speed improvement over a chemical rocket. The concept has been demonstrated at small scales in lab environments.'
  },

  nuclear: {
    id: 'nuclear',
    name: 'Nuclear Pulse Rocket',
    source: 'ANS',
    sourceClass: 'ans',
    notes: [
        'The nuclear pulse rocket basically drops nukes behind the rocket for propulsion. It would pulse every 6,000 seconds (12 minutes) for the most efficient thrust. A pulse means dropping a bomb in advance, and then, at the time for efficient thrust, detonating it. Theoretically, pulse duration can be extended to 100,000 seconds. You need radiation shielding for the crew. It would take 100-150 years to reach Proxima Centauri.'
    ],
    stats: [
      { label: 'TRAVEL TIME TO PROXIMA CENTAURI', value: '100–150 years' },
      { label: 'APPROXIMATE SPEED', value: '~21,400,000 mph' },
      { label: 'PULSE INTERVAL (OPTIMAL)', value: '6,000 seconds' },
      { label: 'TECHNOLOGY READINESS', value: 'Proven physics, politically frozen' }
    ],
    arrivalYears: '100–150',
    arrivalMPH: '21,400,000',
    sentence: 'Propelled by a chain of nuclear detonations, the pulse rocket reaches Proxima Centauri in <strong>100 to 150 years</strong>, travelling at approximately <strong>21.4 million mph</strong>.',
    flavor: 'Project Orion was a US government program that had a goal of making a rocket like this.'
  }

};
