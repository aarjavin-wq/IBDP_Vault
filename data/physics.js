IBV.add({
  id: "physics",
  syllabus: "Guide for first assessment 2025",
  intro: [
    "Physics is organised into five themes (A–E). Subtopics marked **HL** are additional higher level content. Use the IB **data booklet** in the exam — know what's in it and what isn't.",
    "",
    "AI-assisted revision notes and original practice questions. Videos are supplementary."
  ],
  assessment: [
    [
      "Paper 1",
      "2 h · Paper 1A multiple-choice + Paper 1B data-based questions",
      "36%"
    ],
    [
      "Paper 2",
      "2 h 30 · short-answer and extended-response questions",
      "44%"
    ],
    [
      "Internal assessment",
      "Scientific investigation (report of max 3,000 words)",
      "20%"
    ]
  ],
  generalTips: [
    "Always show the equation, substitution, answer and unit.",
    "Give final answers to an appropriate number of significant figures (match the data).",
    "Read graphs carefully: check the axes' units and powers of ten."
  ],
  units: [
    {
      title: "A. Space, time and motion",
      topics: [
        {
          num: "A.1",
          title: "Kinematics",
          summary: [
            "Kinematics describes motion using displacement $s$, velocity $v$, acceleration $a$ and time $t$.",
            "",
            "### Equations of motion (constant acceleration)",
            "$$v = u + at$$",
            "$$s = ut + \\tfrac{1}{2}at^2$$",
            "$$v^2 = u^2 + 2as$$",
            "$$s = \\frac{(u+v)}{2}t$$",
            "",
            "### Graphs",
            "- Gradient of a displacement–time graph = velocity",
            "- Gradient of a velocity–time graph = acceleration",
            "- Area under a velocity–time graph = displacement",
            "",
            "### Projectile motion (no air resistance)",
            "Treat horizontal and vertical motion separately: horizontal velocity is constant; vertical acceleration is $g = 9.8\\ \\text{m s}^{-2}$ downwards.",
            "",
            "A change in direction can reduce displacement even as distance increases.",
            "",
            "### Worked example",
            "A runner moves at +4 m/s for 3 s and −2 m/s for 2 s. Displacement is 12 − 4 = 8 m.",
            "",
            "[YouTube - A.1 Kinematics](https://www.youtube.com/watch?v=My93lTde2FE)"
          ],
          terms: [
            [
              "Displacement",
              "Distance moved in a particular direction (vector)."
            ],
            [
              "Velocity",
              "Rate of change of displacement (vector)."
            ],
            [
              "Speed",
              "Rate of change of distance (scalar)."
            ],
            [
              "Acceleration",
              "Rate of change of velocity."
            ],
            [
              "Signed area",
              "Area below the time axis counts negatively."
            ]
          ],
          questions: [
            {
              q: "A car accelerates uniformly from rest to $20\\ \\text{m s}^{-1}$ in 8.0 s. Calculate the distance travelled.",
              marks: 2,
              a: [
                "Using $s = \\frac{(u+v)}{2}t$:",
                "Substitute: $s = \\frac{(0+20)}{2} \\times 8.0$",
                "Therefore, $s = 80\\ \\text{m}$"
              ]
            },
            {
              q: "A runner moves at +4 m/s for 3 s, then −2 m/s for 2 s. Find the total distance travelled.",
              a: "Add the magnitudes of the two displacements. 12 + 4 = 16 m."
            }
          ],
          tips: [
            "Choose a positive direction first."
          ]
        },
        {
          num: "A.2",
          title: "Forces and momentum",
          summary: [
            "Momentum is a vector. The area under a resultant force–time graph gives impulse. Total momentum is conserved when external impulse is negligible.",
            "",
            "### Worked example",
            "A 0.20 kg ball rebounds from +5 to −3 m/s. Its impulse is 0.20(−3 − 5) = −1.6 N s.",
            "",
            "[YouTube - A.2 Forces and momentum](https://www.youtube.com/watch?v=bf-Z3l7GXws)"
          ],
          terms: [
            [
              "Impulse",
              "Change in momentum, measured in N s."
            ]
          ],
          questions: [
            {
              q: "A 0.20 kg ball rebounds from +5 to −3 m/s in 0.040 s. Calculate the average resultant force.",
              a: "Divide impulse by time. −1.6/0.040 = −40 N, opposite to the initial motion."
            }
          ],
          tips: [
            "Give the rebound velocity the opposite sign."
          ]
        },
        {
          num: "A.3",
          title: "Work, energy and power",
          summary: [
            "A constant force does work W = Fs cos θ, where θ is the angle to displacement. Power measures the rate of energy transfer.",
            "",
            "### Worked example",
            "A motor lifts 20 kg by 3.0 m in 4.0 s. Useful power = mgh/t = 20 × 9.81 × 3/4 ≈ 147 W.",
            "",
            "[YouTube - A.3 Work, energy and power](https://www.youtube.com/watch?v=1zVaBnWwf6E)"
          ],
          terms: [
            [
              "Efficiency",
              "Useful energy output divided by total energy input."
            ]
          ],
          questions: [
            {
              q: "A motor draws 210 W while lifting 20 kg through 3.0 m in 4.0 s. Calculate its efficiency using g = 9.81 m/s².",
              a: "147.15/210 ≈ 0.70, or 70%."
            }
          ],
          tips: [
            "Compare powers measured over the same interval."
          ]
        },
        {
          num: "A.4",
          title: "Rigid body mechanics",
          hl: true,
          summary: [
            "Torque equals force times perpendicular distance from the axis to its line of action. For a fixed axis, net torque equals moment of inertia times angular acceleration.",
            "",
            "### Worked example",
            "A perpendicular 12 N force acts 0.25 m from a pivot. Torque = 12 × 0.25 = 3.0 N m.",
            "",
            "[YouTube - A.4 Rigid body mechanics](https://www.youtube.com/watch?v=MGdZvfYwcvk)"
          ],
          terms: [
            [
              "Torque",
              "Turning effect of a force about an axis."
            ]
          ],
          questions: [
            {
              q: "A 12 N force acts perpendicularly 0.25 m from a pivot. Find the angular acceleration for I = 0.60 kg m² if no other torque acts.",
              a: "α = 3.0/0.60 = 5.0 rad/s²."
            }
          ],
          tips: [
            "A force directed through the pivot produces zero torque."
          ]
        },
        {
          num: "A.5",
          title: "Galilean and special relativity",
          hl: true,
          summary: [
            "Galilean velocity addition works well at low speeds. In special relativity all inertial observers measure the same vacuum light speed. A moving clock ticks more slowly in the observer’s frame.",
            "",
            "### Worked example",
            "At v = 0.60c, γ = 1/√(1 − 0.60²) = 1.25. Two ticks 4.0 μs apart on board are 5.0 μs apart in the lab.",
            "",
            "[YouTube - A.5 Galilean and special relativity](https://www.youtube.com/watch?v=QzYqVGgdu8M)"
          ],
          terms: [
            [
              "Proper time",
              "Time between two events measured in the frame where they occur at the same position."
            ]
          ],
          questions: [
            {
              q: "A spacecraft of proper length 100 m moves lengthwise at 0.60c relative to a lab. What length does the lab measure?",
              a: "The rest length contracts to 100/1.25 = 80 m."
            }
          ],
          tips: [
            "Identify which frame measures the rest length or proper time."
          ]
        }
      ]
    },
    {
      title: "B. The particulate nature of matter",
      topics: [
        {
          num: "B.1",
          title: "Thermal energy transfers",
          summary: [
            "Energy transfers by conduction, convection and radiation. During heating without a phase change, Q = mcΔT. During a phase change at constant temperature, Q = mL.",
            "",
            "### Worked example",
            "Heating 0.50 kg of water by 10 K takes 0.50 × 4200 × 10 = 21,000 J.",
            "",
            "[YouTube - B.1 Thermal energy transfers](https://www.youtube.com/watch?v=5LgZKj89Zkk)"
          ],
          terms: [
            [
              "Specific heat capacity",
              "Energy needed per kilogram per kelvin of temperature rise."
            ]
          ],
          questions: [
            {
              q: "How long does a 700 W heater take to warm 0.50 kg of water by 10 K without losses? Use c = 4200 J/(kg K).",
              a: "t = Q/P = 21,000/700 = 30 s."
            }
          ],
          tips: [
            "Identify which parts of a heating curve involve a change of state."
          ]
        },
        {
          num: "B.2",
          title: "Greenhouse effect",
          summary: [
            "Earth absorbs sunlight and emits infrared radiation. Greenhouse gases absorb and emit infrared radiation. Increased absorption can initially reduce the energy escaping to space, leading to warming.",
            "",
            "### Worked example",
            "With mean incoming radiation of 340 W/m² and albedo 0.30, absorbed power per area is 340 × 0.70 = 238 W/m².",
            "",
            "[YouTube - B.2 Greenhouse effect](https://www.youtube.com/watch?v=nM-kyF1smOc)"
          ],
          terms: [
            [
              "Albedo",
              "Fraction of incident radiation reflected."
            ]
          ],
          questions: [
            {
              q: "Mean incident radiation is 340 W/m². Calculate how much absorbed power per unit area changes when albedo falls from 0.30 to 0.25.",
              a: "Absorption rises to 255 W/m², an increase of 17 W/m²."
            }
          ],
          tips: [
            "Check whether incoming intensity is already averaged over Earth."
          ]
        },
        {
          num: "B.3",
          title: "Gas laws",
          summary: [
            "For a fixed amount of ideal gas, PV/T is constant. Faster particle motion at higher temperature increases momentum transfer to the walls at constant volume.",
            "",
            "### Worked example",
            "A sealed rigid container at 300 K and 100 kPa reaches 450 K. Pressure becomes 100 × 450/300 = 150 kPa.",
            "",
            "[YouTube - B.3 Gas laws](https://www.youtube.com/watch?v=APiwl_Xp_0Q)"
          ],
          terms: [
            [
              "Ideal gas",
              "A model with negligible particle volume and no intermolecular forces between collisions."
            ]
          ],
          questions: [
            {
              q: "A fixed amount of ideal gas starts at 100 kPa. Find its pressure after the volume doubles at constant temperature.",
              a: "Pressure halves to 50 kPa because PV stays constant."
            }
          ],
          tips: [
            "Use absolute pressure and kelvin."
          ]
        },
        {
          num: "B.4",
          title: "Thermodynamics",
          hl: true,
          summary: [
            "Taking work done by the gas as positive, ΔU = Q − W. The area under a pressure–volume curve gives work done during a quasi-static expansion.",
            "",
            "### Worked example",
            "A gas absorbs 500 J and does 180 J of work. Its internal energy rises by 320 J.",
            "",
            "[YouTube - B.4 Thermodynamics](https://www.youtube.com/watch?v=uJG4jkAlRqU)"
          ],
          terms: [
            [
              "Internal energy",
              "Total microscopic kinetic and potential energy of the particles."
            ]
          ],
          questions: [
            {
              q: "What happens during adiabatic compression when 90 J of work is done on the gas?",
              a: "Q = 0 and W = −90 J. Internal energy rises by 90 J."
            }
          ],
          tips: [
            "State your work sign convention."
          ]
        },
        {
          num: "B.5",
          title: "Current and circuits",
          summary: [
            "Series components share current. Parallel branches share potential difference. Electrical power is P = VI.",
            "",
            "### Worked example",
            "Across 12 V, parallel resistors of 6 Ω and 3 Ω draw 2 A and 4 A. Total current is 6 A, so equivalent resistance is 2 Ω.",
            "",
            "[YouTube - B.5 Current and circuits](https://www.youtube.com/watch?v=r-DMfJZQiXA)"
          ],
          terms: [
            [
              "Resistance",
              "Potential difference divided by current."
            ]
          ],
          questions: [
            {
              q: "A 12 V supply powers 6 Ω and 3 Ω resistors in parallel. Find total power and energy transferred in 10 s.",
              a: "P = 12 × 6 = 72 W. Energy = 72 × 10 = 720 J."
            }
          ],
          tips: [
            "Parallel resistance must be below the smallest branch resistance."
          ]
        }
      ]
    },
    {
      title: "C. Wave behaviour",
      topics: [
        {
          num: "C.1",
          title: "Simple harmonic motion",
          summary: [
            "In simple harmonic motion acceleration is proportional to displacement and directed towards equilibrium. Hence a = −ω²x. Speed peaks at equilibrium.",
            "",
            "### Worked example",
            "For ω = 4.0 rad/s and x = +0.15 m, acceleration is −16 × 0.15 = −2.4 m/s².",
            "",
            "[YouTube - C.1 Simple harmonic motion](https://www.youtube.com/watch?v=-1QZcOyU5aY)"
          ],
          terms: [
            [
              "Angular frequency",
              "Rate of change of phase in radians per second."
            ]
          ],
          questions: [
            {
              q: "An oscillator has angular frequency 4.0 rad/s. Calculate its period.",
              a: "T = 2π/ω = 2π/4 ≈ 1.57 s."
            }
          ],
          tips: [
            "Keep the negative sign in the acceleration equation."
          ]
        },
        {
          num: "C.2",
          title: "Wave model",
          summary: [
            "A wave transfers energy. Its speed is v = fλ. In transverse waves the oscillations are perpendicular to propagation, while longitudinal oscillations are parallel.",
            "",
            "### Worked example",
            "A sound wave at 680 Hz travels at 340 m/s. Its wavelength is 340/680 = 0.50 m.",
            "",
            "[YouTube - C.2 Wave model](https://www.youtube.com/watch?v=dixl38zA3nw)"
          ],
          terms: [
            [
              "Wavelength",
              "Shortest distance between points in phase along the direction of travel."
            ]
          ],
          questions: [
            {
              q: "A 680 Hz wave crosses a stationary boundary into a medium where it travels at 510 m/s. Find its new wavelength.",
              a: "Frequency stays at 680 Hz, so λ = 510/680 = 0.75 m."
            }
          ],
          tips: [
            "Read period from a time graph and wavelength from a distance graph."
          ]
        },
        {
          num: "C.3",
          title: "Wave phenomena",
          summary: [
            "For two coherent sources in phase, constructive interference occurs at whole wavelengths of path difference. Half-integer multiples produce destructive interference.",
            "",
            "### Worked example",
            "Two paths differ by 0.90 m for waves of wavelength 0.60 m. The difference is 1.5 wavelengths, so interference is destructive.",
            "",
            "[YouTube - C.3 Wave phenomena](https://www.youtube.com/watch?v=WwryblPiyKk)"
          ],
          terms: [
            [
              "Coherence",
              "A stable phase difference between waves of the same frequency."
            ]
          ],
          questions: [
            {
              q: "Two coherent sources emit in phase at wavelength 0.60 m. What interference occurs at a path difference of 1.20 m?",
              a: "1.20/0.60 = 2 wavelengths. The waves arrive in phase and reinforce."
            }
          ],
          tips: [
            "Complete cancellation also requires equal amplitudes."
          ]
        },
        {
          num: "C.4",
          title: "Standing waves and resonance",
          summary: [
            "Oppositely travelling waves of equal frequency and amplitude form fixed nodes and antinodes. Resonance produces a large response when a driving frequency approaches a natural frequency.",
            "",
            "### Worked example",
            "A string fixed at both ends has length 0.80 m. Its fundamental wavelength is 1.60 m. At 160 m/s its fundamental frequency is 100 Hz.",
            "",
            "[YouTube - C.4 Standing waves and resonance](https://www.youtube.com/watch?v=y9nfEU9KY0E)"
          ],
          terms: [
            [
              "Node",
              "Point of zero amplitude on a standing wave."
            ]
          ],
          questions: [
            {
              q: "A string fixed at both ends is 0.80 m long. Waves travel at 160 m/s. Find the frequency and wavelength of the third harmonic.",
              a: "Three half-wavelengths fit the string. λ = 1.60/3 ≈ 0.533 m and f = 300 Hz."
            }
          ],
          tips: [
            "Neighbouring nodes are half a wavelength apart."
          ]
        },
        {
          num: "C.5",
          title: "Doppler effect",
          summary: [
            "A sound source approaching a stationary listener emits successive wavefronts from progressively closer points. Their spacing decreases, so observed frequency rises.",
            "",
            "### Worked example",
            "For sound speed 340 m/s and a 500 Hz source approaching at 20 m/s, observed frequency is 500 × 340/(340 − 20) ≈ 531 Hz.",
            "",
            "[YouTube - C.5 Doppler effect](https://www.youtube.com/watch?v=5g74aoNfv2w)"
          ],
          terms: [
            [
              "Doppler shift",
              "Change in observed frequency caused by relative motion along the line of sight."
            ]
          ],
          questions: [
            {
              q: "A 500 Hz source moves directly away from a stationary observer at 20 m/s. Sound travels at 340 m/s. Find the observed frequency.",
              a: "500 × 340/(340 + 20) ≈ 472 Hz."
            }
          ],
          tips: [
            "Check that an approaching source gives a higher frequency."
          ]
        }
      ]
    },
    {
      title: "D. Fields",
      topics: [
        {
          num: "D.1",
          title: "Gravitational fields",
          summary: [
            "Outside a spherical mass, g = GM/r² and points towards the centre. Circular orbital motion requires inward acceleration v²/r.",
            "",
            "### Worked example",
            "At twice Earth’s radius from its centre, field strength is 9.8/4 = 2.45 N/kg.",
            "",
            "[YouTube - D.1 Gravitational fields](https://www.youtube.com/watch?v=sb8gZopppZ8)"
          ],
          terms: [
            [
              "Gravitational field strength",
              "Gravitational force per unit mass."
            ]
          ],
          questions: [
            {
              q: "Find the force on a 60 kg satellite at twice Earth’s radius from its centre. Take surface gravity as 9.8 N/kg.",
              a: "F = mg = 60 × 2.45 = 147 N towards Earth."
            }
          ],
          tips: [
            "Add altitude to the planet’s radius before applying the inverse square law."
          ]
        },
        {
          num: "D.2",
          title: "Electric and magnetic fields",
          summary: [
            "Between large parallel plates away from the edges, E ≈ V/d. Electric fields act on stationary charges. A magnetic field exerts force on a moving charge with a velocity component perpendicular to the field.",
            "",
            "### Worked example",
            "A 120 V difference across 0.030 m gives E = 4000 N/C.",
            "",
            "[YouTube - D.2 Electric and magnetic fields](https://www.youtube.com/watch?v=EWwf2-kheCs)"
          ],
          terms: [
            [
              "Electric field strength",
              "Force per unit positive test charge."
            ]
          ],
          questions: [
            {
              q: "Find the force on a −2.0 μC charge between parallel plates 0.030 m apart with a 120 V potential difference. State its direction relative to the field.",
              a: "F = qE = −0.0080 N along the chosen field axis, so the force opposes the field."
            }
          ],
          tips: [
            "Convert microcoulombs to coulombs."
          ]
        },
        {
          num: "D.3",
          title: "Motion in electromagnetic fields",
          summary: [
            "For perpendicular entry into a uniform magnetic field, the magnetic force supplies centripetal acceleration. The radius is r = mv/(the magnitude of q times B).",
            "",
            "### Worked example",
            "A particle with mass 2 × 10⁻⁶ kg, charge 4 × 10⁻⁶ C and speed 3 m/s enters a 0.50 T field perpendicularly. Its radius is 3 m.",
            "",
            "[YouTube - D.3 Motion in electromagnetic fields](https://www.youtube.com/watch?v=bOg2Nk5xt6s)"
          ],
          terms: [
            [
              "Magnetic force",
              "A force perpendicular to both velocity and magnetic field for a moving charge."
            ]
          ],
          questions: [
            {
              q: "A particle enters a uniform magnetic field perpendicularly. What happens to its circular path and speed if only its charge sign reverses?",
              a: "The path bends the opposite way. Radius and speed stay the same because the force magnitude is unchanged and the force does no work."
            }
          ],
          tips: [
            "Only the perpendicular velocity component determines the helical radius."
          ]
        },
        {
          num: "D.4",
          title: "Induction",
          hl: true,
          summary: [
            "Faraday’s law relates induced emf to the rate of change of flux linkage. Lenz’s law gives the direction opposing the change.",
            "",
            "### Worked example",
            "Flux per turn in a 100-turn coil falls from 0.006 Wb to 0.002 Wb in 0.20 s. Mean emf magnitude = 100 × 0.004/0.20 = 2 V.",
            "",
            "[YouTube - D.4 Induction](https://www.youtube.com/watch?v=bPYD2KOlDLQ)"
          ],
          terms: [
            [
              "Magnetic flux",
              "Product of field strength, area and cosine of the angle between the field and the surface normal."
            ]
          ],
          questions: [
            {
              q: "The flux per turn in a 100-turn coil falls from 0.006 Wb to 0.002 Wb in 0.050 s. Calculate the mean induced emf magnitude.",
              a: "The change is four times faster, so mean emf magnitude is 8 V."
            }
          ],
          tips: [
            "Check whether the question already gives flux linkage."
          ]
        }
      ]
    },
    {
      title: "E. Nuclear and quantum physics",
      topics: [
        {
          num: "E.1",
          title: "Structure of the atom",
          summary: [
            "Atoms have discrete energy levels. An emitted photon carries the difference between the initial and final levels. A sufficiently large energy input can remove an electron entirely.",
            "",
            "### Worked example",
            "A transition from −3.4 eV to −13.6 eV emits a photon of energy 10.2 eV.",
            "",
            "[YouTube - E.1 Structure of the atom](https://www.youtube.com/watch?v=y8YMsfPigCY)"
          ],
          terms: [
            [
              "Excitation",
              "An electron moving to a higher bound energy level."
            ]
          ],
          questions: [
            {
              q: "How much energy is required to ionise hydrogen from −3.4 eV?",
              a: "The free electron threshold is 0 eV, so the minimum input is 3.4 eV."
            }
          ],
          tips: [
            "Draw an arrow down for emission and up for absorption."
          ]
        },
        {
          num: "E.2",
          title: "Quantum physics",
          hl: true,
          summary: [
            "Photon energy is hf. In the photoelectric effect, maximum electron kinetic energy equals photon energy minus the work function when emission occurs.",
            "",
            "### Worked example",
            "A 4.5 eV photon strikes a surface with work function 2.0 eV. Maximum kinetic energy is 2.5 eV.",
            "",
            "[YouTube - E.2 Quantum physics](https://www.youtube.com/watch?v=dp6678DXQkQ)"
          ],
          terms: [
            [
              "Work function",
              "Minimum energy needed to remove an electron from a material’s surface."
            ]
          ],
          questions: [
            {
              q: "Photons of energy 4.5 eV strike a surface with work function 2.0 eV. Find the stopping potential magnitude. Would brighter light at the same frequency change it?",
              a: "2.5 V stops the fastest electrons. Greater intensity can increase photocurrent but leaves maximum kinetic energy unchanged."
            }
          ],
          tips: [
            "Below threshold frequency, increasing intensity alone cannot cause single-photon emission."
          ]
        },
        {
          num: "E.3",
          title: "Radioactive decay",
          summary: [
            "Individual decays are random. The activity of a large sample falls exponentially. Subtract background count rate before finding half-life.",
            "",
            "### Worked example",
            "A detector reads 420 counts/min with background 20. After two half-lives the net rate is 400/4 = 100 counts/min. The detector reads 120.",
            "",
            "[YouTube - E.3 Radioactive decay](https://www.youtube.com/watch?v=P_44sWTZoe8)"
          ],
          terms: [
            [
              "Half-life",
              "Time for the expected number of undecayed nuclei to halve."
            ]
          ],
          questions: [
            {
              q: "A detector initially reads 420 counts/min including a constant background of 20 counts/min. How many half-lives pass before the reading reaches 70 counts/min?",
              a: "Net rate = 70 − 20 = 50. The original 400 halves to 200, 100 and 50 in three half-lives."
            }
          ],
          tips: [
            "Add background back only when asked for the detector reading."
          ]
        },
        {
          num: "E.4",
          title: "Fission",
          summary: [
            "A heavy nucleus splitting into more tightly bound fragments releases energy. The total rest mass falls and the energy released is Δmc². Released neutrons can cause further fissions.",
            "",
            "### Worked example",
            "A mass decrease of 0.20 u corresponds to 0.20 × 931.5 ≈ 186 MeV.",
            "",
            "[YouTube - E.4 Fission](https://www.youtube.com/watch?v=VABc7abyTzg)"
          ],
          terms: [
            [
              "Binding energy",
              "Energy needed to separate a nucleus into free nucleons."
            ]
          ],
          questions: [
            {
              q: "Convert 186 MeV into joules using 1 eV = 1.60 × 10⁻¹⁹ J.",
              a: "186 × 10⁶ × 1.60 × 10⁻¹⁹ ≈ 2.98 × 10⁻¹¹ J."
            }
          ],
          tips: [
            "Include all emitted particles when comparing masses."
          ]
        },
        {
          num: "E.5",
          title: "Fusion and stars",
          summary: [
            "Fusion of light nuclei releases energy in main-sequence stars. Gravity pulls inward while a pressure gradient supports the star. Observed brightness decreases with distance according to b = L/(4πd²).",
            "",
            "### Worked example",
            "Two stars have equal luminosity. The star three times farther away appears one ninth as bright.",
            "",
            "[YouTube - E.5 Fusion and stars](https://www.youtube.com/watch?v=L6zmrIFmHKo)"
          ],
          terms: [
            [
              "Luminosity",
              "Total energy radiated per second by a star."
            ]
          ],
          questions: [
            {
              q: "A second star is twice as far away but appears equally bright. Compare luminosities.",
              a: "Its luminosity must be four times greater because the distance squared increases by four."
            }
          ],
          tips: [
            "Distinguish the star’s total power from the power received per square metre."
          ]
        }
      ]
    }
  ]
});
