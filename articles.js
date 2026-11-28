window.PAPER = {
  name: "Dispatchers",
  sections: [
    { slug: "world", label: "World" },
    { slug: "us", label: "U.S." },
    { slug: "politics", label: "Politics" },
    { slug: "business", label: "Business" },
    { slug: "opinion", label: "Opinion" },
    { slug: "tech", label: "Tech" },
    { slug: "science", label: "Science" },
    { slug: "health", label: "Health" },
    { slug: "arts", label: "Arts" },
    { slug: "sports", label: "Sports" },
  ],
  articles: [
    {
      slug: "f1-2026-aerodynamics-in-ten-pictures",
      title: "F1’s Aerodynamic Reset, in Ten Pictures",
      dek: "Smaller cars, wings that move, a flatter floor, and an FIA already planning what replaces it all in 2030.",
      section: "sports",
      kicker: "Formula 1",
      byline: "Staff",
      publishedAt: "2026-11-28T12:00:00.000Z",
      image: "hero.svg",
      imageAlt: "Side view of a 2026 Formula 1 car with airflow lines passing over it",
      imageCaption: "Diagrams: Dispatchers. Figures from Formula 1, Pirelli and the FIA as reported by the outlets listed at the end.",
      lead: true,
      body: [
        {
          type: "figure",
          src: "01-dimensions.svg",
          alt: "Top view of a 2026 F1 car over a slightly larger dashed 2025 outline",
        },
        {
          type: "figure",
          src: "02-weight.svg",
          alt: "Bar chart: minimum weight 800 kg in 2025, 768 kg in 2026",
        },
        {
          type: "figure",
          src: "03-tyres.svg",
          alt: "Front and rear tyres shown head-on, each narrower than its 2025 outline",
        },
        {
          type: "figure",
          src: "04-floor.svg",
          alt: "Rear cross-sections: 2025 floor with deep tunnels, 2026 flatter floor",
        },
        {
          type: "figure",
          src: "05-front-wing.svg",
          alt: "Two top views of a front corner: 2025 airflow thrown outward, 2026 airflow turned inward",
        },
        {
          type: "figure",
          src: "06-corner-mode.svg",
          alt: "Side view of a 2026 car with front and rear wing flaps closed, arrows pushing the car down",
        },
        {
          type: "figure",
          src: "07-straight-mode.svg",
          alt: "Side view of a 2026 car with front and rear wing flaps flattened and smooth airflow",
        },
        {
          type: "figure",
          src: "08-overtake-mode.svg",
          alt: "Two cars less than one second apart; the chasing car gets 0.5 megajoules of extra energy",
        },
        {
          type: "figure",
          src: "09-qatar.svg",
          alt: "57 lap blocks: two 27-lap stints cover 54 laps, leaving 3, so two stops are needed",
        },
        {
          type: "figure",
          src: "10-2030.svg",
          alt: "Timeline from DRS in 2025 to active aero in 2026 to a proposed push-to-pass system in 2030",
        },
        { type: "h2", text: "Sources" },
        {
          type: "refs",
          items: [
            {
              title: "Formula 1 — The beginner’s guide to the 2026 regulations",
              url: "https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-2026-regulations.6j0tS0hrHG2T01tpmK6XYz",
            },
            {
              title: "Motor Sport Magazine — How F1 2026’s new active aero will work without DRS",
              url: "https://www.motorsportmagazine.com/articles/single-seaters/f1/how-f1-2026s-new-active-aero-will-work-without-drs/",
            },
            {
              title: "Motorsport.com via Yahoo Sports — FIA explores DRS return alongside push-to-pass for F1’s V8 engines (Nov 28, 2026)",
              url: "https://sports.yahoo.com/f1/articles/fia-explores-drs-return-alongside-120446292.html",
            },
            {
              title: "GPblog via Yahoo Sports — Qatar GP could expose a major weakness in F1’s 2026 cars (Nov 26, 2026)",
              url: "https://sports.yahoo.com/f1/articles/qatar-gp-could-expose-major-023000683.html",
            },
          ],
        },
      ],
    },
    {
      slug: "physics-of-a-baseball-pitch",
      title: "The Physics That Steers a Baseball Pitch",
      dek: "A pitch looks like talent. After release, it is a short, measurable argument among gravity, drag, and spin.",
      section: "science",
      kicker: "Physics",
      byline: "Staff",
      publishedAt: "2026-10-10T12:00:00.000Z",
      image:
        "pitch.jpg",
      imageAlt: "A baseball in midair above a field",
      imageCaption: "From the kinetic chain to the wake behind the ball, the path is built twice: once by the body, then by air.",
      lead: true,
      featured: true,
      body: [
        {
          type: "p",
          text: "Before the ball even reaches home plate, a pitcher’s body sets everything in motion. In just a few milliseconds, the kinetic chain kicks in. Energy moves in a clear path, starting at the ground. It then travels through the hips and the trunk, and it finally reaches the arm and the hand. That transfer helps the arm swing forward with very high speed, like something you would see in top mechanical systems.",
        },
        {
          type: "p",
          text: "Once the ball is out of the pitcher’s hand, the story changes. The body is no longer driving the play. Physics takes over right away. A pitch can be looked at in two parts. First, the pitcher gives the ball its early speed and its spin. After the release, gravity and other changing forces keep shaping where the ball goes. By looking at how body movement connects to airflow and forces, you can see how a basic throw turns into a real example of physics at work.",
        },
        {
          type: "pre",
          text: `                         [ Body Motion ]

               Legs -> Torso -> Shoulder -> Fingers
                              |
                              v
                       [ Release Point ]

                  Speed Vector (v) + Spin Vector (ω)
                              |
             +----------------+----------------+
             |                                 |
             v                                 v

   [ Gravitational Pull ]             [ Aerodynamic Forces ]

         F_g = m * g                  F_D (Drag) & F_M (Magnus)

        (Pulls Downward)             (Air Friction & Pressure)

             |                                 |
             +----------------+----------------+
                              |
                              v

                     [ Net Path of Ball ]

                  Combined Vector Trajectory`,
        },
        {
          type: "analysis",
          label: "Watch the logic in the diagram",
          paragraphs: [
            "The flowchart is useful, but it can be misread. Gravity and aerodynamic forces do not draw two separate paths that we later average. They act at the same time. At every instant after release, the net force is the vector sum $\\vec{F}_{\\text{net}} = m\\vec{g} + \\vec{F}_D + \\vec{F}_M$. The visible curve is the time integral of the acceleration that net force produces, not a collage of three independent flights.",
            "A second trap: “body motion” does not keep pushing after release. Applied force from the fingers ends at the release point. What remains on the ball is gravity plus air.",
          ],
        },
        { type: "h2", text: "1. The Arm Motion & Initial Force" },
        {
          type: "p",
          text: "The pitch begins long before the ball leaves the hand, starting with the pitcher pushing against the mound. By Newton’s Third Law, the ground exerts an equal and opposite reaction force on the body — the ground reaction force. This energy is transferred upward through the legs, up the core, and into the torso and shoulder, acting as a synchronized kinetic chain that whips the arm forward.",
        },
        {
          type: "p",
          text: "Before the ball is released, this entire sequence concentrates explosive power into the fingertips, determining the ball’s initial velocity vector ($\\vec{v}$) and spin vector ($\\vec{\\omega}$).",
        },
        {
          type: "analysis",
          label: "Example analysis: why the chain matters",
          paragraphs: [
            "If a pitcher tried to “arm” a 95 mph fastball from a still torso, the shoulder would have to supply almost all of the work. That is not how elite delivery works. The back leg drives into the rubber; the pelvis rotates; the trunk follows later, like the crack of a whip. Each segment speeds up as the one before it slows, so angular velocity stacks toward the hand.",
            "That is not mysticism. It is sequenced rotation plus the ground reaction force as the first external push. The fallacy to avoid is treating the fingers as the only engine. The fingers are the last clutch. They apply force to the ball, but most of the kinetic energy was already stored in the moving arm.",
          ],
        },
        { type: "h3", text: "Force and Acceleration" },
        { type: "p", text: "Applying Newton’s Second Law:" },
        { type: "math", text: "\\vec{F} = m \\vec{a}" },
        {
          type: "p",
          text: "A standard baseball has a mass ($m$) of about $142 \\text{ grams}$ ($0.142 \\text{ kg}$). To accelerate the ball from rest to $95 \\text{ mph}$ ($42.5 \\text{ m/s}$) in under a second, the fingers must apply a strong, rapid forward force.",
        },
        {
          type: "analysis",
          label: "Example analysis: put numbers on $F = ma$",
          paragraphs: [
            "“Under a second” is true and also too loose. The whole delivery lasts about a second. The ball itself is sped up over a much shorter contact window, on the order of $0.01$ to $0.02$ seconds as it rolls off the fingers.",
            "Use the longer window first, as a lower bound. Average acceleration to $42.5\\text{ m/s}$ in $0.5\\text{ s}$ is $a = 85\\text{ m/s}^2$, so $F = ma \\approx 12\\text{ N}$ — only about $2.7$ pounds of force. That cannot be the real peak, because the ball is not being shoved for half a second.",
            "Now use a $0.015\\text{ s}$ contact. Then $a \\approx 2.8\\times 10^3\\text{ m/s}^2$ and $F \\approx 400\\text{ N}$, roughly $90$ pounds of force. The lesson is not a single magic number. The lesson is that $F = ma$ only means something once you name the time interval. Peak force is large because contact is brief.",
          ],
        },
        { type: "h3", text: "Creating Spin (Torque)" },
        {
          type: "p",
          text: "The transition from whole-body movement to the ball’s trajectory comes down to the final milliseconds at the fingertips, governed by the principles of impulse and momentum. As the arm drives forward, the fingers exert a force ($\\vec{F}$) over a brief contact duration ($\\Delta t$), delivering a total linear impulse",
        },
        { type: "math", text: "\\vec{J} = \\int \\vec{F}\\, dt = \\Delta \\vec{p}" },
        {
          type: "p",
          text: "that increases the ball’s linear momentum and sets its initial velocity. Simultaneously, the pitcher generates spin by applying this force slightly off the ball’s center of mass, producing a torque $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$. This off-center force creates an angular impulse that imparts angular momentum ($\\vec{L}$), establishing the ball’s spin vector ($\\vec{\\omega}$).",
        },
        {
          type: "p",
          text: "Ultimately, by carefully controlling both the force magnitude and the exact point of contact at release, the pitcher determines both how fast the baseball travels and how aggressively it will break. This off-center push causes the ball to spin rapidly, which is measured in revolutions per minute (RPM).",
        },
        {
          type: "analysis",
          label: "Example analysis: impulse, not a lasting shove",
          paragraphs: [
            "A common slip is writing impulse as $J = F\\Delta t = p$. That equates impulse with momentum, not with the change in momentum. A ball already moving in the hand has momentum before the last push. What the fingers add is $\\Delta p$.",
            "Spin is the same idea in rotation. Torque off-center does not “paint” a curve onto the ball in midair. It only sets $\\vec{\\omega}$ at release. After that, seams and air convert that spin into a side force. If the force passed through the center of mass, you would get speed with little spin — a heavy, true gyroball-like misfire rather than a sharp breaker.",
            "Worked sketch: a $2{,}400$ RPM fastball is $40$ revolutions per second, or $\\omega \\approx 250\\text{ rad/s}$. That rotation is already decided before gravity or Magnus has time to act.",
          ],
        },
        { type: "h2", text: "2. The Constant Pull of Gravity" },
        {
          type: "p",
          text: "The second the baseball leaves the pitcher’s hand, gravity pulls it downward toward the Earth at a constant acceleration:",
        },
        { type: "math", text: "\\vec{a}_g = -9.81\\,\\text{m/s}^2" },
        { type: "h3", text: "Calculating Vertical Drop" },
        {
          type: "p",
          text: "We can figure out how far the ball falls using the kinematic displacement equation:",
        },
        { type: "math", text: "\\Delta y = v_{0y} t - \\tfrac{1}{2} g t^2" },
        { type: "h3", text: "Time in the Air" },
        {
          type: "p",
          text: "A $95\\text{ mph}$ fastball takes only about $0.42$ seconds to travel the $60.5$ feet ($18.44$ meters) to home plate. In that brief window, pure gravity pulls the ball down by about $2.8$ feet ($0.86$ meters). Slower pitches take longer to reach the plate, giving gravity more time to pull them down further.",
        },
        {
          type: "p",
          text: "For example: a $95\\text{ mph}$ fastball takes about $0.42$ seconds to travel $60.5$ feet, during which pure gravity would pull it down by roughly $2.8$ feet. In reality, however, drag and lift mean acceleration is never constant, as air resistance and the spinning seams continuously alter the forces acting on the ball. Because these dynamic variables change every millisecond, simple algebra cannot solve the full trajectory; instead, numerical simulations (like breaking the flight into thousands of micro-steps in Python) are required to accurately compute how a high-spin fastball resists gravity and defies a straight-line path.",
        },
        {
          type: "analysis",
          label: "Example analysis: the 2.8-foot drop is a counterfactual",
          paragraphs: [
            "Do the gravity-only arithmetic with $v_{0y} = 0$ and $t = 0.42\\text{ s}$:",
            "$\\Delta y = -\\tfrac{1}{2}(9.81)(0.42)^2 \\approx -0.86\\text{ m} \\approx -2.8\\text{ ft}$. The algebra is consistent. What it describes is a vacuum drop with no initial downward speed.",
            "Two corrections keep this from becoming a fallacy. First, the rubber-to-plate distance is $60.5$ feet, but the ball is released a few feet in front of the rubber. Flight distance is closer to $55$ feet, which is why $0.42\\text{ s}$ is a fair flight time even though $18.44/42.5 \\approx 0.43\\text{ s}$. Second, backspin on a four-seam fastball adds an upward Magnus force, so the real drop is less than $2.8$ feet. Curveball topspin adds to gravity, so the real drop is more. Gravity is constant; the path is not a gravity-only parabola.",
            "A changeup at $85\\text{ mph}$ needs more time, near $0.47\\text{ s}$ over the same flight. Gravity-only drop scales with $t^2$, so $(0.47/0.42)^2 \\approx 1.25$, about $3.5$ feet of vacuum drop before you even add weaker lift. That is one reason a well-thrown changeup “falls off the table” even if the arm looks the same.",
          ],
        },
        { type: "h2", text: "3. Air Resistance and the Magnus Effect (Pitch Break)" },
        {
          type: "p",
          text: "As the baseball moves through the air (air density $\\rho \\approx 1.225\\,\\text{kg/m}^3$), the air pushes back against it and interacts with its spin.",
        },
        { type: "h3", text: "Drag Force ($\\vec{F}_D$)" },
        {
          type: "p",
          text: "Air friction acts directly opposite to the ball’s movement, slowing it down by about $8\\text{–}10\\%$ by the time it reaches the batter:",
        },
        { type: "math", text: "F_D = \\tfrac{1}{2} C_D \\rho A v^2" },
        {
          type: "p",
          text: "where $C_D$ is the drag coefficient, $A$ is the ball’s front surface area, $v$ is its speed, and $\\rho$ is air density.",
        },
        {
          type: "analysis",
          label: "Example analysis: drag is not a gentle breeze",
          paragraphs: [
            "Because drag scales with $v^2$, a $98\\text{ mph}$ fastball feels much more air than an $82\\text{ mph}$ curve. That is why a high-velocity pitch loses several miles per hour of speed and why $C_D$ is not a decoration in the formula. Seams also matter: they can trip the boundary layer and change $C_D$ with speed, which is one reason baseball trajectories are messier than smooth-sphere textbook problems.",
            "Do not read “slows 8–10%” as “the batter sees 8–10% less break.” Slowing changes the time of flight, which then gives gravity and Magnus a different interval to work. Drag and break are coupled, not separate chapters.",
          ],
        },
        { type: "h3", text: "The Magnus Effect ($\\vec{F}_M$)" },
        {
          type: "p",
          text: "When a spinning ball flies through the air, it drags a thin layer of air along with its raised seams. This creates a pressure difference between the top and bottom of the ball.",
        },
        { type: "h3", text: "Air Pressure Difference" },
        {
          type: "p",
          text: "While a simplified explanation often attributes the Magnus effect to air simply moving faster over one side of the ball, the true physical mechanism is a complex fluid-dynamic interplay governed by the baseball’s raised seams and boundary-layer behavior. As the baseball rotates, it drags a thin layer of air along its surface; on the side spinning with the incoming airflow, this boundary layer remains attached longer, while on the side spinning against it, turbulence causes the airflow to separate prematurely.",
        },
        {
          type: "p",
          text: "This differential separation creates net circulation around the ball and a pronounced wake asymmetry as the trailing air is heavily deflected in one direction. Consequently, by Newton’s Third Law, this deflection forces the ball to experience an equal and opposite reaction, turning microscopic surface friction and pressure differences into macroscopic trajectory deviations like an apparently rising fastball or a sharp slider break.",
        },
        {
          type: "p",
          text: "Rotation changes the airflow and the locations where the boundary layer separates from the ball’s surface. Those separation points are not symmetric. One side of the ball keeps the flow glued on longer; the other side sheds it early. The result is an asymmetric wake: a lopsided trail of swirling, slower air behind the ball, skewed toward the side of earlier separation.",
        },
        {
          type: "p",
          text: "That wake is the public record of the pressure field. Where the flow stays attached, surface pressure tends to stay lower as air is sped along with the spin. Where the flow separates early, a broader region of higher pressure builds on that face of the ball. High pressure then pushes toward low pressure, but it is more accurate to say the ball is reacting to having thrown a mass of air the other way. The wake goes one direction; the Magnus force goes the opposite way.",
        },
        {
          type: "p",
          text: "Seams make this sharper than it would be on a smooth sphere. Each raised stitch is a tripwire. They help the boundary layer turn turbulent, change how stubbornly it clings, and lock the pressure pattern to the orientation of the spin axis. That is why a four-seam rotation “cuts” the air differently from a two-seam or a slider’s tilted axis, even when the radar gun reads a similar speed.",
        },
        {
          type: "analysis",
          label: "Example analysis: the Bernoulli shortcut, and where it fails",
          paragraphs: [
            "The classroom slogan is: faster air, lower pressure, lift. It is not entirely false as a pressure-map description, and the diagram below still uses it as a sketch. It becomes a fallacy when it is offered as the cause. Faster air on one side is a symptom of the circulation and the delayed separation, not a complete engine by itself.",
            "A second fallacy is the “rising fastball.” Backspin can reduce drop, sometimes by a foot or more relative to a non-spinning ball. It does not overpower gravity for a typical pitch. Trackman-style data show fastballs still arriving below the release height. The jump is in the batter’s prediction: the brain expects the 2.8-foot vacuum drop, not the smaller real drop.",
            "Picture the wake of a four-seam fastball with backspin. Air in the wake is washed downward. The ball is therefore pushed upward. For a 12–6 curveball the wake is washed upward and the ball is shoved down. Same law, opposite spin axis.",
          ],
        },
        { type: "h3", text: "Deflection (Magnus Force)" },
        {
          type: "p",
          text: "High pressure pushes toward low pressure. This creates a physical push, or lift force, perpendicular to the direction the ball is flying:",
        },
        { type: "math", text: "\\vec{F}_M = S(\\vec{\\omega} \\times \\vec{v})" },
        {
          type: "p",
          text: "where $\\vec{\\omega}$ is the ball’s spin vector, $\\vec{v}$ is its velocity vector, and $S$ is a factor based on air density and seam texture.",
        },
        {
          type: "pre",
          text: `                     Low Pressure (Faster Air Flow)

                          <-----------------

                       . - ' ' ' - .
                    .                 .      ^ Magnus Force Vector (F_M)
                   /   <- Spin Axis    \\     |
Pitch Direction ==>        (o)          ===
                   \\                     /
                    .                   .
                       ' - . . . - '

                          <-----------------

                    High Pressure (Slower Air Flow)`,
        },
        {
          type: "analysis",
          label: "Example analysis: read the cross product",
          paragraphs: [
            "The form $\\vec{\\omega} \\times \\vec{v}$ is a direction rule. It says the Magnus force is perpendicular to both spin and velocity, which is why break is sideways or up-down rather than a simple speed change. $S$ hides the messy fluid dynamics — density, seam height, roughness, Reynolds number. Treating $S$ as a universal constant is the fallacy; treating the cross product as a compass is fair.",
          ],
        },
        { type: "h2", text: "How Spin Changes Each Pitch Type" },
        { type: "h3", text: "4-Seam Fastball (Backspin)" },
        {
          type: "p",
          text: "Backspin creates an upward Magnus force. This upward push fights against gravity. The ball doesn’t actually rise, but it drops far less than a batter expects, making it look like it “jumped.”",
        },
        { type: "h3", text: "12-6 Curveball (Topspin)" },
        {
          type: "p",
          text: "Topspin creates a downward Magnus force. This pushes the ball down alongside gravity, making the pitch dive sharply right before the plate.",
        },
        { type: "h3", text: "Slider (Sidespin)" },
        {
          type: "p",
          text: "Pushing off the side of the ball creates sideways spin. The Magnus force acts horizontally, causing the ball to break sideways away from the hitter.",
        },
        {
          type: "analysis",
          label: "Example analysis: four pitches, one law",
          paragraphs: [
            "Compare a $95\\text{ mph}$ four-seamer at $2{,}400$ RPM of backspin with an $78\\text{ mph}$ curve at $2{,}800$ RPM of topspin. The fastball has less flight time and an upward Magnus component, so it stays in the upper zone. The curve has more flight time, gravity working longer, and Magnus pointed the same way as gravity, so the last few feet look like a drop off a shelf.",
            "A slider is the easy place to smuggle in a fallacy. Pure gyrospin — spin axis lined up with $\\vec{v}$ — makes $\\vec{\\omega} \\times \\vec{v}$ nearly zero, so Magnus is weak. The sweeping slider that “glides” to the glove side needs a tilt: a mix of sidespin and some forward spin, not gyrospin alone. The table’s “sidespin / gyrospin” label is a scouting shorthand, not two equal sources of horizontal lift.",
            "A changeup often lives in the same velocity band as a slider, but the spin story is different: same-looking arm speed, lower ball speed, lower backspin, weaker upward Magnus. The batter’s fallacy is reading the arm and expecting a fastball’s small drop. Physics delivers extra hang time and extra drop instead.",
          ],
        },
        { type: "h2", text: "Comparison of Key Pitches" },
        {
          type: "table",
          headers: [
            "Pitch Type",
            "Typical Speed",
            "Spin Direction",
            "Magnus Force Vector",
            "Flight Result",
          ],
          rows: [
            [
              "Fastball",
              "93–98 mph",
              "Strong Backspin",
              "Pushes Upward",
              "Resists gravity; stays high in the zone",
            ],
            [
              "Curveball",
              "75–82 mph",
              "Strong Topspin",
              "Pushes Downward",
              "Combines with gravity for a sharp drop",
            ],
            [
              "Slider",
              "82–88 mph",
              "Sidespin / Gyrospin",
              "Pushes Horizontally",
              "Sweeps sideways across the plate",
            ],
            [
              "Changeup",
              "82–88 mph",
              "Low Backspin",
              "Weak Upward Force",
              "Drops due to lower speed and less backspin",
            ],
          ],
        },
        { type: "h2", text: "Key Terms" },
        {
          type: "terms",
          items: [
            {
              id: "ground-reaction-force",
              term: "Ground reaction force",
              definition:
                "The equal and opposite force the mound pushes back with when the pitcher drives into the rubber. By Newton’s Third Law, this is the first external force in the delivery.",
            },
            {
              id: "kinetic-chain",
              term: "Kinetic chain",
              definition:
                "The linked sequence of body segments — legs, hips, torso, shoulder, arm, fingers — that transfers energy in order so the hand is already moving at high speed before it applies force to the ball.",
            },
            {
              id: "torso",
              term: "Torso",
              definition:
                "The trunk of the body. In a pitch it rotates after the pelvis, storing and then releasing rotational energy into the arm.",
            },
            {
              id: "impulse",
              term: "Impulse",
              definition:
                "The integral of force over the brief contact time, equal to the change in the ball’s linear momentum, $\\vec{J} = \\Delta \\vec{p}$.",
            },
            {
              id: "torque",
              term: "Torque",
              definition:
                "The turning effect of an off-center force, $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$. It sets how fast the ball spins.",
            },
            {
              id: "boundary-layer",
              term: "Boundary layer",
              definition:
                "The thin sheet of air stuck to the ball’s surface by viscosity. Spin changes where this layer stays attached and where it peels off.",
            },
            {
              id: "asymmetric-wake",
              term: "Asymmetric wake",
              definition:
                "The lopsided trail of disturbed air behind a spinning ball. The wake is deflected one way; the ball is pushed the other way.",
            },
            {
              id: "magnus-effect",
              term: "Magnus effect",
              definition:
                "The side force on a spinning object moving through a fluid, roughly along $\\vec{\\omega} \\times \\vec{v}$. In pitching it is the main reason for extra drop, “rise,” or glove-side sweep.",
            },
            {
              id: "gyrospin",
              term: "Gyrospin",
              definition:
                "Spin whose axis points nearly along the velocity. It stabilizes like a football spiral and produces little Magnus force, unlike the sidespin that makes a slider sweep.",
            },
          ],
        },
        { type: "h2", text: "References" },
        {
          type: "refs",
          items: [
            {
              title: "Nathan, A. M. — The effect of spin on the flight of a baseball (Am. J. Phys.)",
              url: "http://baseball.physics.illinois.edu/AJP-21199-3-misc-rev-fig.pdf",
            },
            {
              title: "The Physics of Baseball — University of Illinois",
              url: "https://baseball.physics.illinois.edu/",
            },
            {
              title: "NASA Glenn — Beginner’s Guide to Aeronautics (Benson)",
              url: "https://www.grc.nasa.gov/www/k-12/airplane/benson.html",
            },
            {
              title: "NASA Glenn — Lift of a Baseball",
              url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-of-a-baseball/",
            },
            {
              title: "Magnus effect — Wikipedia",
              url: "https://en.wikipedia.org/wiki/Magnus_effect",
            },
          ],
        },
      ],
    },
  ],
};
