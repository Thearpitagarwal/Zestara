// Core logic to determine archetype based on quiz answers
export function calculateArchetype(answers) {
  let scores = { energy: 0, gut: 0, immunity: 0, stress: 0, recovery: 0 };
  
  // Weights based on answers
  // Assume answers are objects with predefined mappings. We'll simplify for the MVP based on key words.
  const allAnswers = Object.values(answers).join(" ").toLowerCase();

  if (allAnswers.includes('fatigue') || allAnswers.includes('caffeine')) scores.energy += 3;
  if (allAnswers.includes('bloating') || allAnswers.includes('irregular')) scores.gut += 3;
  if (allAnswers.includes('anxiety') || allAnswers.includes('sleep')) { scores.stress += 2; scores.recovery += 2; }
  if (allAnswers.includes('sick') || allAnswers.includes('cold')) scores.immunity += 3;
  
  // Default points to ensure everyone gets a profile
  scores.energy += 1;
  scores.gut += 1;

  // Determine primary issue
  let maxScore = -1;
  let primaryFocus = '';
  
  Object.entries(scores).forEach(([key, val]) => {
    if (val > maxScore) {
      maxScore = val;
      primaryFocus = key;
    }
  });

  // Archetype Mapping
  const profiles = {
    energy: {
      archetype: "The Depleted Achiever",
      symptoms: "Chronic fatigue, caffeine reliance, afternoon crashes",
      explanation: "Your adrenal system is overtaxed. We need to stabilize your cortisol levels and introduce cellular energy precursors without the jittery crashes of stimulants.",
      blend_focus: ["Morning Adrenal Shot", "Mid-day Matcha Adaptogen", "Evening Nervous System Down-regulator"],
      outcomes: "Sustained focus, natural wakefulness, elimination of the 3PM crash."
    },
    gut: {
      archetype: "The Gut Builder",
      symptoms: "Bloating, inconsistent digestion, nutrient malabsorption",
      explanation: "Your microbiome is lacking diversity, leading to inflammation and poor digestion. We will reseed your gut flora and soothe the intestinal lining.",
      blend_focus: ["Fasted Glutamine Shot", "Digestive Enzyme Booster", "Pre/Probiotic Night Elixir"],
      outcomes: "Flat stomach, predictable digestion, enhanced nutrient uptake."
    },
    stress: {
      archetype: "The Wired & Tired",
      symptoms: "High stress, racing mind, disrupted sleep architecture",
      explanation: "Your nervous system is stuck in sympathetic overdrive. It's crucial we flush excess cortisol and promote GABA production for deep restorative rest.",
      blend_focus: ["Morning Calm Blend", "Focus & Flow Tonic", "Deep Sleep Magnesium Matrix"],
      outcomes: "Emotional resilience, sharp calm focus, unbroken REM sleep."
    },
    immunity: {
      archetype: "The Resilience Seeker",
      symptoms: "Frequent illness, slow recovery, lingering fatigue",
      explanation: "Your immune defenses are compromised. We need to stack powerful antioxidants and systemic anti-inflammatories to build an impenetrable shield.",
      blend_focus: ["Immunity Armor Shot", "Vitamin C Liposomal Blend", "Inflammation Flush"],
      outcomes: "Robust immunity, rapid recovery, systemic vitality."
    },
    recovery: {
      archetype: "The Overtrained Operator",
      symptoms: "Muscle soreness, joint stiffness, plateaued performance",
      explanation: "Your physical output exceeds your nutritional input. We're prioritizing muscle protein synthesis and powerful joint lubricators.",
      blend_focus: ["Pre-workout Vasodilator", "Post-training Amino Matrix", "Nightly Joint Repair"],
      outcomes: "Accelerated healing, increased output, fluid mobility."
    }
  };

  return profiles[primaryFocus] || profiles.energy; // Fallback
}
