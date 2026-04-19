// engines.js — all engine data
window.ENGINES = {

  liquid: {
    id: 'liquid',
    name: 'Conventional Liquid Rocket',
    source: 'NASA',
    sourceClass: 'nasa',
    notes: [
      'NOTES INSERTED HERE'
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
      'NOTES INSERTED HERE'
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
      'NOTES INSERTED HERE'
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
      'NOTES INSERTED HERE'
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
        'NOTES INSERTED HERE'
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
