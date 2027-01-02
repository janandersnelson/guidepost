"use strict";

const __m_src_engine_parameters_js = (() => {
/**
 * Model parameters for Jorge O. Nelson's Teacher Behavior and Student
 * Achievement simulation.
 *
 * Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager (implementation). Nothing here is public.
 *
 * Every parameter carries its source, vintage, and an uncertainty range
 * (plan-and-model-spec.md section 2). Effect sizes are averages across
 * studies, not guarantees for any classroom. EEF months-of-progress and
 * Hattie d are different currencies and are never presented as
 * interchangeable; `scale` is only an internal normalisation that turns a
 * published effect size into a relative model weight (weight = value/scale).
 * It is a modelling choice, not a claim that the currencies convert.
 *
 * `direction` says how the parameter moves achievement when it increases:
 * 'benefit' parameters raise it, 'harm' parameters lower it. runLiveBand
 * uses this to build its low/high parameter sets.
 *
 * @typedef {Object} Parameter
 * @property {string} id
 * @property {string} label
 * @property {string} sector  One of Jorge's seven sectors, or an added stock.
 * @property {number} value   Central published estimate (or stated assumption).
 * @property {number} low     Low end of the uncertainty range.
 * @property {number} high    High end of the uncertainty range.
 * @property {string} unit
 * @property {string} source
 * @property {string} vintage
 * @property {string} evidence
 * @property {'benefit'|'harm'} direction
 * @property {number} scale   Internal normalisation divisor (see above).
 */

const EEF = 'EEF Teaching and Learning Toolkit';
const HATTIE = 'Hattie, Visible Learning (2023 Sequel / MetaX summaries)';

/** @type {Parameter[]} */
const PARAMETERS = [
  {
    id: 'clarityEffect', label: 'Teacher clarity', sector: 'giving-information',
    value: 0.80, low: 0.75, high: 0.85, unit: 'd (effect size)',
    source: HATTIE, vintage: '2023 Sequel; range across current summaries',
    evidence: 'Teacher clarity d about 0.75-0.85 depending on vintage. '
      + 'Effect-size ranking is contested methodology; range carried, not a point.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'expectationEffect', label: 'Teacher / student expectations', sector: 'teacher',
    value: 1.15, low: 0.96, high: 1.33, unit: 'd (effect size)',
    source: HATTIE, vintage: '2023 Sequel; range across current summaries',
    evidence: 'Self-reported grades / student expectations d about 0.96-1.33 '
      + 'depending on vintage; teacher estimates of achievement also high-yield. '
      + 'Replaces the 1995 GPA-times-25 expectation ceiling in live mode.',
    direction: 'benefit', scale: 2,
  },
  {
    id: 'managementEffect', label: 'Classroom management / direct instruction', sector: 'teacher',
    value: 0.575, low: 0.56, high: 0.59, unit: 'd (effect size)',
    source: HATTIE, vintage: '2023 Sequel; range across current summaries',
    evidence: 'Direct instruction d about 0.56-0.59, used as the nearest '
      + 'published proxy for organised, well-managed instruction.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'questioningEffect', label: 'Questioning strategies', sector: 'questioning',
    value: 0.46, low: 0.35, high: 0.73, unit: 'd (effect size)',
    source: `${HATTIE}; Marzano et al. via Müller, Progress in Science Education`,
    vintage: '2023 Sequel; Müller review 2022',
    evidence: 'Questioning strategies d about 0.46 overall; higher-order '
      + 'questions up to d about 0.73. Classroom discussion d about 0.82-0.86 '
      + 'is a related but distinct influence, not folded in here.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'waitTimeEffect', label: 'Post-question wait time (strength)', sector: 'questioning',
    value: 0.30, low: 0.05, high: 0.60, unit: 'd-equivalent weight (assumed)',
    source: 'Rowe (1974, 1986); Tobin review (1987)',
    vintage: '1974-1987; no large modern trial',
    evidence: 'Old, consistent in direction, never meta-analysed. Kept as a '
      + 'threshold effect with deliberately wide uncertainty, not the 1995 '
      + 'smooth curve to exactly 100 at 3.00 s. Range is model uncertainty.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'waitThresholdSec', label: 'Wait-time threshold', sector: 'questioning',
    value: 2.7, low: 2.0, high: 3.5, unit: 'seconds',
    source: 'Rowe (1974, 1986), threshold measured at 2.7 s; Tobin (1987)',
    vintage: '1974-1987; never meta-analysed',
    evidence: 'The roughly 3-second threshold. Wide range reflects the thin, '
      + 'old evidence base; a higher threshold means less benefit at a given '
      + 'wait, so this is a harm-direction parameter for band construction.',
    direction: 'harm', scale: 1,
  },
  {
    id: 'feedbackEffect', label: 'Feedback quality', sector: 'reacting',
    value: 6, low: 5, high: 7, unit: 'months of additional progress',
    source: EEF, vintage: 'May 2025 annual update (155 studies)',
    evidence: 'Feedback +6 months, verbal feedback +7; strongest when '
      + 'specific, about the task and next step, and acted on. Hattie reports '
      + 'feedback d about 0.50-0.72 depending on definition (different currency).',
    direction: 'benefit', scale: 10,
  },
  {
    id: 'feedbackUptakeEffect', label: 'Feedback uptake (acted on)', sector: 'reacting',
    value: 0.30, low: 0.15, high: 0.50, unit: 'd-equivalent weight (assumed)',
    source: `${EEF} (feedback acted-on condition)`,
    vintage: 'May 2025 annual update',
    evidence: 'EEF feedback gains depend on feedback being acted on; uptake '
      + 'is measurable in LMS revision data. No separate published effect '
      + 'size, so the value is a stated model assumption with a wide range.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'metacognitionEffect', label: 'Metacognition and self-regulation', sector: 'metacognition',
    value: 8, low: 7, high: 9, unit: 'months of additional progress',
    source: EEF, vintage: 'May 2025 annual update (107 new studies; raised from +7)',
    evidence: 'EEF top strand at +8 months: planning, monitoring, evaluating, '
      + 'taught inside subject content. Hattie metacognitive strategies '
      + 'd about 0.58-0.69 (different currency). No 1995 equivalent sector.',
    direction: 'benefit', scale: 12,
  },
  {
    id: 'seatworkEffect', label: 'Seatwork / mastery practice success', sector: 'seatwork',
    value: 5, low: 3, high: 6, unit: 'months of additional progress',
    source: EEF, vintage: 'May 2025 annual update',
    evidence: 'Mastery learning +5 months is the nearest EEF strand for '
      + 'high-success independent practice. Range is model uncertainty '
      + 'around that strand, not an EEF confidence interval.',
    direction: 'benefit', scale: 10,
  },
  {
    id: 'homeworkEffect', label: 'Homework support', sector: 'seatwork',
    value: 4, low: 3, high: 5, unit: 'months of additional progress',
    source: EEF, vintage: 'May 2025 annual update',
    evidence: 'Homework +5 months secondary, +3 primary; central value is '
      + 'the midpoint and the range spans the two phases.',
    direction: 'benefit', scale: 10,
  },
  {
    id: 'wellbeingEffect', label: 'Teacher wellbeing (indirect)', sector: 'wellbeing',
    value: 0.18, low: 0.065, high: 0.28, unit: 'r (correlation)',
    source: 'Dicke et al., Educational Psychology Review 2026 (186 studies, '
      + '355,637 teachers); Maricuțoiu et al. 2023; Wartenberg et al., '
      + 'Review of Educational Research 2026 (86 studies)',
    vintage: '2023-2026',
    evidence: 'Wellbeing associated with student motivation/achievement at '
      + 'r about .18 (Dicke); Maricuțoiu finds r about .065 for achievement '
      + 'and .24-.28 for engagement/interaction quality. Mostly '
      + 'correlational. Modelled as modest and indirect, through '
      + 'interaction quality and absence, not a direct achievement term.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'illBeingEffect', label: 'Teacher ill-being / burnout (indirect)', sector: 'wellbeing',
    value: 0.13, low: 0.08, high: 0.18, unit: 'r (correlation, magnitude)',
    source: 'Dicke et al., Educational Psychology Review 2026; '
      + 'Wartenberg et al., Review of Educational Research 2026',
    vintage: '2026',
    evidence: 'Ill-being (stress, burnout) associated with student outcomes '
      + 'at r about -.13 (Dicke); burnout negatively associated with '
      + 'interaction quality and positively with absenteeism (Wartenberg). '
      + 'Path in the model: workload/absence -> wellbeing -> interaction '
      + 'quality. Range is model uncertainty around r = -.13.',
    direction: 'harm', scale: 1,
  },
  {
    id: 'counselorSupportEffect', label: 'Counselor support flow', sector: 'engagement',
    value: 0.20, low: 0.05, high: 0.35, unit: 'd-equivalent weight (assumed)',
    source: 'ASCA National Model, 5th edition (2025), practice framework; '
      + 'plan-and-model-spec.md section 5.1',
    vintage: '2025',
    evidence: 'Counseling enters as a support flow into engagement, '
      + 'attendance, and metacognition (check-ins, goal-setting, '
      + 'consultation), parameterised modestly. ASCA gives practice '
      + 'structure, not an effect size; the value is a stated assumption. '
      + 'Caseload context: ASCA recommends 250:1, actual 372:1 in 2024-25.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'engagementEffect', label: 'Student engagement', sector: 'engagement',
    value: 0.40, low: 0.20, high: 0.60, unit: 'd-equivalent weight (assumed)',
    source: 'Model assumption in Jorge O. Nelson\'s sector structure; '
      + 'no direct synthesis cited in spec section 2',
    vintage: '2026 (assumption)',
    evidence: 'Engagement/attendance is an added stock (spec section 5.1). '
      + 'Weight is a transparent assumption pending a cited synthesis.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'attendanceEffect', label: 'Attendance', sector: 'engagement',
    value: 0.50, low: 0.25, high: 0.75, unit: 'd-equivalent weight (assumed)',
    source: 'Model assumption; ASCA 5th edition (2025) names attendance a '
      + 'contributing factor',
    vintage: '2025-2026 (assumption)',
    evidence: 'Time in class bounds what instruction can do. Weight is a '
      + 'transparent assumption, applied as a multiplier and through '
      + 'the engagement stock.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'collectiveEfficacyEffect', label: 'Collective teacher efficacy (school level)',
    sector: 'teacher',
    value: 1.30, low: 1.10, high: 1.50, unit: 'd (effect size)',
    source: HATTIE, vintage: '2023 Sequel; current summaries about 1.3',
    evidence: 'Collective teacher efficacy d about 1.3, teacher credibility '
      + 'about 1.2. School-level influence for the administrator view; it '
      + 'does not enter the single-classroom live run, and is carried here '
      + 'so the evidence register is complete and honest about scope.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'aiGuidedEffect', label: 'Guided AI use (hints, feedback, teacher-designed)', sector: 'ai-use',
    value: 0.35, low: -0.05, high: 0.68, unit: 'g (effect size, discounted)',
    source: 'Ma (2025), Journal of Computer Assisted Learning, meta-analysis of 34 experimental/quasi-experimental studies, g=0.68 overall; Chen & Cheung (2025), Educational Research Review 49, 57 studies, g=0.80 but metacognition g=0.08 n.s.; Bastani et al. (2025), PNAS 122(26), guarded GPT Tutor: no significant unaided-exam gain',
    vintage: '2025 meta-analyses; mostly short-term, much higher-education',
    evidence: 'Positive averages are discounted hard: assisted performance is not unaided learning, studies are short, and the best guardrailed RCT found harm removed, not gain added. Central value is a stated assumption pending Jorge; range crosses zero.',
    direction: 'benefit', scale: 1,
  },
  {
    id: 'aiRelianceRisk', label: 'AI reliance / cognitive offloading risk', sector: 'ai-use',
    value: 0.25, low: 0.00, high: 0.60, unit: 'd-equivalent weight (assumed)',
    source: 'Bastani et al. (2025) PNAS: unrestricted GPT Base -17% unaided exam vs control; Gerlich (2025) Societies 15(1):6, n=666 cross-sectional, AI use vs critical thinking r=-0.68 (correlation, not causation); Kosmyna et al. (2025) MIT Media Lab preprint, n=54 essay EEG, not peer-reviewed at posting',
    vintage: '2025; debate open, long-term developmental evidence absent',
    evidence: 'Whether AI reliance in developing brains inhibits critical-thinking capacity is unsettled. Risk term is an assumption with wide band, scaled by younger age and reduced by unaided practice. No settled claim either way.',
    direction: 'harm', scale: 1,
  },

];

/** Look up a parameter by id. @param {string} id */
function parameterById(id) {
  return PARAMETERS.find((p) => p.id === id);
}

/**
 * Resolve parameter values with optional overrides.
 * Overrides may be `{id: number}` or `{id: {value: number}}`.
 * @param {Object<string, number|{value:number}>} [overrides]
 * @returns {Object<string, number>} id -> value
 */
function resolveParameters(overrides = {}) {
  const values = {};
  for (const p of PARAMETERS) values[p.id] = p.value;
  for (const [id, override] of Object.entries(overrides ?? {})) {
    if (!(id in values)) continue; // unknown ids ignored, never invented
    const v = typeof override === 'number' ? override : override?.value;
    if (Number.isFinite(v)) values[id] = v;
  }
  return values;
}

/**
 * Relative model weight for a parameter value.
 * @param {string} id @param {Object<string, number>} values
 */
function weightOf(id, values) {
  const p = parameterById(id);
  if (!p) return 0;
  return values[id] / p.scale;
}

return {PARAMETERS,parameterById,resolveParameters,weightOf};
})();

const __m_src_engine_live_js = (() => {
/**
 * Live model for Jorge O. Nelson's Teacher Behavior and Student Achievement
 * simulation.
 *
 * Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager (implementation). Nothing here is public.
 *
 * Structure is Jorge's: seven sectors (student, teacher, giving
 * information, questioning, reacting to responses, seatwork, burnout),
 * extended per plan-and-model-spec.md section 5.1 with metacognition,
 * engagement, and wellbeing stocks (wellbeing replaces one-way burnout).
 * The counselor is not a sector: counseling enters as a support flow into
 * engagement, attendance, and metacognition. Parameters come from current
 * research (see parameters.js), never from the 1995 calibration; the two
 * models do not silently mix.
 *
 * Stocks accumulate; flows are goal-seeking with delays (first-order,
 * stock += (target - stock) / tau, one step per school day). Delays are
 * estimated modelling choices, stated in TAU below, not assumed at one day
 * as in 1995. Feedback loops that genuinely close:
 *   achievement -> teacher expectation -> achievement
 *   feedback quality x uptake -> metacognition -> achievement
 *   workload / teacher absence -> wellbeing -> interaction quality
 *     -> structuring / questioning / reacting -> achievement
 *   counselor support -> engagement / attendance / metacognition
 *   engagement <-> achievement (small both ways)
 *
 * All achievement/engagement/metacognition/wellbeing outputs are on a
 * 0..100 scale. They project class-level trajectories under scenarios;
 * they are not forecasts about an individual child.
 */

const {
  PARAMETERS,
  parameterById,
  resolveParameters,
  weightOf,
} = __m_src_engine_parameters_js;

const LIVE_MODEL_VERSION = '1.0.0';
const AUTHOR = 'Jorge O. Nelson';

/**
 * Goal-seeking time constants, in school days. Estimated, not measured:
 * sector behaviours shift in weeks, metacognition and achievement in a
 * term. Kept in one place so they can be challenged and revised.
 */
const TAU = {
  achievement: 40,
  engagement: 21,
  metacognition: 60,
  wellbeing: 30,
  structuring: 10,
  questioning: 10,
  reacting: 10,
  independence: 21,
  managementLevel: 14,
  expectationLevel: 21,
  uptake: 14,
};

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const clamp01 = (x) => clamp(x, 0, 1);
const clamp100 = (x) => clamp(x, 0, 100);

/**
 * Centred weighted mean of [value, weight, medianWeight] triples:
 * 50 + sum(weight x (value - 50)) / sum(medianWeight). With central
 * parameters this is exactly the ordinary weighted mean. A weaker
 * parameter set shrinks the target's deviation from the neutral level
 * 50 and a stronger set amplifies it, which is what makes runLiveBand's
 * low/high runs behave like an uncertainty band instead of merely
 * re-weighting components (plain re-weighting can move a target either
 * way and produces no band; scaling levels directly compounds through
 * nested sectors and produces an absurd one).
 */
function wmean(pairs) {
  let num = 0;
  let medianDen = 0;
  for (const [value, weight, medianWeight = weight] of pairs) {
    num += weight * (value - 50);
    medianDen += medianWeight;
  }
  return medianDen > 0 ? 50 + num / medianDen : 50;
}

/**
 * Default live-model inputs. Normalised 0..1 unless the name carries a
 * unit: waitTimeSec is seconds, workloadHours is hours per week,
 * absenceRate is the teacher absence rate, attendanceRate is the student
 * attendance rate. Defaults are a plausible mid-range classroom, labelled
 * as defaults wherever the UI shows them, not measurements.
 * @returns {Object<string, number>}
 */
function defaultInputs() {
  return {
    clarity: 0.70,
    expectation: 0.70,
    management: 0.70,
    questioning: 0.60,
    waitTimeSec: 1.5,
    feedbackQuality: 0.60,
    feedbackUptake: 0.50,
    seatworkSuccess: 0.80,
    homeworkSupport: 0.50,
    metacognitionInstruction: 0.40,
    engagementSupport: 0.30, // counselor support flow strength
    workloadHours: 45, // teacher hours per week
    wellbeing: 0.65,
    absenceRate: 0.05, // teacher absence rate
    priorAchievement: 0.55,
    attendanceRate: 0.92, // student attendance rate
    aiGuidedUse: 0.35, // quality: hints/feedback/teacher-designed, not minutes
    aiReliance: 0.30, // answer-first offloading habit
    unaidedPractice: 0.60, // protective: try-first, unaided work kept
    learnerAgeYears: 12, // developmental modifier, aggregate/class age
  };
}

/** Input metadata for labels/steps, shared with leverRanking. */
const LIVE_INPUTS = [
  { id: 'clarity', label: 'Teacher clarity', step: 0.1, parameter: 'clarityEffect' },
  { id: 'expectation', label: 'Teacher expectation', step: 0.1, parameter: 'expectationEffect' },
  { id: 'management', label: 'Classroom management', step: 0.1, parameter: 'managementEffect' },
  { id: 'questioning', label: 'Questioning quality', step: 0.1, parameter: 'questioningEffect' },
  { id: 'waitTimeSec', label: 'Post-question wait time (seconds)', step: 1, parameter: 'waitTimeEffect' },
  { id: 'feedbackQuality', label: 'Feedback quality', step: 0.1, parameter: 'feedbackEffect' },
  { id: 'feedbackUptake', label: 'Feedback uptake', step: 0.1, parameter: 'feedbackUptakeEffect' },
  { id: 'seatworkSuccess', label: 'Seatwork success rate', step: 0.1, parameter: 'seatworkEffect' },
  { id: 'homeworkSupport', label: 'Homework support', step: 0.1, parameter: 'homeworkEffect' },
  { id: 'metacognitionInstruction', label: 'Metacognition instruction', step: 0.1, parameter: 'metacognitionEffect' },
  { id: 'engagementSupport', label: 'Counselor engagement support', step: 0.1, parameter: 'counselorSupportEffect' },
  { id: 'workloadHours', label: 'Teacher workload (hours/week)', step: 5, parameter: 'illBeingEffect' },
  { id: 'wellbeing', label: 'Teacher wellbeing', step: 0.1, parameter: 'wellbeingEffect' },
  { id: 'absenceRate', label: 'Teacher absence rate', step: 0.02, parameter: 'illBeingEffect' },
  { id: 'priorAchievement', label: 'Prior achievement', step: 0.1, parameter: 'expectationEffect' },
  { id: 'attendanceRate', label: 'Student attendance rate', step: 0.05, parameter: 'attendanceEffect' },
  { id: 'aiGuidedUse', label: 'Guided AI use quality', step: 0.1, parameter: 'aiGuidedEffect' },
  { id: 'aiReliance', label: 'AI reliance / offloading', step: 0.1, parameter: 'aiRelianceRisk' },
  { id: 'unaidedPractice', label: 'Unaided practice kept', step: 0.1, parameter: 'aiRelianceRisk' },
  { id: 'learnerAgeYears', label: 'Learner age (years, class aggregate)', step: 1, parameter: 'aiRelianceRisk' },
];

function normaliseInputs(inputs) {
  const merged = { ...defaultInputs(), ...(inputs ?? {}) };
  const out = {};
  for (const { id } of LIVE_INPUTS) {
    const v = Number(merged[id]);
    if (!Number.isFinite(v)) {
      throw new TypeError(`runLive: input "${id}" must be a finite number`);
    }
    out[id] = v;
  }
  for (const id of Object.keys(out)) {
    if (id === 'waitTimeSec') out[id] = clamp(out[id], 0, 15);
    else if (id === 'workloadHours') out[id] = clamp(out[id], 0, 90);
    else if (id === 'learnerAgeYears') out[id] = clamp(out[id], 5, 19);
    else out[id] = clamp01(out[id]);
  }
  return out;
}

/**
 * Wait-time effect: a threshold (logistic) around the Rowe/Tobin
 * threshold, saturating above it. Deliberately not the 1995 curve to
 * exactly 100 at 3.00 s; the threshold itself is a ranged parameter.
 */
function waitEffect(waitTimeSec, thresholdSec) {
  return 1 / (1 + Math.exp(-(waitTimeSec - thresholdSec) / 0.6));
}

/**
 * Run the live model.
 * @param {Object} [options]
 * @param {Object<string, number>} [options.inputs] Partial inputs; missing
 *   keys fall back to defaultInputs().
 * @param {number} [options.days=180] School days to simulate (day 1..days).
 * @param {{achievement?:number, engagement?:number, metacognition?:number,
 *   wellbeing?:number}} [options.initial] Initial stock levels, 0..100.
 *   Achievement defaults to priorAchievement x 100 (nowcast entry point).
 * @param {Object<string, number|{value:number}>} [options.paramOverrides]
 * @returns {{days: Array<{day:number, achievement:number, engagement:number,
 *   metacognition:number, wellbeing:number, interactionQuality:number}>,
 *   final: Object, meta: {model:string, version:string, author:string}}}
 */
function runLive(options = {}) {
  const inputs = normaliseInputs(options.inputs);
  const days = options.days ?? 180;
  if (!Number.isInteger(days) || days < 1 || days > 3650) {
    throw new RangeError('runLive: days must be an integer in 1..3650');
  }
  const params = resolveParameters(options.paramOverrides);
  const w = (id) => weightOf(id, params);
  // Central-estimate weight, for the centred weighted mean (see wmean).
  const mw = (id) => parameterById(id).value / parameterById(id).scale;

  const initial = options.initial ?? {};
  const stock = {
    achievement: clamp100(initial.achievement ?? inputs.priorAchievement * 100),
    engagement: clamp100(initial.engagement ?? inputs.attendanceRate * 80),
    metacognition: clamp100(initial.metacognition ?? 40),
    wellbeing: clamp100(initial.wellbeing ?? inputs.wellbeing * 100),
    // Sector stocks start at neutral mid-range and goal-seek from there.
    structuring: 50,
    questioning: 50,
    reacting: 50,
    independence: 50,
    managementLevel: 50,
    expectationLevel: 50,
    uptake: inputs.feedbackUptake * 100,
  };

  // Counselor support lifts effective attendance toward full attendance;
  // it cannot push it past 1 and does nothing if attendance is already full.
  const attendanceEff = clamp01(
    inputs.attendanceRate
      + 0.08 * inputs.engagementSupport * (1 - inputs.attendanceRate),
  );
  // Workload norm: 35 h/week or less is no load penalty, 60+ is full.
  const workloadNorm = clamp01((inputs.workloadHours - 35) / 25);
  // Ill-being strength relative to its central r = .13 estimate.
  const illBeingScale = clamp(params.illBeingEffect / 0.13, 0, 3);

  const series = [];
  for (let day = 1; day <= days; day += 1) {
    // Interaction quality is derived from current stocks: wellbeing's path
    // to achievement runs through here (and absence), per spec section 2.
    const interactionQuality = clamp100(
      0.45 * stock.wellbeing
        + 0.30 * stock.managementLevel
        + 0.25 * stock.expectationLevel,
    );

    const targets = {
      managementLevel: inputs.management * 100,
      // Achievement feeds back into expectation; coefficient < 1 keeps
      // the loop bounded.
      expectationLevel: clamp100(
        100 * (0.65 * inputs.expectation + 0.35 * (stock.achievement / 100)),
      ),
      structuring: wmean([
        [inputs.clarity * 100, w('clarityEffect'), mw('clarityEffect')],
        [stock.managementLevel, w('managementEffect'), mw('managementEffect')],
        [interactionQuality, 0.30],
      ]),
      questioning: wmean([
        [inputs.questioning * 100, w('questioningEffect'), mw('questioningEffect')],
        [waitEffect(inputs.waitTimeSec, params.waitThresholdSec) * 100,
          w('waitTimeEffect'), mw('waitTimeEffect')],
        [interactionQuality, 0.25],
      ]),
      uptake: 100 * inputs.feedbackUptake
        * (0.70 + 0.30 * (stock.engagement / 100)),
      reacting: wmean([
        [100 * inputs.feedbackQuality * (0.55 + 0.45 * (stock.uptake / 100)),
          w('feedbackEffect'), mw('feedbackEffect')],
        [interactionQuality, 0.20],
      ]),
      independence: wmean([
        [inputs.seatworkSuccess * 100, w('seatworkEffect'), mw('seatworkEffect')],
        [inputs.homeworkSupport * 100, w('homeworkEffect'), mw('homeworkEffect')],
        [stock.metacognition, 0.25],
      ]),
      // Feedback uptake builds metacognition; counselor goal-setting and
      // engagement support it too.
      metacognition: wmean([
        [inputs.metacognitionInstruction * 100, w('metacognitionEffect'), mw('metacognitionEffect')],
        [inputs.feedbackQuality * stock.uptake, w('feedbackUptakeEffect'), mw('feedbackUptakeEffect')],
        [inputs.engagementSupport * 100, w('counselorSupportEffect') * 0.5, mw('counselorSupportEffect') * 0.5],
        [stock.engagement, 0.20],
        // Guided AI can scaffold planning/checking; answer-first reliance
        // substitutes for it. Debate open; weights are ranged assumptions.
        [clamp100(inputs.aiGuidedUse * 100 - inputs.aiReliance * 60 * (1 - inputs.unaidedPractice * 0.7)),
          w('aiGuidedEffect') * 0.5, mw('aiGuidedEffect') * 0.5],
      ]),
      engagement: wmean([
        [attendanceEff * 100, w('attendanceEffect'), mw('attendanceEffect')],
        [inputs.engagementSupport * 100, w('counselorSupportEffect'), mw('counselorSupportEffect')],
        [inputs.seatworkSuccess * 100, 0.30],
        [stock.achievement, 0.20],
        [stock.questioning, 0.20],
      ]),
      // Workload and teacher absence erode wellbeing; the wellbeing input
      // is the teacher's own reported level, never a surveillance feed.
      wellbeing: clamp100(
        100 * (0.60 * inputs.wellbeing + 0.40)
          - 35 * workloadNorm * illBeingScale
          - 40 * inputs.absenceRate * illBeingScale,
      ),
    };

    const achievementTarget = clamp100(
      wmean([
        [stock.structuring, w('clarityEffect'), mw('clarityEffect')],
        [stock.questioning, w('questioningEffect'), mw('questioningEffect')],
        [stock.reacting, w('feedbackEffect'), mw('feedbackEffect')],
        [stock.independence, w('seatworkEffect'), mw('seatworkEffect')],
        [stock.expectationLevel, w('expectationEffect'), mw('expectationEffect')],
        [stock.metacognition, w('metacognitionEffect'), mw('metacognitionEffect')],
        [stock.engagement, w('engagementEffect'), mw('engagementEffect')],
        // Wellbeing enters achievement only at its small indirect weight,
        // through interaction quality.
        [interactionQuality, w('wellbeingEffect'), mw('wellbeingEffect')],
      ])
        * (0.88 + 0.12 * attendanceEff)
        * (1 - 0.40 * inputs.absenceRate)
        // AI: nonlinear by construction. Guided quality helps modestly,
        // more when unaided practice is kept; reliance risk grows for
        // younger learners and shrinks with unaided practice. More AI
        // minutes alone move nothing here.
        * (1 + 0.10 * w('aiGuidedEffect') * inputs.aiGuidedUse * (0.5 + 0.5 * inputs.unaidedPractice)
             - 0.12 * w('aiRelianceRisk') * inputs.aiReliance
               * (1 - 0.7 * inputs.unaidedPractice)
               * (0.6 + 0.8 * clamp01((16 - inputs.learnerAgeYears) / 10))),
    );

    // Simultaneous Euler update: every flow uses start-of-day stocks.
    const next = { ...stock };
    for (const key of Object.keys(targets)) {
      next[key] = clamp100(stock[key] + (targets[key] - stock[key]) / TAU[key]);
    }
    next.achievement = clamp100(
      stock.achievement + (achievementTarget - stock.achievement) / TAU.achievement,
    );
    Object.assign(stock, next);

    series.push({
      day,
      achievement: stock.achievement,
      engagement: stock.engagement,
      metacognition: stock.metacognition,
      wellbeing: stock.wellbeing,
      interactionQuality: clamp100(
        0.45 * stock.wellbeing
          + 0.30 * stock.managementLevel
          + 0.25 * stock.expectationLevel,
      ),
    });
  }

  return {
    days: series,
    final: series[series.length - 1],
    meta: { model: 'live', version: LIVE_MODEL_VERSION, author: AUTHOR },
  };
}

/**
 * Uncertainty band from parameter ranges. Deterministic, no RNG: the low
 * run puts every benefit parameter at its low end and every harm parameter
 * at its high end, the high run the reverse. Because a larger weight on a
 * below-average component can in principle pull a weighted mean down, the
 * returned low/high are the day-by-day envelope of the three runs, which
 * guarantees the band brackets the median. That is stated, not hidden.
 * @param {{inputs?:Object, days?:number, initial?:Object}} [options]
 * @returns {{median:Object, low:Object, high:Object}} runLive-shaped series
 */
function runLiveBand(options = {}) {
  const lowOverrides = {};
  const highOverrides = {};
  for (const p of PARAMETERS) {
    if (p.direction === 'benefit') {
      lowOverrides[p.id] = p.low;
      highOverrides[p.id] = p.high;
    } else {
      lowOverrides[p.id] = p.high;
      highOverrides[p.id] = p.low;
    }
  }
  const median = runLive(options);
  const lowRun = runLive({ ...options, paramOverrides: lowOverrides });
  const highRun = runLive({ ...options, paramOverrides: highOverrides });

  const fields = ['achievement', 'engagement', 'metacognition', 'wellbeing',
    'interactionQuality'];
  const envelope = (pick) => {
    const days = median.days.map((row, i) => {
      const out = { day: row.day };
      for (const f of fields) {
        out[f] = pick(row[f], lowRun.days[i][f], highRun.days[i][f]);
      }
      return out;
    });
    return {
      days,
      final: days[days.length - 1],
      meta: { ...median.meta, band: pick === Math.min ? 'low' : 'high' },
    };
  };
  return {
    median,
    low: envelope(Math.min),
    high: envelope(Math.max),
  };
}

return {LIVE_MODEL_VERSION,AUTHOR,defaultInputs,LIVE_INPUTS,runLive,runLiveBand};
})();

const __m_src_engine_model1995_js = (() => {
/**
 * The 1995 model, reproduced faithfully from Jorge O. Nelson's dissertation
 * Appendix F (pp. 107-119).
 *
 * Author and owner: Jorge O. Nelson, "Teacher Behavior and Student
 * Achievement: A Study in System Dynamics Simulation", Ed.D. dissertation,
 * University of Memphis, December 1995. Jan Anders Nelson, Partner Development Manager (implementation). Nothing here is public.
 *
 * This is Jorge's original artifact, kept as a credited, verifiable mode.
 * It is NOT the live model: equal sector weights, GPA-times-25 expectation,
 * binary SES, and the front-loaded burnout collapse are 1995 assumptions,
 * retired in live mode (plan-and-model-spec.md sections 1-2). The two
 * models never silently mix.
 *
 * Integration: simultaneous Euler, dt = 1 school day, 180 days, exactly as
 * the stock equations are printed (stock(t) = stock(t-dt) + flow * dt).
 * GRAPH lookup tables are linearly interpolated between printed points and
 * clamped outside the printed range (e.g. wait time above 3 s stays at
 * 100). The dissertation does not state ithink!'s out-of-range behaviour;
 * clamping is the stated assumption here.
 *
 * Burnout (Sector 7) was experimental and excluded from the steady-state
 * and respondent runs (dissertation pp. 64, 71: switched on only in a
 * third demonstration run). So the published runs use
 * hoursWorkedPerDay = 8, at the no-increase threshold, which holds
 * Burnout at 0 and enthusiasm goal-seeking to 100. Setting
 * hoursWorkedPerDay above 8, or inputs.burnoutGraph = true (the printed
 * GRAPH(time) hours scenario), switches the sector on.
 */

const MODEL_1995_VERSION = '1995-appendix-f';

/**
 * Jorge's 18 Appendix F inputs, in Table 5 order with the eighteenth
 * (hours worked per day, the burnout switch) last. `steady` is the
 * Table 5 steady-state data entry (p. 62); hours steady is 8 because the
 * burnout sector was excluded from the steady-state run (p. 64).
 */
const INPUTS_1995 = [
  { id: 'amountOfInteractions', label: 'Amount of questions/interactions', unit: 'per 50-min period', min: 0, max: 24, steady: 24 },
  { id: 'redundancy', label: 'Degree of redundancy in instruction', unit: '0 low, 1 high', min: 0, max: 1, steady: 1 },
  { id: 'vaguenessFactor', label: 'Teacher vagueness factor', unit: '0 least, 5 most', min: 0, max: 5, steady: 0 },
  { id: 'helpAvailable', label: 'Teacher help available', unit: '1 readily, 3 not readily', min: 1, max: 3, steady: 1 },
  { id: 'seatworkSuccessRate', label: 'Student success at seatwork', unit: '% of time', min: 0, max: 100, steady: 100 },
  { id: 'percentCorrectResponses', label: '% of correct responses from student', unit: '% of time', min: 0, max: 100, steady: 75 },
  { id: 'percentHigherLevelQuestions', label: '% of higher-level questions from teacher', unit: '% of time', min: 0, max: 100, steady: 25 },
  { id: 'postquestionWaitTime', label: 'Postquestion wait time from teacher', unit: 'seconds', min: 0, max: 10, steady: 3 },
  { id: 'studentCallouts', label: 'Student call-outs', unit: '1 allowed, 3 not allowed', min: 1, max: 3, steady: 3 },
  { id: 'correctResponseFeedback', label: 'Correct response feedback from teacher', unit: '% of time', min: 0, max: 100, steady: 100 },
  { id: 'incorrectResponseFeedback', label: 'Incorrect response feedback (simple negation)', unit: '% of time', min: 0, max: 100, steady: 100 },
  { id: 'teacherPraise', label: 'Teacher praise', unit: '0 much praise, 1 little or no praise', min: 0, max: 1, steady: 1 },
  { id: 'gradeLevel', label: 'Grade level of student', unit: 'grade (0 kindergarten to 12)', min: 0, max: 12, steady: 12 },
  { id: 'ses', label: 'Socio-economic status of student', unit: '0 low SES, 1 high SES', min: 0, max: 1, steady: 1 },
  { id: 'priorGpa', label: 'Student GPA from previous year', unit: 'GPA (4=A, 0=F)', min: 0, max: 4, steady: 4 },
  { id: 'organizationalSkills', label: 'Teacher organizational skills', unit: '0 not much, 0.5 fair, 1 high', min: 0, max: 1, steady: 1 },
  { id: 'yearsExperience', label: 'Years experience of teacher', unit: 'years', min: 0, max: 10, steady: 10 },
  { id: 'hoursWorkedPerDay', label: 'Hours worked per day (burnout sector)', unit: 'hours/day', min: 8, max: 16, steady: 8 },
];

/** Steady-state input set (Table 5, p. 62), usable directly as run1995 inputs. */
const STEADY_STATE_1995 = Object.freeze(
  Object.fromEntries(INPUTS_1995.map((i) => [i.id, i.steady])),
);

/** Build a published-run input object from Table 6/7 column values. */
function publishedInputs(values) {
  // Column order below follows INPUTS_1995 minus hoursWorkedPerDay, which
  // is 8 for every published run (burnout excluded, pp. 64 and 71).
  const ids = INPUTS_1995.slice(0, 17).map((i) => i.id);
  const inputs = Object.fromEntries(ids.map((id, i) => [id, values[i]]));
  inputs.hoursWorkedPerDay = 8;
  return inputs;
}

/**
 * The thirteen published runs: steady state (Table 5, p. 62) and the
 * twelve validation respondents (Table 6, p. 69; Table 7, p. 70).
 * Expected values are the whole-percent scores as printed. They are never
 * adjusted to match this implementation; see verify1995.
 */
const PUBLISHED_RUNS_1995 = [
  {
    id: 'steady-state', label: 'Steady state',
    inputs: { ...STEADY_STATE_1995 },
    expectedFinalAchievement: 100,
    source: 'Dissertation Table 5, p. 62',
  },
  // Study 1 (Table 6, p. 69). Respondent #6 also appears in Table 5.
  { id: 'study1-respondent1', label: 'Study 1 respondent #1',
    inputs: publishedInputs([24, 1, 0, 1, 100, 100, 75, 10, 3, 100, 100, 0, 8, 1, 3, 1, 8]),
    expectedFinalAchievement: 84, source: 'Dissertation Table 6, p. 69' },
  { id: 'study1-respondent2', label: 'Study 1 respondent #2',
    inputs: publishedInputs([10, 1, 0, 1, 87.5, 80, 35, 10, 3, 100, 0, 1, 7, 1, 4, 0.5, 10]),
    expectedFinalAchievement: 74, source: 'Dissertation Table 6, p. 69' },
  { id: 'study1-respondent3', label: 'Study 1 respondent #3',
    inputs: publishedInputs([12, 1, 2, 1, 70, 60, 35, 6, 3, 80, 70, 1, 10, 1, 2.9, 0.5, 5]),
    expectedFinalAchievement: 74, source: 'Dissertation Table 6, p. 69' },
  { id: 'study1-respondent4', label: 'Study 1 respondent #4',
    inputs: publishedInputs([24, 1, 0, 3, 100, 85, 20, 3, 3, 50, 75, 1, 5, 1, 3, 1, 7]),
    expectedFinalAchievement: 93, source: 'Dissertation Table 6, p. 69' },
  { id: 'study1-respondent5', label: 'Study 1 respondent #5',
    inputs: publishedInputs([10, 1, 3, 3, 50, 40, 30, 2, 3, 40, 70, 1, 6, 1, 2, 0.5, 1]),
    expectedFinalAchievement: 63, source: 'Dissertation Table 6, p. 69' },
  { id: 'study1-respondent6', label: 'Study 1 respondent #6',
    inputs: publishedInputs([5, 1, 4, 3, 30, 5, 30, 3, 1, 50, 50, 0, 5, 0, 1, 0, 3]),
    expectedFinalAchievement: 53, source: 'Dissertation Tables 5-6, pp. 62, 69' },
  // Study 2 (Table 7, p. 70).
  { id: 'study2-respondent1', label: 'Study 2 respondent #1',
    inputs: publishedInputs([24, 0, 0, 1, 100, 90, 60, 3, 3, 100, 100, 0, 8, 1, 4, 1, 7]),
    expectedFinalAchievement: 94, source: 'Dissertation Table 7, p. 70' },
  { id: 'study2-respondent2', label: 'Study 2 respondent #2',
    inputs: publishedInputs([15, 1, 1, 1, 85, 70, 25, 3, 3, 100, 92, 0, 8, 0, 3, 0.5, 8]),
    expectedFinalAchievement: 86, source: 'Dissertation Table 7, p. 70' },
  { id: 'study2-respondent3', label: 'Study 2 respondent #3',
    inputs: publishedInputs([18, 0, 1, 3, 85, 70, 60, 3, 3, 40, 50, 0, 8, 1, 3, 0.5, 7]),
    expectedFinalAchievement: 73, source: 'Dissertation Table 7, p. 70' },
  { id: 'study2-respondent4', label: 'Study 2 respondent #4',
    inputs: publishedInputs([24, 1, 1, 1, 75, 80, 75, 3, 3, 100, 100, 0, 5, 1, 3, 1, 5]),
    expectedFinalAchievement: 82, source: 'Dissertation Table 7, p. 70' },
  { id: 'study2-respondent5', label: 'Study 2 respondent #5',
    inputs: publishedInputs([24, 1, 0, 1, 80, 75, 25, 3, 3, 100, 100, 0, 2, 1, 3, 1, 5]),
    expectedFinalAchievement: 86, source: 'Dissertation Table 7, p. 70' },
  { id: 'study2-respondent6', label: 'Study 2 respondent #6',
    inputs: publishedInputs([10, 1, 0, 1, 100, 60, 60, 3, 3, 100, 100, 0, 1, 1, 4, 1, 8]),
    expectedFinalAchievement: 82, source: 'Dissertation Table 7, p. 70' },
];

/** GRAPH lookup: linear interpolation, clamped outside the printed range. */
function graph(points, x) {
  if (x <= points[0][0]) return points[0][1];
  const last = points[points.length - 1];
  if (x >= last[0]) return last[1];
  for (let i = 1; i < points.length; i += 1) {
    if (x <= points[i][0]) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return last[1];
}

const mean = (...xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

// Appendix F GRAPH tables, transcribed as printed (pp. 107-119).
const G = {
  dissipationFrac: [[0, 0.25], [10, 0.24], [20, 0.229], [30, 0.216], [40, 0.198],
    [50, 0.182], [60, 0.163], [70, 0.145], [80, 0.121], [90, 0.09], [100, 0.0175]],
  hoursGraph: [[1, 8.08], [18.9, 8.92], [36.8, 10.3], [54.7, 14.2], [72.6, 13.4],
    [90.5, 10.0], [108, 9.44], [126, 9.36], [144, 10.9], [162, 13.3], [180, 13.3]],
  burnoutOnEnthusiasm: [[0, 100], [10, 56], [20, 20], [30, 11], [40, 9], [50, 6],
    [60, 3.5], [70, 3], [80, 2.5], [90, 1], [100, 0]],
  academicInteractions: [[0, 0], [12, 61], [24, 100]],
  clarity: [[0, 100], [1.25, 67.5], [2.5, 40], [3.75, 20.5], [5, 1.5]],
  gradeClarity: [[0, 0.8], [1.2, 0.865], [2.4, 0.915], [3.6, 0.955], [4.8, 0.985],
    [6, 1], [7.2, 1], [8.4, 1], [9.6, 1], [10.8, 1], [12, 1]],
  gradeEnthusiasm: [[0, 0.805], [1.2, 0.86], [2.4, 0.915], [3.6, 0.97], [4.8, 0.995],
    [6, 1], [7.2, 1], [8.4, 1], [9.6, 1], [10.8, 1], [12, 1]],
  gradeManagement: [[0, 1], [1.2, 1], [2.4, 1], [3.6, 1], [4.8, 1], [6, 1],
    [7.2, 0.985], [8.4, 0.965], [9.6, 0.93], [10.8, 0.88], [12, 0.805]],
  redundancy: [[0, 50], [1, 100]],
  cognitiveLevel: [[0, 0], [5.26, 59.5], [10.5, 79.5], [15.8, 91.5], [21.1, 100],
    [26.3, 100], [31.6, 96.5], [36.8, 92.5], [42.1, 85.5], [47.4, 79.5],
    [52.6, 72], [57.9, 65], [63.2, 56], [68.4, 44.5], [73.7, 34.5], [78.9, 27],
    [84.2, 18], [89.5, 11.5], [94.7, 5], [100, 0.5]],
  studentCallouts: [[1, 100], [2, -100], [3, 0], [4, 0]],
  successRate: [[0, 0], [10, 21], [20, 41], [30, 62.5], [40, 81], [50, 90],
    [60, 96.5], [70, 100], [80, 100], [90, 96.5], [100, 86]],
  waitTime: [[0, 0], [0.273, 25.5], [0.545, 45], [0.818, 59.5], [1.09, 70.5],
    [1.36, 79.5], [1.64, 85], [1.91, 90], [2.18, 93.5], [2.45, 97],
    [2.73, 99.5], [3, 100]],
  correctFeedback: [[0, 0], [4.76, 3.5], [9.52, 6], [14.3, 8.5], [19, 11],
    [23.8, 13], [28.6, 15], [33.3, 17.5], [38.1, 21], [42.9, 25.5], [47.6, 31],
    [52.4, 38.5], [57.1, 46.5], [61.9, 56], [66.7, 66.5], [71.4, 74.5],
    [76.2, 83.5], [81, 92], [85.7, 100], [90.5, 100], [95.2, 100], [100, 93.5]],
  delayAdjusting: [[0.9, 0.35], [1, 2], [1.1, 10]],
  impactPraise: [[0, 1], [1.2, 1], [2.4, 1], [3.6, 1], [4.8, 1], [6, 1],
    [7.2, 0.985], [8.4, 0.965], [9.6, 0.93], [10.8, 0.88], [12, 0.795]],
  incorrectFeedback: [[0, 0], [10, 0], [20, 8], [30, 11.5], [40, 16.5],
    [50, 23.5], [60, 29.5], [70, 38.5], [80, 53], [90, 100], [100, 100]],
  gradeExpectations: [[0, 0.8], [1.2, 0.875], [2.4, 0.925], [3.6, 0.96],
    [4.8, 0.99], [6, 1], [7.2, 1], [8.4, 1], [9.6, 1], [10.8, 1], [12, 1]],
  experience: [[0, 0], [1, 3.5], [2, 13.5], [3, 27], [4, 52.5], [5, 71],
    [6, 83], [7, 90], [8, 95.5], [9, 98.5], [10, 100]],
  management: [[0, 0.5], [10, 40], [20, 61], [30, 73.5], [40, 83], [50, 87],
    [60, 91], [70, 94], [80, 95.5], [90, 98], [100, 100]],
};

function normalise1995Inputs(inputs) {
  const merged = { ...STEADY_STATE_1995, ...(inputs ?? {}) };
  const out = {};
  for (const def of INPUTS_1995) {
    const v = Number(merged[def.id]);
    if (!Number.isFinite(v)) {
      throw new TypeError(`run1995: input "${def.id}" must be a finite number`);
    }
    // Clamp to the documented input range rather than extrapolating a
    // 1995 lookup table beyond what Jorge printed.
    out[def.id] = Math.min(def.max, Math.max(def.min, v));
  }
  out.burnoutGraph = Boolean(inputs?.burnoutGraph);
  return out;
}

/**
 * Run Jorge's 1995 model exactly as printed in Appendix F.
 * @param {Object} [options]
 * @param {Object<string, number>} [options.inputs] Partial 18 inputs;
 *   missing keys fall back to the steady-state values. Extra flag
 *   `burnoutGraph: true` uses the printed GRAPH(time) hours scenario.
 * @param {number} [options.days=180]
 * @returns {{days: Array<Object>, final: Object,
 *   meta: {model:string, version:string, author:string}}}
 *   Each day carries studentAchievement plus every sector stock.
 */
function run1995(options = {}) {
  const inp = normalise1995Inputs(options.inputs);
  const days = options.days ?? 180;
  if (!Number.isInteger(days) || days < 1 || days > 3650) {
    throw new RangeError('run1995: days must be an integer in 1..3650');
  }

  // Constant converters (inputs do not change during a run).
  const clarityImpact = graph(G.clarity, inp.vaguenessFactor);
  const gradeClarity = graph(G.gradeClarity, inp.gradeLevel);
  const gradeEnthusiasm = graph(G.gradeEnthusiasm, inp.gradeLevel);
  const gradeManagement = graph(G.gradeManagement, inp.gradeLevel);
  const gradeExpectations = graph(G.gradeExpectations, inp.gradeLevel);
  const redundancyImpact = graph(G.redundancy, inp.redundancy);
  const interactionsImpact = graph(G.academicInteractions, inp.amountOfInteractions);
  const seatworkImpact = inp.seatworkSuccessRate > 89 ? 100 : 75;
  const questioningFactors = mean(
    clarityImpact,
    graph(G.cognitiveLevel, inp.percentHigherLevelQuestions),
    graph(G.successRate, inp.percentCorrectResponses),
    graph(G.waitTime, inp.postquestionWaitTime),
  );
  const calloutsImpact = graph(G.studentCallouts, inp.ses + inp.studentCallouts);
  const managementTarget = calloutsImpact === 0
    ? questioningFactors
    : (questioningFactors * 3 + calloutsImpact) / 4;
  const praiseImpact = (inp.ses + inp.teacherPraise === 0
    || inp.ses + inp.teacherPraise === 2) ? 100 : 75;
  const collectiveResponses = mean(
    graph(G.correctFeedback, inp.correctResponseFeedback),
    graph(G.incorrectFeedback, inp.incorrectResponseFeedback),
    praiseImpact * graph(G.impactPraise, inp.gradeLevel),
  );
  const experienceImpact = graph(G.experience, inp.yearsExperience);

  // Stocks at their printed INIT values.
  let burnout = 0;
  let enthusiasm = 75;
  let qualityOfStructuring = 0;
  let levelOfIndependence = 100;
  let managementOfResponseOpportunities = 100;
  let qualityOfTeacherReactions = 0;
  let currentStudentAchievement = 0;
  let averageManagementLevel = 0;
  let teacherExpectation = 0;

  const series = [];
  for (let day = 1; day <= days; day += 1) {
    const hours = inp.burnoutGraph
      ? graph(G.hoursGraph, day)
      : inp.hoursWorkedPerDay;
    const increaseInBurnout = hours <= 8 ? 0 : hours - 8;
    const dissipation = burnout * graph(G.dissipationFrac, burnout);
    const enthusiasmTarget = graph(G.burnoutOnEnthusiasm, burnout);
    const managementImpact = graph(G.management, averageManagementLevel);
    const structuringTarget = mean(
      managementImpact * gradeManagement,
      redundancyImpact,
      enthusiasm * gradeEnthusiasm,
      interactionsImpact,
      clarityImpact * gradeClarity,
    );
    // Printed delay graph on collective/QTR; QTR starts at 0, so the first
    // ratio is infinite and clamps to the printed maximum delay of 10.
    const ratio = qualityOfTeacherReactions === 0
      ? (collectiveResponses === 0 ? 1 : Infinity)
      : collectiveResponses / qualityOfTeacherReactions;
    const delayInAdjusting = graph(G.delayAdjusting, ratio);
    const behaviorImpact = mean(
      levelOfIndependence,
      managementOfResponseOpportunities,
      qualityOfStructuring,
      qualityOfTeacherReactions,
      teacherExpectation * gradeExpectations,
    );

    // Simultaneous Euler update, dt = 1, flows as printed. Several printed
    // flows are bare (target - stock) with no divisor: those stocks jump
    // to target in one day. That is Jorge's equation, kept as printed.
    const next = {
      burnout: burnout + (increaseInBurnout - dissipation),
      enthusiasm: enthusiasm + (enthusiasmTarget - enthusiasm) / 2,
      qualityOfStructuring:
        qualityOfStructuring + (structuringTarget - qualityOfStructuring),
      levelOfIndependence: levelOfIndependence
        + (seatworkImpact - levelOfIndependence) / inp.helpAvailable,
      managementOfResponseOpportunities: managementOfResponseOpportunities
        + (managementTarget - managementOfResponseOpportunities),
      qualityOfTeacherReactions: qualityOfTeacherReactions
        + (collectiveResponses - qualityOfTeacherReactions) / delayInAdjusting,
      currentStudentAchievement: currentStudentAchievement
        + (behaviorImpact - currentStudentAchievement),
      averageManagementLevel: averageManagementLevel
        + (experienceImpact - averageManagementLevel) * inp.organizationalSkills,
      teacherExpectation: teacherExpectation
        + (inp.priorGpa * 25 - teacherExpectation),
    };
    ({
      burnout, enthusiasm, qualityOfStructuring, levelOfIndependence,
      managementOfResponseOpportunities, qualityOfTeacherReactions,
      currentStudentAchievement, averageManagementLevel, teacherExpectation,
    } = next);

    series.push({
      day,
      studentAchievement: currentStudentAchievement,
      behaviorImpact,
      burnout,
      enthusiasm,
      qualityOfStructuring,
      levelOfIndependence,
      managementOfResponseOpportunities,
      qualityOfTeacherReactions,
      teacherExpectation,
      averageManagementLevel,
    });
  }

  return {
    days: series,
    final: series[series.length - 1],
    meta: { model: '1995', version: MODEL_1995_VERSION, author: 'Jorge O. Nelson' },
  };
}

/**
 * Verification tolerance, in achievement points. Published scores are
 * whole percents read from a graph, so a couple of points covers rounding
 * and graph-reading. Three points is the stated tolerance; runs outside
 * it are reported as not reproduced, never adjusted away.
 */
const VERIFY_1995_TOLERANCE = 3;

/**
 * Run all thirteen published runs through the printed Appendix F
 * equations and compare final achievement with the published score.
 * @returns {Array<{id:string, label:string, expected:number, actual:number,
 *   delta:number, pass:boolean, source:string}>}
 */
function verify1995() {
  return PUBLISHED_RUNS_1995.map((run) => {
    const actual = run1995({ inputs: run.inputs, days: 180 })
      .final.studentAchievement;
    const delta = actual - run.expectedFinalAchievement;
    return {
      id: run.id,
      label: run.label,
      expected: run.expectedFinalAchievement,
      actual,
      delta,
      pass: Math.abs(delta) <= VERIFY_1995_TOLERANCE,
      source: run.source,
    };
  });
}

return {MODEL_1995_VERSION,INPUTS_1995,STEADY_STATE_1995,PUBLISHED_RUNS_1995,run1995,VERIFY_1995_TOLERANCE,verify1995};
})();

const __m_src_engine_analysis_js = (() => {
/**
 * Analysis helpers for Jorge O. Nelson's Teacher Behavior and Student
 * Achievement simulation: lever ranking, fitting to observed data, and
 * backtesting.
 *
 * Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager (implementation). Nothing here is public.
 *
 * Everything is deterministic: fixed grids, no RNG. A model that won't
 * show its misses doesn't get trusted with scenarios, so backtest reports
 * its error plainly.
 */

const { parameterById } = __m_src_engine_parameters_js;
const { LIVE_INPUTS, defaultInputs, runLive } = __m_src_engine_live_js;

/**
 * One-at-a-time +step sensitivity of final achievement to each live input.
 * Steps are stated per input (0.1 on normalised inputs, +1 s wait time,
 * +5 h/week workload, +0.02 absence rate, +0.05 attendance rate). If an
 * input is already at its ceiling, the step is taken downward and the
 * delta sign-flipped, so deltaAchievement always means "effect of one
 * step up". Harmful levers (workload, absence) correctly rank last with
 * negative deltas. Sorted by deltaAchievement, descending.
 * @param {Object<string, number>} [inputs] Partial live inputs.
 * @param {{days?:number}} [options]
 * @returns {Array<{input:string, label:string, step:number,
 *   deltaAchievement:number, evidence:string}>}
 */
function leverRanking(inputs = {}, options = {}) {
  const days = options.days ?? 180;
  const base = { ...defaultInputs(), ...(inputs ?? {}) };
  const baseFinal = runLive({ inputs: base, days }).final.achievement;
  const ceilings = { waitTimeSec: 15, workloadHours: 90 };

  const rows = LIVE_INPUTS.map((def) => {
    const ceiling = ceilings[def.id] ?? 1;
    const stepped = { ...base };
    let sign = 1;
    if (base[def.id] + def.step <= ceiling) {
      stepped[def.id] = base[def.id] + def.step;
    } else {
      stepped[def.id] = base[def.id] - def.step;
      sign = -1;
    }
    const delta = sign
      * (runLive({ inputs: stepped, days }).final.achievement - baseFinal);
    const param = parameterById(def.parameter);
    return {
      input: def.id,
      label: def.label,
      step: def.step,
      deltaAchievement: delta,
      evidence: param
        ? `${param.label}: ${param.value} ${param.unit} `
          + `(range ${param.low}-${param.high}), ${param.source}, ${param.vintage}.`
        : '',
    };
  });
  rows.sort((a, b) => b.deltaAchievement - a.deltaAchievement);
  return rows;
}

/**
 * Normalise an observed series to [{day, achievement}]. Accepts numbers
 * (day = index + 1) or objects with day/achievement (value accepted as an
 * alias for achievement). Non-finite points are dropped, never invented.
 */
function normaliseSeries(series) {
  if (!Array.isArray(series)) {
    throw new TypeError('series must be an array');
  }
  const out = [];
  series.forEach((point, i) => {
    if (typeof point === 'number') {
      if (Number.isFinite(point)) out.push({ day: i + 1, achievement: point });
    } else if (point && typeof point === 'object') {
      const achievement = Number(point.achievement ?? point.value);
      const day = Number(point.day ?? i + 1);
      if (Number.isFinite(achievement) && Number.isFinite(day) && day >= 1) {
        out.push({ day: Math.round(day), achievement });
      }
    }
  });
  out.sort((a, b) => a.day - b.day);
  return out;
}

/**
 * Fit the live model to an observed achievement series by deterministic
 * grid search over two things only: the initial achievement stock
 * (nowcasting from connected data) and a single global shift applied to
 * the main instructional levers. Two knobs, honestly reported with RMSE;
 * this calibrates level, it does not claim to identify causes.
 * @param {Array<number|{day:number, achievement:number}>} series
 * @param {Object<string, number>} [inputs] Starting live inputs.
 * @returns {{inputs:Object, initial:{achievement:number},
 *   fit:{rmse:number, n:number}}}
 */
function fitToObserved(series, inputs = {}) {
  const observed = normaliseSeries(series);
  if (observed.length === 0) {
    throw new RangeError('fitToObserved: series has no usable points');
  }
  const base = { ...defaultInputs(), ...(inputs ?? {}) };
  const maxDay = observed[observed.length - 1].day;
  const shiftable = ['clarity', 'expectation', 'management', 'questioning',
    'feedbackQuality', 'metacognitionInstruction', 'engagementSupport'];
  const clamp01 = (x) => Math.min(1, Math.max(0, x));

  const evaluate = (initialAchievement, shift) => {
    const candidate = { ...base };
    for (const id of shiftable) candidate[id] = clamp01(base[id] + shift);
    const run = runLive({
      inputs: candidate,
      days: maxDay,
      initial: { achievement: initialAchievement },
    });
    let sumSq = 0;
    for (const point of observed) {
      const projected = run.days[point.day - 1].achievement;
      sumSq += (projected - point.achievement) ** 2;
    }
    return { rmse: Math.sqrt(sumSq / observed.length), candidate };
  };

  // Coarse grid, then one refinement pass around the winner.
  let best = null;
  const search = (initialValues, shiftValues) => {
    for (const initialAchievement of initialValues) {
      for (const shift of shiftValues) {
        const { rmse, candidate } = evaluate(initialAchievement, shift);
        if (!best || rmse < best.rmse) {
          best = { rmse, initialAchievement, shift, candidate };
        }
      }
    }
  };
  const range = (lo, hi, step) => {
    const values = [];
    for (let v = lo; v <= hi + 1e-9; v += step) values.push(Number(v.toFixed(6)));
    return values;
  };
  search(range(0, 100, 5), range(-0.3, 0.3, 0.05));
  search(
    range(Math.max(0, best.initialAchievement - 5),
      Math.min(100, best.initialAchievement + 5), 1),
    range(best.shift - 0.05, best.shift + 0.05, 0.01),
  );

  return {
    inputs: best.candidate,
    initial: { achievement: best.initialAchievement },
    fit: { rmse: best.rmse, n: observed.length },
  };
}

/**
 * Backtest: replay the model over an observed series' span with the given
 * inputs and report mean absolute error at the observed days. The misses
 * are the point; mae is shown, not hidden.
 * @param {Array<number|{day:number, achievement:number}>} series
 * @param {Object<string, number>} [inputs]
 * @param {{initial?:Object}} [options]
 * @returns {{projected:Array, observed:Array<{day:number,achievement:number}>,
 *   mae:number}}
 */
function backtest(series, inputs = {}, options = {}) {
  const observed = normaliseSeries(series);
  if (observed.length === 0) {
    throw new RangeError('backtest: series has no usable points');
  }
  const maxDay = observed[observed.length - 1].day;
  const projected = runLive({
    inputs: { ...defaultInputs(), ...(inputs ?? {}) },
    days: maxDay,
    initial: options.initial,
  }).days;
  let sumAbs = 0;
  for (const point of observed) {
    sumAbs += Math.abs(projected[point.day - 1].achievement - point.achievement);
  }
  return { projected, observed, mae: sumAbs / observed.length };
}

return {leverRanking,fitToObserved,backtest};
})();

const __m_src_data_schema_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Canonical schema: every record carries provenance {id, kind, source, retrievedAt}.

const RECORD_KINDS = Object.freeze([
  'person', 'enrollment', 'assignment', 'score', 'attendance',
  'observation', 'caseload', 'goal', 'benchmark',
]);
const PERSON_ROLES = Object.freeze(['student', 'teacher', 'counselor', 'administrator']);

const REQUIRED = {
  person: ['role', 'displayName'],
  enrollment: ['personId', 'courseId'],
  assignment: ['courseId', 'title', 'dueAt'],
  score: ['personId', 'value', 'maxValue', 'at'],
  attendance: ['personId', 'date', 'present'],
  observation: ['behavior', 'value', 'at'],
  caseload: ['counselorId', 'studentId'],
  goal: ['studentId', 'text', 'nextStep', 'revisitDate', 'agreedAt', 'sharedWith', 'consent'],
  benchmark: ['geography', 'subject', 'grade', 'group', 'value', 'year', 'vintage'],
};

const isDateLike = (v) => typeof v === 'string' && v.length > 0 && !Number.isNaN(Date.parse(v));
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

let counter = 0;
/** Build a canonical record with provenance filled in. */
function makeRecord(kind, fields = {}, provenance = {}) {
  counter += 1;
  return {
    id: fields.id ?? provenance.id ?? `${kind}-${Date.now().toString(36)}-${counter}`,
    kind,
    source: provenance.source ?? fields.source ?? 'local-entry',
    retrievedAt: provenance.retrievedAt ?? fields.retrievedAt ?? new Date().toISOString(),
    ...fields,
    // provenance fields above must win over accidental duplicates in fields
    ...(fields.id ? { id: fields.id } : {}),
  };
}

/** @returns {{ok:boolean, errors:string[]}} */
function validateRecord(r) {
  const errors = [];
  if (!r || typeof r !== 'object' || Array.isArray(r)) return { ok: false, errors: ['record is not an object'] };
  if (!r.id || typeof r.id !== 'string') errors.push('id: required string');
  if (!RECORD_KINDS.includes(r.kind)) errors.push(`kind: must be one of ${RECORD_KINDS.join(', ')}`);
  if (!r.source || typeof r.source !== 'string') errors.push('source: required provenance string');
  if (!isDateLike(r.retrievedAt)) errors.push('retrievedAt: required ISO date/time provenance');
  if (errors.length && !RECORD_KINDS.includes(r.kind)) return { ok: false, errors };

  for (const f of REQUIRED[r.kind] ?? []) {
    if (r[f] === undefined || r[f] === null || r[f] === '') errors.push(`${f}: required for ${r.kind}`);
  }
  switch (r.kind) {
    case 'person':
      if (r.role && !PERSON_ROLES.includes(r.role)) errors.push(`role: must be one of ${PERSON_ROLES.join(', ')}`);
      if (r.gradeLevel !== undefined && !isNum(r.gradeLevel)) errors.push('gradeLevel: must be a number');
      break;
    case 'score':
      if (!isNum(r.value)) errors.push('value: must be a finite number');
      if (!isNum(r.maxValue) || r.maxValue <= 0) errors.push('maxValue: must be a number > 0');
      if (isNum(r.value) && isNum(r.maxValue) && (r.value < 0 || r.value > r.maxValue)) errors.push('value: must be between 0 and maxValue');
      if (r.at && !isDateLike(r.at)) errors.push('at: must be an ISO date/time');
      for (const f of ['feedbackAt', 'revisedAt']) if (r[f] !== undefined && !isDateLike(r[f])) errors.push(`${f}: must be an ISO date/time`);
      break;
    case 'attendance':
      if (r.date && !isDateLike(r.date)) errors.push('date: must be an ISO date');
      if (typeof r.present !== 'boolean') errors.push('present: must be boolean');
      if (r.minutes !== undefined && (!isNum(r.minutes) || r.minutes < 0)) errors.push('minutes: must be a number >= 0');
      break;
    case 'assignment':
      if (r.dueAt && !isDateLike(r.dueAt)) errors.push('dueAt: must be an ISO date/time');
      break;
    case 'observation':
      if (r.at && !isDateLike(r.at)) errors.push('at: must be an ISO date/time');
      break;
    case 'caseload':
      if (r.tier !== undefined && ![1, 2, 3].includes(r.tier)) errors.push('tier: must be 1, 2, or 3 (support provided, not a label on the child)');
      if (r.assignedAt !== undefined && !isDateLike(r.assignedAt)) errors.push('assignedAt: must be an ISO date');
      break;
    case 'goal':
      if (!Array.isArray(r.sharedWith)) errors.push('sharedWith: must be an array (empty = shared with nobody)');
      if (typeof r.consent !== 'boolean') errors.push('consent: must be boolean');
      if (r.consent === false && Array.isArray(r.sharedWith) && r.sharedWith.length) errors.push('sharedWith: must be empty when consent is false');
      for (const f of ['revisitDate', 'agreedAt']) if (r[f] && !isDateLike(r[f])) errors.push(`${f}: must be an ISO date`);
      break;
    case 'benchmark':
      if (!isNum(r.value)) errors.push('value: must be a finite number');
      if (r.n !== undefined && r.n !== null && (!isNum(r.n) || r.n < 0)) errors.push('n: must be a number >= 0');
      break;
    default: break;
  }
  return { ok: errors.length === 0, errors };
}

/**
 * Normalize a mixed list: fill missing provenance/id deterministically,
 * keep valid records, report invalid ones. Never invents values.
 * @returns {{records: object[], errors: {index:number, id?:string, errors:string[]}[]}}
 */
function normalize(records, { source = 'import', retrievedAt = new Date().toISOString() } = {}) {
  const out = []; const errors = [];
  (records ?? []).forEach((r, index) => {
    if (!r || typeof r !== 'object') { errors.push({ index, errors: ['record is not an object'] }); return; }
    const rec = {
      ...r,
      id: r.id ?? `${r.kind ?? 'record'}-${index + 1}`,
      source: r.source ?? source,
      retrievedAt: r.retrievedAt ?? retrievedAt,
    };
    const v = validateRecord(rec);
    if (v.ok) out.push(rec); else errors.push({ index, id: rec.id, errors: v.errors });
  });
  return { records: out, errors };
}

return {RECORD_KINDS,PERSON_ROLES,makeRecord,validateRecord,normalize};
})();

const __m_src_data_csv_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// CSV import: nothing leaves the device. Column mapping + validation report.
const { validateRecord } = __m_src_data_schema_js;

/** Parse CSV text (RFC4180-ish: quotes, escaped quotes, CRLF, #-comment lines).
 * @returns {{headers:string[], rows:object[], comments:string[]}} rows keyed by header, with _line. */
function parseCsv(text) {
  const comments = [];
  const lines = [];
  // Split respecting quoted newlines.
  let cur = ''; let inQ = false;
  for (const ch of String(text ?? '')) {
    if (ch === '"') inQ = !inQ;
    if ((ch === '\n' || ch === '\r') && !inQ) { if (cur !== '') lines.push(cur); cur = ''; }
    else cur += ch;
  }
  if (cur !== '') lines.push(cur);
  const dataLines = [];
  lines.forEach((line, i) => {
    if (line.trimStart().startsWith('#')) comments.push(line.trim().replace(/^#\s*/, ''));
    else if (line.trim() !== '') dataLines.push({ line, lineNo: i + 1 });
  });
  if (!dataLines.length) return { headers: [], rows: [], comments };
  const split = (line) => {
    const cells = []; let cell = ''; let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) {
        if (ch === '"' && line[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') q = false;
        else cell += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') { cells.push(cell.trim()); cell = ''; }
      else cell += ch;
    }
    cells.push(cell.trim());
    return cells;
  };
  const headers = split(dataLines[0].line);
  const rows = dataLines.slice(1).map(({ line, lineNo }) => {
    const cells = split(line);
    const row = { _line: lineNo };
    headers.forEach((h, i) => { row[h] = cells[i] ?? ''; });
    return row;
  });
  return { headers, rows, comments };
}

function toCsv(headers, rows) {
  const esc = (v) => {
    const s = v === undefined || v === null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
  };
  return [headers.join(','), ...rows.map((r) => headers.map((h) => esc(r[h])).join(','))].join('\n') + '\n';
}

const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
// canonical field -> accepted header synonyms (normalized)
const SYNONYMS = {
  studentId: ['studentid', 'student', 'pupilid', 'pupil', 'learnerid', 'learner'],
  personId: ['personid', 'studentid', 'student', 'pupilid', 'pupil', 'learnerid', 'learner', 'userid'],
  counselorId: ['counselorid', 'counselor', 'advisorid'],
  displayName: ['displayname', 'name', 'studentname', 'fullname'],
  role: ['role'], gradeLevel: ['gradelevel', 'grade', 'yearlevel'],
  courseId: ['courseid', 'course', 'classid', 'sectionid'],
  courseName: ['coursename', 'classname', 'course', 'class'],
  assignmentId: ['assignmentid', 'assignment', 'taskid'],
  title: ['title', 'assignmenttitle', 'name'],
  dueAt: ['dueat', 'duedate', 'due'],
  value: ['value', 'score', 'points', 'gradevalue', 'earned'],
  maxValue: ['maxvalue', 'max', 'possible', 'pointspossible', 'outof', 'totalpoints'],
  at: ['at', 'date', 'scoredat', 'submittedat', 'gradedat'],
  feedbackAt: ['feedbackat', 'feedbackdate'],
  revisedAt: ['revisedat', 'revisiondate', 'resubmittedat'],
  date: ['date', 'day', 'attendancedate'],
  present: ['present', 'attended', 'attendance', 'status'],
  minutes: ['minutes', 'minutespresent', 'durationminutes'],
  tier: ['tier', 'supporttier', 'mtss tier'],
  assignedAt: ['assignedat', 'assigneddate', 'startdate'],
};
const FIELDS = {
  grades: ['studentId', 'assignmentId', 'courseId', 'value', 'maxValue', 'at', 'feedbackAt', 'revisedAt'],
  assignments: ['assignmentId', 'courseId', 'title', 'dueAt'],
  attendance: ['studentId', 'date', 'present', 'minutes'],
  roster: ['studentId', 'displayName', 'role', 'gradeLevel', 'courseId', 'courseName'],
  caseload: ['counselorId', 'studentId', 'tier', 'assignedAt', 'displayName', 'gradeLevel'],
};
const CSV_KINDS = Object.freeze(Object.keys(FIELDS));

function resolveMapping(kind, headers, columnMap) {
  const mapping = {};
  const byNorm = new Map(headers.map((h) => [norm(h), h]));
  for (const field of FIELDS[kind]) {
    // columnMap may be {canonical: header} or {header: canonical}
    let chosen = columnMap?.[field];
    if (!chosen && columnMap) {
      const hit = Object.entries(columnMap).find(([, v]) => v === field);
      if (hit) chosen = hit[0];
    }
    if (chosen && headers.includes(chosen)) { mapping[field] = chosen; continue; }
    if (byNorm.has(norm(field))) { mapping[field] = byNorm.get(norm(field)); continue; }
    const syn = (SYNONYMS[field] ?? []).find((s) => byNorm.has(norm(s)));
    if (syn) mapping[field] = byNorm.get(norm(syn));
  }
  return mapping;
}

const num = (v) => (v === '' || v === undefined ? undefined : Number(String(v).replace(/%$/, '')));
const bool = (v) => {
  const s = String(v ?? '').trim().toLowerCase();
  if (['true', 'yes', 'y', '1', 'present', 'p', 'attended'].includes(s)) return true;
  if (['false', 'no', 'n', '0', 'absent', 'a'].includes(s)) return false;
  return undefined;
};
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== ''));

/**
 * Import one CSV kind into canonical records.
 * @param {'grades'|'assignments'|'attendance'|'roster'|'caseload'} kind
 * @param {string} text
 * @param {object} [columnMap] canonical->header (or header->canonical)
 * @param {{source?:string, retrievedAt?:string}} [opts]
 * @returns {{records:object[], errors:object[], mapping:object, report:object}}
 */
function importCsv(kind, text, columnMap, opts = {}) {
  if (!CSV_KINDS.includes(kind)) throw new Error(`unknown CSV kind "${kind}"; expected ${CSV_KINDS.join(', ')}`);
  const { headers, rows, comments } = parseCsv(text);
  const synthetic = comments.some((c) => /synthetic/i.test(c));
  const source = opts.source ?? `csv:${kind}${synthetic ? ':synthetic-fixture' : ''}`;
  const retrievedAt = opts.retrievedAt ?? new Date().toISOString();
  const mapping = resolveMapping(kind, headers, columnMap);
  const records = []; const errors = [];
  const get = (row, field) => (mapping[field] ? row[mapping[field]] : undefined);

  rows.forEach((row, i) => {
    const line = row._line ?? i + 2;
    const made = [];
    const base = { source, retrievedAt, ...(synthetic ? { synthetic: true } : {}) };
    if (kind === 'grades') {
      made.push(clean({ ...base, id: `score-${get(row, 'studentId')}-${get(row, 'assignmentId') ?? line}`,
        kind: 'score', personId: get(row, 'studentId'), assignmentId: get(row, 'assignmentId'),
        courseId: get(row, 'courseId'), value: num(get(row, 'value')),
        maxValue: num(get(row, 'maxValue')) ?? 100, at: get(row, 'at'),
        feedbackAt: get(row, 'feedbackAt'), revisedAt: get(row, 'revisedAt') }));
    } else if (kind === 'assignments') {
      made.push(clean({ ...base, id: get(row, 'assignmentId') ?? `assignment-${line}`, kind: 'assignment',
        courseId: get(row, 'courseId'), title: get(row, 'title'), dueAt: get(row, 'dueAt') }));
    } else if (kind === 'attendance') {
      made.push(clean({ ...base, id: `attendance-${get(row, 'studentId')}-${get(row, 'date')}`,
        kind: 'attendance', personId: get(row, 'studentId'), date: get(row, 'date'),
        present: bool(get(row, 'present')), minutes: num(get(row, 'minutes')) }));
    } else if (kind === 'roster') {
      const pid = get(row, 'studentId');
      made.push(clean({ ...base, id: pid, kind: 'person', role: get(row, 'role') || 'student',
        displayName: get(row, 'displayName'), gradeLevel: num(get(row, 'gradeLevel')) }));
      if (get(row, 'courseId')) made.push(clean({ ...base, id: `enrollment-${pid}-${get(row, 'courseId')}`,
        kind: 'enrollment', personId: pid, courseId: get(row, 'courseId'), courseName: get(row, 'courseName') }));
    } else if (kind === 'caseload') {
      made.push(clean({ ...base, id: `caseload-${get(row, 'counselorId')}-${get(row, 'studentId')}`,
        kind: 'caseload', counselorId: get(row, 'counselorId'), studentId: get(row, 'studentId'),
        tier: num(get(row, 'tier')), assignedAt: get(row, 'assignedAt') }));
      if (get(row, 'displayName')) made.push(clean({ ...base, id: get(row, 'studentId'), kind: 'person',
        role: 'student', displayName: get(row, 'displayName'), gradeLevel: num(get(row, 'gradeLevel')) }));
    }
    for (const rec of made) {
      const v = validateRecord(rec);
      if (v.ok) records.push(rec);
      else errors.push({ line, kind, id: rec.id, errors: v.errors });
    }
  });

  const report = {
    kind, synthetic, headers, mapping,
    totalRows: rows.length, imported: records.length,
    skipped: errors.length, errors,
    note: synthetic ? 'SYNTHETIC example data — not real students.' : 'Imported locally; nothing left this device.',
  };
  return { records, errors, mapping, report };
}

return {parseCsv,toCsv,CSV_KINDS,importCsv};
})();

const __m_src_data_store_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Local-first store: records live on the user's device. No network, ever.
const { validateRecord } = __m_src_data_schema_js;

const DEFAULT_STORAGE_KEY = 'jorge-nelson-teacher-behavior:records:v1';

/** In-memory adapter (tests, non-browser). */
function createMemoryAdapter(initial = []) {
  let data = [...initial];
  return {
    name: 'memory',
    load: () => [...data],
    save: (records) => { data = [...records]; },
    clear: () => { data = []; },
  };
}

/** Probe localStorage: merely accessing it throws in some sandboxed
 * viewers (Drive preview, blocked cookies/storage). Returns null then. */
function safeLocalStorage() {
  try {
    const ls = globalThis.localStorage;
    if (!ls) return null;
    const probe = '__guidepost_probe__';
    ls.setItem(probe, '1');
    ls.removeItem(probe);
    return ls;
  } catch { return null; }
}

/** Browser localStorage adapter. Pass a Storage-like object in tests. */
function createLocalStorageAdapter(storage, key = DEFAULT_STORAGE_KEY) {
  const ls = storage ?? safeLocalStorage();
  if (!ls) throw new Error('localStorage is not available in this environment; use createMemoryAdapter()');
  return {
    name: 'localStorage',
    load: () => {
      try { return JSON.parse(ls.getItem(key) ?? '[]'); } catch { return []; }
    },
    save: (records) => { try { ls.setItem(key, JSON.stringify(records)); } catch { /* quota/blocked: keep running in memory */ } },
    clear: () => { try { ls.removeItem(key); } catch { /* blocked */ } },
  };
}

/**
 * @param {{adapter?: object}} [opts] defaults to localStorage in a browser, memory elsewhere
 */
function createStore(opts = {}) {
  const adapter = opts.adapter
    ?? (safeLocalStorage() ? createLocalStorageAdapter() : createMemoryAdapter());
  let records = adapter.load() ?? [];
  const persist = () => adapter.save(records);

  const store = {
    adapterName: adapter.name,
    put(record) {
      const v = validateRecord(record);
      if (!v.ok) throw new Error(`invalid record ${record?.id ?? ''}: ${v.errors.join('; ')}`);
      const i = records.findIndex((r) => r.id === record.id && r.kind === record.kind);
      if (i >= 0) records[i] = record; else records.push(record);
      persist();
      return record;
    },
    putMany(list) {
      const errors = [];
      for (const r of list ?? []) {
        try { store.put(r); } catch (e) { errors.push({ id: r?.id, errors: [e.message] }); }
      }
      return { stored: (list?.length ?? 0) - errors.length, errors };
    },
    get(id, kind) { return records.find((r) => r.id === id && (!kind || r.kind === kind)) ?? null; },
    all(kind) { return kind ? records.filter((r) => r.kind === kind) : [...records]; },
    query({ kind, personId, studentId, counselorId, courseId, source } = {}) {
      return records.filter((r) =>
        (!kind || r.kind === kind)
        && (!personId || r.personId === personId || r.id === personId)
        && (!studentId || r.studentId === studentId || r.personId === studentId)
        && (!counselorId || r.counselorId === counselorId)
        && (!courseId || r.courseId === courseId)
        && (!source || r.source === source));
    },
    remove(id, kind) {
      const before = records.length;
      records = records.filter((r) => !(r.id === id && (!kind || r.kind === kind)));
      persist();
      return before - records.length;
    },
    count(kind) { return store.all(kind).length; },
    /** One-tap export of everything, provenance retained. */
    exportAll() {
      return {
        app: "Guidepost (working name, pending Jorge) — Jorge O. Nelson",
        author: 'Jorge O. Nelson', exportedAt: new Date().toISOString(),
        count: records.length, records: [...records],
      };
    },
    exportJson() { return JSON.stringify(store.exportAll(), null, 2); },
    importAll(data) {
      const list = Array.isArray(data) ? data : data?.records;
      if (!Array.isArray(list)) throw new Error('importAll expects an export object or a records array');
      return store.putMany(list);
    },
    /** One-tap delete of everything, locally verifiable. */
    deleteAll() {
      const n = records.length;
      records = [];
      adapter.clear();
      return { deleted: n, remaining: 0 };
    },
  };
  store.clear = store.deleteAll;
  return store;
}

return {DEFAULT_STORAGE_KEY,createMemoryAdapter,safeLocalStorage,createLocalStorageAdapter,createStore};
})();

const __m_src_data_aggregate_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Aggregates with small-cell suppression; counselor list shows observed
// reasons only — NO scores, NO labels, NO ranking of children (spec §4, §5.3).

const SUPPRESSION_THRESHOLD = 10;

/**
 * Suppress any group smaller than `threshold` (default 10): its value and
 * exact size are not displayed. Input groups: {group|label, n, value, ...}.
 */
function suppressGroups(groups, threshold = SUPPRESSION_THRESHOLD) {
  return (groups ?? []).map((g) => {
    const n = g.n ?? g.count ?? g.size;
    if (typeof n === 'number' && n < threshold) {
      return { ...g, n: null, count: null, value: null, suppressed: true,
        suppressionNote: `Suppressed: fewer than ${threshold} students.` };
    }
    return { ...g, suppressed: false };
  });
}

/** Gap between two benchmark values, in the benchmark's own units. */
function equityGap(a, b) {
  if (!a || !b || typeof a.value !== 'number' || typeof b.value !== 'number') return null;
  return { group: a.group, referenceGroup: b.group, value: a.value,
    referenceValue: b.value, gap: +(a.value - b.value).toFixed(4) };
}

/**
 * Equity gaps from public aggregate benchmarks, each group vs a reference
 * group (default "All Students") within same geography/subject/grade/year.
 * Groups with known n below threshold are suppressed, never shown.
 */
function equityGaps(benchmarks, { referenceGroup = 'All Students', threshold = SUPPRESSION_THRESHOLD } = {}) {
  const key = (b) => [b.geography, b.subject, b.grade, b.year, b.source].join('|');
  const refs = new Map();
  for (const b of benchmarks ?? []) if (b.group === referenceGroup) refs.set(key(b), b);
  const out = [];
  for (const b of benchmarks ?? []) {
    if (b.group === referenceGroup) continue;
    const ref = refs.get(key(b));
    if (!ref) continue;
    if ((typeof b.n === 'number' && b.n < threshold) || (typeof ref.n === 'number' && ref.n < threshold)) {
      out.push({ geography: b.geography, subject: b.subject, grade: b.grade, year: b.year,
        group: b.group, referenceGroup, value: null, referenceValue: null, gap: null,
        suppressed: true, suppressionNote: `Suppressed: fewer than ${threshold} students.` });
      continue;
    }
    out.push({ geography: b.geography, subject: b.subject, grade: b.grade, year: b.year,
      source: b.source, vintage: b.vintage, ...equityGap(b, ref), suppressed: false });
  }
  return out;
}

const dayMs = 86400000;
const pct = (s) => (s.maxValue ? (100 * s.value) / s.maxValue : null);

/**
 * Counselor "worth a conversation" list (spec §5.3): students on this
 * counselor's caseload where observed data changed — attendance drop,
 * recent absences, course scores slipping, goal revisit due. Each item
 * shows the observed data behind it. There is deliberately NO score,
 * rank, risk label, or prediction field. Order is by most recent
 * observed reason, newest first — a worklist order, not a severity rank.
 */
function caseloadWorthConversation({ caseload = [], attendance = [], scores = [], goals = [],
  counselorId, now = new Date(), windowDays = 28 } = {}) {
  const nowMs = new Date(now).getTime();
  const mine = caseload.filter((c) => !counselorId || c.counselorId === counselorId);
  const out = [];
  for (const c of mine) {
    const reasons = [];
    const att = attendance.filter((a) => a.personId === c.studentId)
      .sort((x, y) => Date.parse(x.date) - Date.parse(y.date));
    const recent = att.filter((a) => nowMs - Date.parse(a.date) <= windowDays * dayMs);
    const prior = att.filter((a) => {
      const age = nowMs - Date.parse(a.date);
      return age > windowDays * dayMs && age <= 2 * windowDays * dayMs;
    });
    const rate = (list) => (list.length ? list.filter((a) => a.present).length / list.length : null);
    const rRecent = rate(recent); const rPrior = rate(prior);
    if (rRecent !== null && rPrior !== null && rPrior - rRecent >= 0.15) {
      reasons.push({ type: 'attendance-change',
        detail: `Attendance was ${Math.round(rPrior * 100)}% in the prior ${windowDays} days and ${Math.round(rRecent * 100)}% in the last ${windowDays} days.`,
        observed: { priorRate: +rPrior.toFixed(3), recentRate: +rRecent.toFixed(3),
          priorDays: prior.length, recentDays: recent.length },
        at: recent.at(-1)?.date });
    } else if (recent.length && recent.filter((a) => !a.present).length >= 3) {
      reasons.push({ type: 'recent-absences',
        detail: `${recent.filter((a) => !a.present).length} absences in the last ${windowDays} days.`,
        observed: { absences: recent.filter((a) => !a.present).length, days: recent.length },
        at: recent.at(-1)?.date });
    }
    const sc = scores.filter((s) => s.personId === c.studentId)
      .sort((x, y) => Date.parse(x.at) - Date.parse(y.at));
    if (sc.length >= 4) {
      const half = Math.floor(sc.length / 2);
      const avg = (list) => list.reduce((t, s) => t + pct(s), 0) / list.length;
      const earlier = avg(sc.slice(0, half)); const later = avg(sc.slice(half));
      if (earlier - later >= 10) {
        reasons.push({ type: 'course-scores-slipping',
          detail: `Average score moved from ${Math.round(earlier)}% on earlier work to ${Math.round(later)}% on recent work.`,
          observed: { earlierAveragePct: +earlier.toFixed(1), recentAveragePct: +later.toFixed(1),
            earlierCount: half, recentCount: sc.length - half },
          at: sc.at(-1)?.at });
      }
    }
    for (const g of goals.filter((x) => x.studentId === c.studentId)) {
      if (g.revisitDate && Date.parse(g.revisitDate) <= nowMs) {
        reasons.push({ type: 'goal-revisit-due',
          detail: `Agreed goal revisit date (${String(g.revisitDate).slice(0, 10)}) has arrived: "${g.text}" — next step agreed: "${g.nextStep}".`,
          observed: { revisitDate: g.revisitDate, agreedAt: g.agreedAt }, at: g.revisitDate });
      }
    }
    if (reasons.length) {
      reasons.sort((a, b) => Date.parse(b.at ?? 0) - Date.parse(a.at ?? 0));
      out.push({ studentId: c.studentId, counselorId: c.counselorId,
        ...(c.tier ? { supportTier: c.tier } : {}), reasons,
        lastObservedAt: reasons[0].at ?? null });
    }
  }
  out.sort((a, b) => Date.parse(b.lastObservedAt ?? 0) - Date.parse(a.lastObservedAt ?? 0)
    || String(a.studentId).localeCompare(String(b.studentId)));
  return out;
}
const worthAConversation = caseloadWorthConversation;
const caseloadConversationList = caseloadWorthConversation;

/**
 * Administrator aggregates: counts/rates/means only, small cells suppressed.
 * Never contains a named student, a person id, or check-in/goal content.
 */
function adminAggregates(records, { threshold = SUPPRESSION_THRESHOLD } = {}) {
  const list = records ?? [];
  const students = new Set();
  for (const r of list) {
    if (r.kind === 'person' && r.role === 'student') students.add(r.id);
    if (['score', 'attendance'].includes(r.kind) && r.personId) students.add(r.personId);
    if (r.kind === 'caseload' && r.studentId) students.add(r.studentId);
  }
  const att = list.filter((r) => r.kind === 'attendance');
  const sc = list.filter((r) => r.kind === 'score');
  const byCourseMap = new Map();
  for (const s of sc) {
    const k = s.courseId ?? '(no course)';
    if (!byCourseMap.has(k)) byCourseMap.set(k, { group: k, students: new Set(), pcts: [] });
    const g = byCourseMap.get(k); g.students.add(s.personId); g.pcts.push(pct(s));
  }
  const byCourse = suppressGroups([...byCourseMap.values()].map((g) => ({
    group: g.group, n: g.students.size,
    value: g.pcts.length ? +(g.pcts.reduce((a, b) => a + b, 0) / g.pcts.length).toFixed(2) : null,
    measure: 'mean score percent',
  })), threshold);
  const totalSuppressed = students.size < threshold;
  return {
    generatedAt: new Date().toISOString(), threshold,
    note: 'Aggregates only. No named students, no counselor check-in content.',
    totals: totalSuppressed
      ? { suppressed: true, suppressionNote: `Suppressed: fewer than ${threshold} students.`,
          studentCount: null, attendanceRate: null, meanScorePct: null }
      : { suppressed: false, studentCount: students.size,
          attendanceRate: att.length ? +(att.filter((a) => a.present).length / att.length).toFixed(4) : null,
          meanScorePct: sc.length ? +(sc.reduce((t, s) => t + pct(s), 0) / sc.length).toFixed(2) : null,
          scoreCount: sc.length, attendanceCount: att.length },
    byCourse,
    caseloadBySupportTier: suppressGroups([1, 2, 3].map((tier) => ({
      group: `Tier ${tier} support`, measure: 'students receiving this support',
      n: new Set(list.filter((r) => r.kind === 'caseload' && r.tier === tier).map((r) => r.studentId)).size,
      value: new Set(list.filter((r) => r.kind === 'caseload' && r.tier === tier).map((r) => r.studentId)).size,
    })).filter((g) => g.n > 0), threshold),
  };
}

return {SUPPRESSION_THRESHOLD,suppressGroups,equityGap,equityGaps,caseloadWorthConversation,worthAConversation,caseloadConversationList,adminAggregates};
})();

const __m_src_connectors_errors_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Offline behaviour: connectors throw OfflineError, never fabricate data.

class OfflineError extends Error {
  constructor(message = 'No connection: this data could not be fetched. Showing nothing rather than inventing values.', { cause, url } = {}) {
    super(message);
    this.name = 'OfflineError';
    this.offline = true;
    if (cause) this.cause = cause;
    if (url) this.url = url;
  }
}
class ConnectorError extends Error {
  constructor(message, { status, url } = {}) {
    super(message);
    this.name = 'ConnectorError';
    if (status !== undefined) this.status = status;
    if (url) this.url = url;
  }
}

/** Shared fetch helper. fetchFn is injectable for offline tests. */
async function fetchJson(fetchFn, url, { headers = {}, ...init } = {}) {
  const fn = fetchFn ?? globalThis.fetch;
  if (typeof fn !== 'function') throw new OfflineError('No fetch implementation available.', { url });
  let res;
  try {
    res = await fn(url, { ...init, headers: { Accept: 'application/json', ...headers } });
  } catch (e) {
    throw new OfflineError(`Could not reach ${safeHost(url)} — offline or unreachable. No data was invented.`, { cause: e, url });
  }
  if (!res || typeof res !== 'object') throw new ConnectorError('Empty response from connector endpoint.', { url });
  if (res.ok === false) throw new ConnectorError(`Connector request failed with HTTP ${res.status}.`, { status: res.status, url });
  try { return typeof res.json === 'function' ? await res.json() : res; }
  catch (e) { throw new ConnectorError('Connector returned unreadable JSON.', { url }); }
}
async function fetchText(fetchFn, url, init = {}) {
  const fn = fetchFn ?? globalThis.fetch;
  if (typeof fn !== 'function') throw new OfflineError('No fetch implementation available.', { url });
  let res;
  try { res = await fn(url, init); }
  catch (e) { throw new OfflineError(`Could not reach ${safeHost(url)} — offline or unreachable. No data was invented.`, { cause: e, url }); }
  if (res?.ok === false) throw new ConnectorError(`Connector request failed with HTTP ${res.status}.`, { status: res.status, url });
  return typeof res.text === 'function' ? res.text() : String(res ?? '');
}
function safeHost(url) { try { return new URL(url).host; } catch { return 'the data source'; } }
const nowIso = (now) => (now ? new Date(now).toISOString() : new Date().toISOString());

return {OfflineError,ConnectorError,fetchJson,fetchText,nowIso};
})();

const __m_src_connectors_naep_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// NAEP Data Service API (NCES, The Nation's Report Card). Public aggregates
// only; respondent-level NAEP is restricted-use and never touched here.
// NCES cautions results can change: cache with retrieval date, show vintage.
const { fetchJson, nowIso } = __m_src_connectors_errors_js;

const NAEP_BASE = 'https://www.nationsreportcard.gov/DataService/GetAdhocData.aspx';
const SCALES = { mathematics: 'MRPCM', reading: 'RRPCM', science: 'SRPCM' };

function buildNaepUrl({ subject = 'mathematics', grade = 8, jurisdiction = 'NT',
  year = 2024, variable = 'TOTAL', stattype = 'MN:MN', subscale } = {}) {
  const p = new URLSearchParams({ type: 'data', subject, grade: String(grade),
    subscale: subscale ?? SCALES[subject] ?? 'MRPCM', variable, jurisdiction,
    stattype, Year: String(year) });
  return `${NAEP_BASE}?${p}`;
}

/** Parse a NAEP Data Service JSON payload into canonical benchmarks. */
function parseNaepResponse(json, { retrievedAt, synthetic = false } = {}) {
  const rows = json?.result ?? json?.results ?? (Array.isArray(json) ? json : []);
  const at = nowIso(retrievedAt);
  return rows.filter((r) => r && typeof r.value === 'number').map((r) => ({
    id: `benchmark-naep-${r.subject ?? ''}-${r.grade}-${r.jurisdiction}-${r.variable}-${r.varValue ?? ''}-${r.year}`,
    kind: 'benchmark', source: 'NAEP Data Service API (NCES)', retrievedAt: at,
    geography: r.jurisLabel ?? r.jurisdiction, subject: r.subject, grade: r.grade,
    group: r.varValueLabel ?? r.variableLabel ?? r.variable,
    value: r.value, year: r.year, vintage: `NAEP ${r.year}`,
    measure: r.stattype === 'MN:MN' ? 'average scale score' : r.stattype,
    ...(synthetic ? { synthetic: true } : {}),
  }));
}

function createNaep({ fetchFn = globalThis.fetch, baseUrl } = {}) {
  return {
    name: 'NAEP Data Service API',
    async fetchBenchmarks(opts = {}) {
      const url = baseUrl ? `${baseUrl}?${new URLSearchParams(opts)}` : buildNaepUrl(opts);
      const json = await fetchJson(fetchFn, url);
      return parseNaepResponse(json, { retrievedAt: opts.retrievedAt });
    },
  };
}


return {default:createNaep,NAEP_BASE,buildNaepUrl,parseNaepResponse,createNaep};
})();

const __m_src_connectors_urban_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Urban Institute Education Data Portal: free JSON API over federal data
// (CCD enrollment/directory, CRDC, EDFacts, IPEDS, SAIPE).
const { fetchJson, nowIso } = __m_src_connectors_errors_js;

const URBAN_BASE = 'https://educationdata.urban.org/api/v1';

function parseUrbanEnrollment(json, { retrievedAt, synthetic = false } = {}) {
  const rows = json?.results ?? (Array.isArray(json) ? json : []);
  const at = nowIso(retrievedAt);
  return rows.filter((r) => r && (r.enrollment !== undefined)).map((r, i) => ({
    id: `benchmark-urban-enrollment-${r.ncessch ?? r.leaid ?? r.fips ?? i}-${r.year}-${r.grade ?? ''}-${r.race ?? ''}-${r.sex ?? ''}`,
    kind: 'benchmark', source: 'Urban Institute Education Data Portal (CCD)', retrievedAt: at,
    geography: r.school_name ?? r.lea_name ?? (r.fips ? `FIPS ${r.fips}` : 'unknown'),
    subject: 'enrollment', grade: r.grade ?? 'all', group: [r.race, r.sex].filter(Boolean).join(' / ') || 'All Students',
    value: r.enrollment, n: r.enrollment, year: r.year, vintage: `CCD ${r.year}`,
    measure: 'enrolled students', ...(synthetic ? { synthetic: true } : {}),
  }));
}

function createUrban({ fetchFn = globalThis.fetch, baseUrl = URBAN_BASE } = {}) {
  const get = async (path, params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined));
    return fetchJson(fetchFn, `${baseUrl}${path}${qs.size ? `?${qs}` : ''}`);
  };
  return {
    name: 'Urban Institute Education Data Portal',
    /** Raw endpoint access (directory, CRDC, EDFacts, IPEDS, SAIPE shapes). */
    fetchEndpoint: get,
    async fetchEnrollment({ year = 2022, grade = 99, fips, leaid, ncessch, retrievedAt } = {}) {
      const json = await get(`/schools/ccd/enrollment/${year}/grade-${grade}/`, { fips, leaid, ncessch });
      return parseUrbanEnrollment(json, { retrievedAt });
    },
    async fetchDirectory({ year = 2022, fips, leaid, ncessch } = {}) {
      const json = await get(`/schools/ccd/directory/${year}/`, { fips, leaid, ncessch });
      return json?.results ?? json;
    },
  };
}


return {default:createUrban,URBAN_BASE,parseUrbanEnrollment,createUrban};
})();

const __m_src_connectors_ospi_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Washington OSPI Report Card assessment data via data.wa.gov (Socrata).
// Dataset ids are per school year (2024-25: h5d9-vgwi, verified 2026-12-31);
// pass datasetId for another year. Public aggregates, disaggregated, with
// OSPI's own suppression already applied in the source file.
const { fetchJson, nowIso } = __m_src_connectors_errors_js;

const OSPI_DEFAULT_DATASET = 'h5d9-vgwi'; // Report Card Assessment Data 2024-25
const OSPI_BASE = 'https://data.wa.gov/resource';

const numOrNull = (v) => {
  if (v === undefined || v === null || v === '' || /none|n<|protected/i.test(String(v))) return null;
  const n = Number(String(v).replace('%', ''));
  return Number.isFinite(n) ? n : null;
};

function parseOspiRows(rows, { retrievedAt, datasetId = OSPI_DEFAULT_DATASET, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (rows ?? []).map((r, i) => {
    const value = numOrNull(r.percent_consistent_grade ?? r.percentconsistentgrade ?? r.value);
    if (value === null) return null; // suppressed in source: show nothing, invent nothing
    const geography = r.organizationlevel === 'State' ? 'Washington (state)'
      : (r.schoolname && r.schoolname !== 'State Total' ? r.schoolname : r.districtname ?? r.organizationname ?? 'Washington');
    return {
      id: `benchmark-ospi-${datasetId}-${i}-${r.gradelevel}-${r.testsubject}-${r.studentgroup}`,
      kind: 'benchmark', source: `WA OSPI Report Card via data.wa.gov (${datasetId})`, retrievedAt: at,
      geography, subject: r.testsubject, grade: r.gradelevel,
      group: r.studentgroup ?? 'All Students', value,
      n: numOrNull(r.count_of_students_expected),
      year: r.schoolyear, vintage: `OSPI ${r.schoolyear}${r.dataasof ? `, data as of ${String(r.dataasof).slice(0, 10)}` : ''}`,
      measure: 'percent consistent grade level', ...(synthetic ? { synthetic: true } : {}),
    };
  }).filter(Boolean);
}

function createOspi({ fetchFn = globalThis.fetch, datasetId = OSPI_DEFAULT_DATASET, baseUrl = OSPI_BASE } = {}) {
  return {
    name: 'WA OSPI (data.wa.gov)',
    datasetId,
    async fetchBenchmarks({ organizationLevel = 'State', gradeLevel, subject,
      studentGroup, testAdministration, limit = 100, retrievedAt } = {}) {
      const p = new URLSearchParams({ $limit: String(limit) });
      if (organizationLevel) p.set('organizationlevel', organizationLevel);
      if (gradeLevel !== undefined) p.set('gradelevel', String(gradeLevel).padStart(2, '0'));
      if (subject) p.set('testsubject', subject);
      if (studentGroup) p.set('studentgroup', studentGroup);
      if (testAdministration) p.set('testadministration', testAdministration);
      const rows = await fetchJson(fetchFn, `${baseUrl}/${datasetId}.json?${p}`);
      return parseOspiRows(rows, { retrievedAt, datasetId });
    },
  };
}


return {default:createOspi,OSPI_DEFAULT_DATASET,OSPI_BASE,parseOspiRows,createOspi};
})();

const __m_src_connectors_crdc_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// CRDC (Civil Rights Data Collection) public-use file parse: CSV text in,
// canonical benchmarks out. Biennial census; discipline, course access,
// staffing, chronic absenteeism by subgroup. Suppressed cells stay empty.
const { parseCsv } = __m_src_data_csv_js;
const { fetchText, nowIso } = __m_src_connectors_errors_js;

const pick = (row, names) => {
  const byNorm = new Map(Object.keys(row).map((k) => [k.toLowerCase().replace(/[^a-z0-9]/g, ''), k]));
  for (const n of names) { const k = byNorm.get(n); if (k && row[k] !== '') return row[k]; }
  return undefined;
};

function parseCrdcCsv(text, { retrievedAt, synthetic } = {}) {
  const { rows, comments } = parseCsv(text);
  const isSynthetic = synthetic ?? comments.some((c) => /synthetic/i.test(c));
  const at = nowIso(retrievedAt);
  const out = [];
  rows.forEach((r, i) => {
    const raw = pick(r, ['value', 'percent', 'rate', 'count']);
    if (raw === undefined || /^-9|suppressed|†|‡/i.test(String(raw).trim())) return;
    const value = Number(String(raw).replace('%', ''));
    if (!Number.isFinite(value)) return;
    out.push({
      id: `benchmark-crdc-${i}`,
      kind: 'benchmark', source: 'CRDC public-use file', retrievedAt: at,
      geography: pick(r, ['schoolname', 'school', 'districtname', 'district', 'state']) ?? 'unknown',
      subject: pick(r, ['indicator', 'subject', 'measure']) ?? 'indicator',
      grade: pick(r, ['grade', 'gradelevel']) ?? 'all',
      group: pick(r, ['subgroup', 'group', 'studentgroup', 'race', 'sex']) ?? 'All Students',
      value, n: (() => { const n = Number(pick(r, ['n', 'enrollment', 'denominator'])); return Number.isFinite(n) ? n : undefined; })(),
      year: pick(r, ['year', 'schoolyear', 'collectionyear']) ?? 'unknown',
      vintage: `CRDC ${pick(r, ['year', 'schoolyear', 'collectionyear']) ?? ''}`.trim(),
      ...(isSynthetic ? { synthetic: true } : {}),
    });
  });
  return out;
}

function createCrdc({ fetchFn = globalThis.fetch } = {}) {
  return {
    name: 'CRDC public-use files',
    parseCsv: parseCrdcCsv,
    async fetchBenchmarks(url, opts = {}) {
      const text = await fetchText(fetchFn, url);
      return parseCrdcCsv(text, opts);
    },
  };
}


return {default:createCrdc,parseCrdcCsv,createCrdc};
})();

const __m_src_connectors_googleClassroom_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Google Classroom API client. OAuth scopes per role; a teacher sees their
// courses, a student their own work. NOTE: not live-tested — no credentials
// exist for this build; fixture/mock tests only.
const { ConnectorError, fetchJson, nowIso } = __m_src_connectors_errors_js;

const GOOGLE_CLASSROOM_SCOPES = Object.freeze([
  'https://www.googleapis.com/auth/classroom.courses.readonly',
  'https://www.googleapis.com/auth/classroom.coursework.me.readonly',
  'https://www.googleapis.com/auth/classroom.coursework.students.readonly',
  'https://www.googleapis.com/auth/classroom.rosters.readonly',
  'https://www.googleapis.com/auth/classroom.profile.emails',
]);

function buildGoogleClassroomAuthUrl({ clientId, redirectUri, scopes = GOOGLE_CLASSROOM_SCOPES, state } = {}) {
  if (!clientId || !redirectUri) throw new ConnectorError('Google Classroom OAuth needs clientId and redirectUri.');
  const p = new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri,
    response_type: 'code', scope: scopes.join(' '), access_type: 'offline', prompt: 'consent' });
  if (state) p.set('state', state);
  return `https://accounts.google.com/o/oauth2/v2/auth?${p}`;
}
const googleClassroomAuthUrl = buildGoogleClassroomAuthUrl;

function parseGoogleCoursework(courseId, items, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (items ?? []).map((w) => ({
    id: String(w.id), kind: 'assignment', source: 'Google Classroom', retrievedAt: at,
    courseId: String(courseId), title: w.title ?? '(untitled)',
    dueAt: w.dueDate ? `${w.dueDate.year}-${String(w.dueDate.month).padStart(2, '0')}-${String(w.dueDate.day).padStart(2, '0')}` : (w.creationTime ?? at),
    ...(w.maxPoints !== undefined ? { maxPoints: w.maxPoints } : {}),
    ...(synthetic ? { synthetic: true } : {}),
  }));
}
function parseGoogleSubmissions(courseId, courseWorkId, items, { retrievedAt, maxPoints = 100, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (items ?? []).filter((s) => s.assignedGrade !== undefined || s.draftGrade !== undefined).map((s) => ({
    id: `score-gc-${s.id}`, kind: 'score', source: 'Google Classroom', retrievedAt: at,
    personId: String(s.userId), assignmentId: String(courseWorkId), courseId: String(courseId),
    value: s.assignedGrade ?? s.draftGrade, maxValue: maxPoints,
    at: s.updateTime ?? s.creationTime ?? at, ...(synthetic ? { synthetic: true } : {}),
  }));
}

function createGoogleClassroom({ fetchFn = globalThis.fetch, accessToken,
  baseUrl = 'https://classroom.googleapis.com/v1' } = {}) {
  const get = (path) => {
    if (!accessToken) throw new ConnectorError('Google Classroom is not connected: no access token. Connect an account first; nothing was fetched or invented.');
    return fetchJson(fetchFn, `${baseUrl}${path}`, { headers: { Authorization: `Bearer ${accessToken}` } });
  };
  return {
    name: 'Google Classroom',
    authUrl: buildGoogleClassroomAuthUrl,
    async listCourses() { return (await get('/courses')).courses ?? []; },
    async listCoursework(courseId, opts = {}) {
      const j = await get(`/courses/${encodeURIComponent(courseId)}/courseWork`);
      return parseGoogleCoursework(courseId, j.courseWork, opts);
    },
    async listSubmissions(courseId, courseWorkId, opts = {}) {
      const j = await get(`/courses/${encodeURIComponent(courseId)}/courseWork/${encodeURIComponent(courseWorkId)}/studentSubmissions`);
      return parseGoogleSubmissions(courseId, courseWorkId, j.studentSubmissions, opts);
    },
    async listStudents(courseId, opts = {}) {
      const j = await get(`/courses/${encodeURIComponent(courseId)}/students`);
      const at = nowIso(opts.retrievedAt);
      return (j.students ?? []).flatMap((s) => [
        { id: String(s.userId), kind: 'person', source: 'Google Classroom', retrievedAt: at,
          role: 'student', displayName: s.profile?.name?.fullName ?? String(s.userId),
          ...(opts.synthetic ? { synthetic: true } : {}) },
        { id: `enrollment-${s.userId}-${courseId}`, kind: 'enrollment', source: 'Google Classroom',
          retrievedAt: at, personId: String(s.userId), courseId: String(courseId),
          ...(opts.synthetic ? { synthetic: true } : {}) },
      ]);
    },
  };
}


return {default:createGoogleClassroom,GOOGLE_CLASSROOM_SCOPES,buildGoogleClassroomAuthUrl,googleClassroomAuthUrl,parseGoogleCoursework,parseGoogleSubmissions,createGoogleClassroom};
})();

const __m_src_connectors_canvas_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Canvas LMS API client: OAuth 2.0 with institution developer keys, or a
// personal access token for one's own account. NOTE: not live-tested —
// no credentials exist for this build; fixture/mock tests only.
const { ConnectorError, fetchJson, nowIso } = __m_src_connectors_errors_js;

function buildCanvasAuthUrl({ baseUrl, clientId, redirectUri, state, scopes } = {}) {
  if (!baseUrl || !clientId || !redirectUri) throw new ConnectorError('Canvas OAuth needs baseUrl, clientId, and redirectUri.');
  const p = new URLSearchParams({ client_id: clientId, response_type: 'code', redirect_uri: redirectUri });
  if (state) p.set('state', state);
  if (scopes?.length) p.set('scope', scopes.join(' '));
  return `${String(baseUrl).replace(/\/$/, '')}/login/oauth2/auth?${p}`;
}
const canvasAuthUrl = buildCanvasAuthUrl;

function parseCanvasAssignments(courseId, items, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (items ?? []).map((a) => ({
    id: String(a.id), kind: 'assignment', source: 'Canvas LMS', retrievedAt: at,
    courseId: String(courseId), title: a.name ?? '(untitled)', dueAt: a.due_at ?? at,
    ...(a.points_possible !== undefined ? { maxPoints: a.points_possible } : {}),
    ...(synthetic ? { synthetic: true } : {}),
  }));
}
function parseCanvasSubmissions(courseId, items, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (items ?? []).filter((s) => s.score !== null && s.score !== undefined).map((s) => ({
    id: `score-canvas-${s.id}`, kind: 'score', source: 'Canvas LMS', retrievedAt: at,
    personId: String(s.user_id), assignmentId: String(s.assignment_id), courseId: String(courseId),
    value: s.score, maxValue: s.assignment?.points_possible ?? 100,
    at: s.graded_at ?? s.submitted_at ?? at,
    ...(s.graded_at ? { feedbackAt: s.graded_at } : {}),
    ...(synthetic ? { synthetic: true } : {}),
  }));
}

function createCanvas({ fetchFn = globalThis.fetch, baseUrl, accessToken } = {}) {
  const root = baseUrl ? `${String(baseUrl).replace(/\/$/, '')}/api/v1` : null;
  const get = (path) => {
    if (!root) throw new ConnectorError('Canvas is not configured: no institution baseUrl.');
    if (!accessToken) throw new ConnectorError('Canvas is not connected: no access token. Connect an account first; nothing was fetched or invented.');
    return fetchJson(fetchFn, `${root}${path}`, { headers: { Authorization: `Bearer ${accessToken}` } });
  };
  return {
    name: 'Canvas LMS',
    authUrl: (opts) => buildCanvasAuthUrl({ baseUrl, ...opts }),
    async listCourses() { return get('/courses'); },
    async listAssignments(courseId, opts = {}) {
      return parseCanvasAssignments(courseId, await get(`/courses/${encodeURIComponent(courseId)}/assignments`), opts);
    },
    async listSubmissions(courseId, assignmentId, opts = {}) {
      const path = assignmentId
        ? `/courses/${encodeURIComponent(courseId)}/assignments/${encodeURIComponent(assignmentId)}/submissions`
        : `/courses/${encodeURIComponent(courseId)}/students/submissions`;
      return parseCanvasSubmissions(courseId, await get(path), opts);
    },
  };
}


return {default:createCanvas,buildCanvasAuthUrl,canvasAuthUrl,parseCanvasAssignments,parseCanvasSubmissions,createCanvas};
})();

const __m_src_connectors_oneroster_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// OneRoster 1.2 (1EdTech): CSV bundle parse + REST client shapes. This is
// how districts already feed tools; the institutional on-ramp (spec §3.2).
// REST not live-tested — no district credentials; fixture/mock tests only.
const { parseCsv } = __m_src_data_csv_js;
const { ConnectorError, fetchJson, nowIso } = __m_src_connectors_errors_js;

const ROLE = { student: 'student', teacher: 'teacher', counselor: 'counselor',
  administrator: 'administrator', aide: 'teacher', parent: 'student' };

function parseOneRosterUsers(rows, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (rows ?? []).filter((u) => u.sourcedId).map((u) => ({
    id: String(u.sourcedId), kind: 'person', source: 'OneRoster', retrievedAt: at,
    role: ROLE[String(u.role ?? 'student').toLowerCase()] ?? 'student',
    displayName: [u.givenName, u.familyName].filter(Boolean).join(' ') || u.username || String(u.sourcedId),
    ...(u.grades ? { gradeLevel: Number(String(u.grades).split(',')[0]) || undefined } : {}),
    ...(synthetic ? { synthetic: true } : {}),
  })).map((r) => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== undefined)));
}
function parseOneRosterEnrollments(rows, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (rows ?? []).filter((e) => e.userSourcedId && e.classSourcedId).map((e) => ({
    id: String(e.sourcedId ?? `enrollment-${e.userSourcedId}-${e.classSourcedId}`),
    kind: 'enrollment', source: 'OneRoster', retrievedAt: at,
    personId: String(e.userSourcedId), courseId: String(e.classSourcedId),
    ...(synthetic ? { synthetic: true } : {}),
  }));
}
function parseOneRosterResults(rows, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (rows ?? []).filter((r) => r.studentSourcedId && r.score !== '' && r.score !== undefined).map((r) => ({
    id: `score-oneroster-${r.sourcedId}`, kind: 'score', source: 'OneRoster', retrievedAt: at,
    personId: String(r.studentSourcedId), assignmentId: String(r.lineItemSourcedId ?? ''),
    value: Number(r.score), maxValue: 100, at: r.scoreDate ?? r.dateLastModified ?? at,
    ...(synthetic ? { synthetic: true } : {}),
  }));
}

/** Parse a OneRoster CSV bundle: {users, enrollments, results, classes, courses} as CSV text. */
function parseOneRosterCsvBundle(bundle = {}, opts = {}) {
  const synthetic = opts.synthetic
    ?? Object.values(bundle).some((t) => typeof t === 'string' && /synthetic/i.test(t.slice(0, 200)));
  const o = { ...opts, synthetic };
  const records = [
    ...(bundle.users ? parseOneRosterUsers(parseCsv(bundle.users).rows, o) : []),
    ...(bundle.enrollments ? parseOneRosterEnrollments(parseCsv(bundle.enrollments).rows, o) : []),
    ...(bundle.results ? parseOneRosterResults(parseCsv(bundle.results).rows, o) : []),
  ];
  return { records, synthetic };
}

function createOneRoster({ fetchFn = globalThis.fetch, baseUrl, accessToken } = {}) {
  const get = (path) => {
    if (!baseUrl) throw new ConnectorError('OneRoster REST is not configured: no baseUrl.');
    if (!accessToken) throw new ConnectorError('OneRoster REST is not connected: no access token; nothing was fetched or invented.');
    return fetchJson(fetchFn, `${String(baseUrl).replace(/\/$/, '')}${path}`,
      { headers: { Authorization: `Bearer ${accessToken}` } });
  };
  return {
    name: 'OneRoster 1.2',
    parseCsvBundle: parseOneRosterCsvBundle,
    async listUsers(opts = {}) { return parseOneRosterUsers((await get('/ims/oneroster/rostering/v1p2/users')).users, opts); },
    async listEnrollments(opts = {}) { return parseOneRosterEnrollments((await get('/ims/oneroster/rostering/v1p2/enrollments')).enrollments, opts); },
    async listResults(opts = {}) { return parseOneRosterResults((await get('/ims/oneroster/gradebook/v1p2/results')).results, opts); },
  };
}


return {default:createOneRoster,parseOneRosterUsers,parseOneRosterEnrollments,parseOneRosterResults,parseOneRosterCsvBundle,createOneRoster};
})();

const __m_src_connectors_edfi_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Ed-Fi ODS/API REST client shapes (district/state phase, spec §3.2).
// Not live-tested — no district credentials; fixture/mock tests only.
const { ConnectorError, fetchJson, nowIso } = __m_src_connectors_errors_js;

function parseEdFiStudents(rows, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (rows ?? []).filter((s) => s.studentUniqueId).map((s) => ({
    id: String(s.studentUniqueId), kind: 'person', source: 'Ed-Fi ODS/API', retrievedAt: at,
    role: 'student',
    displayName: [s.firstName, s.lastSurname].filter(Boolean).join(' ') || String(s.studentUniqueId),
    ...(synthetic ? { synthetic: true } : {}),
  }));
}
function parseEdFiGrades(rows, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (rows ?? []).filter((g) => g.studentReference?.studentUniqueId
    && typeof g.numericGradeEarned === 'number').map((g, i) => ({
    id: `score-edfi-${g.id ?? i}`, kind: 'score', source: 'Ed-Fi ODS/API', retrievedAt: at,
    personId: String(g.studentReference.studentUniqueId),
    courseId: g.sectionReference?.localCourseCode ?? undefined,
    value: g.numericGradeEarned, maxValue: 100,
    at: g.gradeEarnedDate ?? at, ...(synthetic ? { synthetic: true } : {}),
  })).map((r) => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== undefined)));
}
function parseEdFiAttendance(rows, { retrievedAt, synthetic = false } = {}) {
  const at = nowIso(retrievedAt);
  return (rows ?? []).filter((a) => a.studentReference?.studentUniqueId && a.eventDate).map((a, i) => ({
    id: `attendance-edfi-${a.id ?? i}`, kind: 'attendance', source: 'Ed-Fi ODS/API', retrievedAt: at,
    personId: String(a.studentReference.studentUniqueId), date: String(a.eventDate).slice(0, 10),
    present: !/absence/i.test(a.attendanceEventCategoryDescriptor ?? ''),
    ...(synthetic ? { synthetic: true } : {}),
  }));
}

function createEdFi({ fetchFn = globalThis.fetch, baseUrl, accessToken } = {}) {
  const get = (path) => {
    if (!baseUrl) throw new ConnectorError('Ed-Fi is not configured: no ODS baseUrl.');
    if (!accessToken) throw new ConnectorError('Ed-Fi is not connected: no access token; nothing was fetched or invented.');
    return fetchJson(fetchFn, `${String(baseUrl).replace(/\/$/, '')}${path}`,
      { headers: { Authorization: `Bearer ${accessToken}` } });
  };
  return {
    name: 'Ed-Fi ODS/API',
    async listStudents(opts = {}) { return parseEdFiStudents(await get('/ed-fi/students'), opts); },
    async listGrades(opts = {}) { return parseEdFiGrades(await get('/ed-fi/grades'), opts); },
    async listAttendance(opts = {}) { return parseEdFiAttendance(await get('/ed-fi/studentSchoolAttendanceEvents'), opts); },
    async listStudentSchoolAssociations() { return get('/ed-fi/studentSchoolAssociations'); },
  };
}


return {default:createEdFi,parseEdFiStudents,parseEdFiGrades,parseEdFiAttendance,createEdFi};
})();

const __m_src_connectors_cache_js = (() => {
// Jorge O. Nelson's Teacher Behavior and Student Achievement app.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Cached public extracts: provenance + vintage + staleness always shown.
// Public data moves yearly/biennially; poll monthly at most (spec §3.1).

const PUBLIC_BENCHMARK_SOURCES = Object.freeze([
  { id: 'naep', name: 'NAEP Data Service API (NCES)', cadence: 'yearly', maxAgeDays: 400 },
  { id: 'urban', name: 'Urban Institute Education Data Portal', cadence: 'yearly', maxAgeDays: 400 },
  { id: 'ospi', name: 'WA OSPI Report Card via data.wa.gov', cadence: 'yearly (September)', maxAgeDays: 400 },
  { id: 'crdc', name: 'CRDC public-use files', cadence: 'biennial', maxAgeDays: 800 },
]);

function isStale(entry, { maxAgeDays = 400, now = new Date() } = {}) {
  const t = Date.parse(entry?.retrievedAt ?? '');
  if (Number.isNaN(t)) return true;
  return (new Date(now).getTime() - t) > maxAgeDays * 86400000;
}
function staleness(entry, opts = {}) {
  const t = Date.parse(entry?.retrievedAt ?? '');
  const ageDays = Number.isNaN(t) ? null : Math.floor((new Date(opts.now ?? Date.now()).getTime() - t) / 86400000);
  return { retrievedAt: entry?.retrievedAt ?? null, ageDays,
    stale: isStale(entry, opts),
    label: ageDays === null ? 'retrieval date unknown'
      : ageDays === 0 ? 'retrieved today' : `retrieved ${ageDays} day${ageDays === 1 ? '' : 's'} ago` };
}

/** In-memory cache for public benchmark extracts, keyed by source id. */
function createBenchmarkCache({ now } = {}) {
  const entries = new Map();
  return {
    set(sourceId, records, { retrievedAt, synthetic = false, sourceUrl, note } = {}) {
      const entry = { sourceId, records: [...records],
        retrievedAt: retrievedAt ?? records[0]?.retrievedAt ?? new Date(now ?? Date.now()).toISOString(),
        synthetic, ...(sourceUrl ? { sourceUrl } : {}), ...(note ? { note } : {}) };
      entries.set(sourceId, entry);
      return entry;
    },
    get(sourceId) { return entries.get(sourceId) ?? null; },
    list() { return [...entries.values()].map((e) => ({ ...e, ...staleness(e, { now }) })); },
    allRecords() { return [...entries.values()].flatMap((e) => e.records); },
    clear() { entries.clear(); },
  };
}

/**
 * Load fixtures/public-benchmarks.json shape into a cache, preserving each
 * entry's honest synthetic/real labeling and retrieval date.
 */
function loadPublicBenchmarks(fixture, cache = createBenchmarkCache()) {
  for (const entry of fixture?.entries ?? []) {
    cache.set(entry.sourceId, entry.records ?? [], {
      retrievedAt: entry.retrievedAt, synthetic: entry.synthetic === true,
      sourceUrl: entry.sourceUrl, note: entry.note,
    });
  }
  return cache;
}

return {PUBLIC_BENCHMARK_SOURCES,isStale,staleness,createBenchmarkCache,loadPublicBenchmarks};
})();

const __m_src_locales_js = (() => {
const TRANSLATIONS = (window.__GP_TRANSLATIONS ||= {});

return {TRANSLATIONS};
})();

const __m_src_i18n_js = (() => {
// Guidepost localization. Author: Dr. Jorge O. Nelson
// Partner Development Manager: Jan Anders Nelson
// Geopolitical guidelines: languages are not countries — no flags, no maps,
// no territory claims, no geolocation forcing. Picker lists each language by
// its own name (autonym) plus its English name, sorted by autonym, searchable
// by autonym, English name, or code. Machine-assisted translation, pending
// native-speaker review; not certified. Any source-string update must
// auto-update all languages (tools/i18n-update.mjs, build-enforced parity).
const { TRANSLATIONS } = __m_src_locales_js;

// code, autonym, English name, dir. en-US source; en = EU English (same
// strings, EU conventions note in docs); 24 EU official languages total
// counting English; ar/he bidi; major APAC languages.
const LOCALES = [
  ['en-US', 'English (United States)', 'English (United States)', 'ltr'],
  ['en', 'English', 'English (EU)', 'ltr'],
  ['bg', 'български', 'Bulgarian', 'ltr'], ['hr', 'hrvatski', 'Croatian', 'ltr'],
  ['cs', 'čeština', 'Czech', 'ltr'], ['da', 'dansk', 'Danish', 'ltr'],
  ['nl', 'Nederlands', 'Dutch', 'ltr'], ['et', 'eesti', 'Estonian', 'ltr'],
  ['fi', 'suomi', 'Finnish', 'ltr'], ['fr', 'français', 'French', 'ltr'],
  ['de', 'Deutsch', 'German', 'ltr'], ['el', 'ελληνικά', 'Greek', 'ltr'],
  ['hu', 'magyar', 'Hungarian', 'ltr'], ['ga', 'Gaeilge', 'Irish', 'ltr'],
  ['it', 'italiano', 'Italian', 'ltr'], ['lv', 'latviešu', 'Latvian', 'ltr'],
  ['lt', 'lietuvių', 'Lithuanian', 'ltr'], ['mt', 'Malti', 'Maltese', 'ltr'],
  ['pl', 'polski', 'Polish', 'ltr'], ['pt', 'português', 'Portuguese', 'ltr'],
  ['ro', 'română', 'Romanian', 'ltr'], ['sk', 'slovenčina', 'Slovak', 'ltr'],
  ['sl', 'slovenščina', 'Slovenian', 'ltr'], ['es', 'español', 'Spanish', 'ltr'],
  ['sv', 'svenska', 'Swedish', 'ltr'],
  ['ar', 'العربية', 'Arabic', 'rtl'], ['he', 'עברית', 'Hebrew', 'rtl'],
  ['ur', 'اردو', 'Urdu', 'rtl'],
  ['zh-Hans', '简体中文', 'Chinese (Simplified)', 'ltr'],
  ['zh-Hant', '繁體中文', 'Chinese (Traditional)', 'ltr'],
  ['ja', '日本語', 'Japanese', 'ltr'], ['ko', '한국어', 'Korean', 'ltr'],
  ['hi', 'हिन्दी', 'Hindi', 'ltr'], ['bn', 'বাংলা', 'Bengali', 'ltr'],
  ['ta', 'தமிழ்', 'Tamil', 'ltr'], ['te', 'తెలుగు', 'Telugu', 'ltr'],
  ['mr', 'मराठी', 'Marathi', 'ltr'], ['pa', 'ਪੰਜਾਬੀ', 'Punjabi', 'ltr'],
  ['th', 'ไทย', 'Thai', 'ltr'], ['vi', 'Tiếng Việt', 'Vietnamese', 'ltr'],
  ['id', 'Bahasa Indonesia', 'Indonesian', 'ltr'], ['ms', 'Bahasa Melayu', 'Malay', 'ltr'],
  ['fil', 'Filipino', 'Filipino', 'ltr'], ['my', 'မြန်မာ', 'Burmese', 'ltr'],
  ['km', 'ខ្មែរ', 'Khmer', 'ltr'], ['lo', 'ລາວ', 'Lao', 'ltr'],
  ['ne', 'नेपाली', 'Nepali', 'ltr'], ['si', 'සිංහල', 'Sinhala', 'ltr'],
].map(([code, autonym, english, dir]) => ({ code, autonym, english, dir }));

const localeOf = (code) => LOCALES.find((l) => l.code === code) || LOCALES[0];
const isRtl = (code) => localeOf(code).dir === 'rtl';

/** Match a browser language to a supported locale; never geolocate. */
function matchLocale(lang) {
  if (!lang) return 'en-US';
  const want = String(lang).toLowerCase();
  const exact = LOCALES.find((l) => l.code.toLowerCase() === want);
  if (exact) return exact.code;
  if (want.startsWith('zh')) return /hant|tw|hk|mo/.test(want) ? 'zh-Hant' : 'zh-Hans';
  const base = want.split('-')[0];
  return LOCALES.find((l) => l.code === base)?.code || 'en-US';
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Sorted by autonym (locale-aware), en-US pinned first as source. */
function sortedLocales() {
  const [first, ...rest] = LOCALES;
  return [first, ...rest.sort((a, b) => a.autonym.localeCompare(b.autonym, 'en'))];
}

/** Accessible language picker: native select dropdown, no flags.
 * Native type-ahead (type first letters), keyboard and screen-reader
 * support come from the platform control. Jan, Dec 31 2026: dropdown. */
function languagePicker(current, strings = {}) {
  const t = (s) => strings[s] || s;
  const options = sortedLocales().map((l) => {
    const sel = l.code === current;
    const label = l.autonym === l.english ? l.autonym : `${l.autonym} — ${l.english}`;
    return `<option value="${l.code}" data-locale="${l.code}" lang="${l.code}" dir="${l.dir}"`
      + `${sel ? ' selected' : ''}>${esc(label)}</option>`;
  }).join('');
  return `<div class="lang-picker">
    <label for="lang-select">${esc(t('Language'))}</label>
    <select id="lang-select" data-lang-select aria-label="${esc(t('Choose language'))}">${options}</select>
    <p class="small muted lang-note">${esc(t('Languages are listed by their own names. No flags: a language is not a country.'))}</p>
    <p class="small muted lang-note">${esc(t('Machine-assisted translation, pending native-speaker review. Not certified.'))}</p>
  </div>`;
}

const phraseCache = new Map();
function phrases(dict) {
  if (!phraseCache.has(dict)) {
    phraseCache.set(dict, Object.keys(dict).filter((k) => k.length >= 14)
      .sort((a, b) => b.length - a.length));
  }
  return phraseCache.get(dict);
}

/** Translate one visible string; exact, then longest-phrase for dynamic text. */
function translateString(text, code) {
  if (!code || code.startsWith('en')) return text;
  const dict = TRANSLATIONS[code] || {};
  const trimmed = text.trim();
  if (dict[trimmed]) return text.replace(trimmed, dict[trimmed]);
  let out = text;
  for (const p of phrases(dict)) {
    if (out.includes(p)) out = out.split(p).join(dict[p]);
  }
  return out;
}

/** Translate rendered HTML text nodes + accessible attributes in place. */
function translateHtml(html, code) {
  if (!code || code.startsWith('en')) return html;
  return html
    .replace(/(aria-label|title|placeholder|alt)="([^"]+)"/g,
      (m, a, v) => `${a}="${esc(translateString(v, code))}"`)
    .replace(/>([^<]+)</g, (m, v) => `>${translateString(v, code)}<`);
}

/** Locale-correct formatting helpers (Intl; no assumed conventions). */
const fmtNumber = (v, code, opts) =>
  new Intl.NumberFormat(code, opts).format(v);
const fmtPercent = (v, code) =>
  new Intl.NumberFormat(code, { style: 'percent', maximumFractionDigits: 0 }).format(v);
const fmtDate = (d, code) =>
  new Intl.DateTimeFormat(code, { dateStyle: 'medium' }).format(d);
const pluralCategory = (n, code) => new Intl.PluralRules(code).select(n);
const weekStart = (code) => {
  try { return new Intl.Locale(code).weekInfo?.firstDay ?? null; } catch { return null; }
};
/** Bidi-isolate a name/number/Latin run inside RTL text. */
const bidiIsolate = (s) => `\u2066${s}\u2069`;

return {LOCALES,localeOf,isRtl,matchLocale,sortedLocales,languagePicker,translateString,translateHtml,fmtNumber,fmtPercent,fmtDate,pluralCategory,weekStart,bidiIsolate};
})();

const __m_src_classrooms_js = (() => {
// Classroom registry + all-school aggregation for Guidepost.
// Author: Dr. Jorge O. Nelson
// Partner Development Manager: Jan Anders Nelson
// Aggregate-only administrator framing: enrollment counts, never student
// names required. Small cells (<5 students) are suppressed in school
// aggregates. Support and resources framing — no ranking leaderboard.

const SCHOOL_SUPPRESSION_THRESHOLD = 5;
const CLASSROOM_METRIC_IDS = [
  'achievement', 'engagement', 'metacognition', 'feedback', 'questioning',
  'seatwork', 'wellbeing', 'attendance', 'counselor', 'ai', 'equity',
];

const finite = (v) => typeof v === 'number' && Number.isFinite(v);
const round1 = (v) => Math.round(v * 10) / 10;
const cleanText = (v, max = 120) => String(v ?? '').trim().slice(0, max);
const slug = (v) => cleanText(v, 80).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '') || 'classroom';

function classroomLabel(c = {}) {
  const bits = [c.subject, c.gradeLevel ? `Grade ${c.gradeLevel}` : c.level,
    c.room ? `Room ${c.room}` : '', c.period ? (/^period\b/i.test(c.period) ? c.period : `Period ${c.period}`) : '']
    .filter(Boolean);
  return bits.join(' · ') || c.id || 'Classroom';
}

/** Validate + normalize one classroom. Returns {ok, classroom, errors}. */
function normalizeClassroom(input = {}, existingIds = []) {
  const errors = [];
  const subject = cleanText(input.subject);
  if (!subject) errors.push('Subject is required.');
  const enrollment = input.enrollment === '' || input.enrollment == null
    ? null : Number(input.enrollment);
  if (enrollment !== null && (!Number.isInteger(enrollment) || enrollment < 0 || enrollment > 500)) {
    errors.push('Enrollment must be a whole number from 0 to 500 (aggregate count only).');
  }
  const metrics = {};
  for (const id of CLASSROOM_METRIC_IDS) {
    const m = input.metrics?.[id];
    if (!m) continue;
    const value = m.value === '' || m.value == null ? null : Number(m.value);
    if (value !== null && !finite(value)) { errors.push(`${id} metric is not a number.`); continue; }
    metrics[id] = {
      value,
      low: finite(Number(m.low)) && m.low !== '' && m.low != null ? Number(m.low) : undefined,
      high: finite(Number(m.high)) && m.high !== '' && m.high != null ? Number(m.high) : undefined,
      prior: finite(Number(m.prior)) && m.prior !== '' && m.prior != null ? Number(m.prior) : undefined,
      goal: finite(Number(m.goal)) && m.goal !== '' && m.goal != null ? Number(m.goal) : undefined,
      benchmark: finite(Number(m.benchmark)) && m.benchmark !== '' && m.benchmark != null ? Number(m.benchmark) : undefined,
      benchmarkLabel: cleanText(m.benchmarkLabel, 160) || undefined,
      source: cleanText(m.source, 240) || undefined,
      trend: Array.isArray(m.trend) ? m.trend.filter((p) => finite(p?.value))
        .map((p) => ({ label: cleanText(p.label, 40), value: p.value })) : undefined,
    };
  }
  let id = cleanText(input.id, 80) || slug([subject, input.room, input.period].filter(Boolean).join('-'));
  if (existingIds.includes(id) && input.id == null) {
    let n = 2; while (existingIds.includes(`${id}-${n}`)) n += 1; id = `${id}-${n}`;
  }
  const tags = Array.isArray(input.tags) ? input.tags
    : String(input.tags || '').split(/[;,]/);
  const classroom = {
    id, subject,
    room: cleanText(input.room, 40),
    gradeLevel: cleanText(input.gradeLevel, 40),
    level: cleanText(input.level, 60),
    teacherName: cleanText(input.teacherName, 80),
    teacherId: cleanText(input.teacherId, 80),
    period: cleanText(input.period, 40),
    schoolYear: cleanText(input.schoolYear, 40),
    term: cleanText(input.term, 60),
    enrollment,
    tags: [...new Set(tags.map((t) => cleanText(t, 40)).filter(Boolean))].slice(0, 12),
    archived: Boolean(input.archived),
    metrics,
    source: cleanText(input.source, 240) || 'Classroom registry (local only)',
    updatedAt: cleanText(input.updatedAt, 40) || null,
  };
  return { ok: errors.length === 0, classroom, errors };
}

function addClassroom(classrooms = [], input = {}) {
  const { ok, classroom, errors } = normalizeClassroom(input, classrooms.map((c) => c.id));
  if (!ok) return { classrooms, classroom: null, errors };
  if (classrooms.some((c) => c.id === classroom.id)) {
    return { classrooms, classroom: null, errors: [`Classroom id already exists: ${classroom.id}`] };
  }
  return { classrooms: [...classrooms, classroom], classroom, errors: [] };
}

function updateClassroom(classrooms = [], id, patch = {}) {
  const current = classrooms.find((c) => c.id === id);
  if (!current) return { classrooms, classroom: null, errors: [`No classroom with id ${id}`] };
  const { ok, classroom, errors } = normalizeClassroom(
    { ...current, ...patch, id, metrics: patch.metrics || current.metrics });
  if (!ok) return { classrooms, classroom: null, errors };
  return {
    classrooms: classrooms.map((c) => (c.id === id ? classroom : c)),
    classroom, errors: [],
  };
}

function archiveClassroom(classrooms = [], id, archived = true) {
  return updateClassroom(classrooms, id, { archived });
}

function weighted(rows, pick) {
  let total = 0; let sum = 0;
  for (const r of rows) {
    const v = pick(r);
    if (finite(v) && finite(r.enrollment) && r.enrollment > 0) {
      sum += v * r.enrollment; total += r.enrollment;
    }
  }
  return total ? { value: sum / total, enrollment: total } : { value: null, enrollment: 0 };
}

function quantile(sorted, q) {
  if (!sorted.length) return null;
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos); const rest = pos - base;
  return sorted[base + 1] === undefined ? sorted[base]
    : sorted[base] + rest * (sorted[base + 1] - sorted[base]);
}

/**
 * Aggregate every active classroom into all-school gauges.
 * Weighted by enrollment; spread/distribution/coverage always shown;
 * classrooms under the suppression threshold never contribute values.
 */
function aggregateSchool(classrooms = [], {
  threshold = SCHOOL_SUPPRESSION_THRESHOLD, goals = {}, _nested = false,
} = {}) {
  const active = classrooms.filter((c) => !c.archived);
  const archived = classrooms.filter((c) => c.archived);
  const eligible = active.filter((c) => finite(c.enrollment) && c.enrollment >= threshold);
  const suppressed = active.filter((c) => !finite(c.enrollment) || c.enrollment < threshold);
  const totalEnrollment = eligible.reduce((a, c) => a + c.enrollment, 0);
  const metrics = {}; const detail = {};
  for (const id of CLASSROOM_METRIC_IDS) {
    const reporting = eligible.filter((c) => finite(c.metrics?.[id]?.value));
    const missing = eligible.filter((c) => !finite(c.metrics?.[id]?.value));
    const w = weighted(reporting, (c) => c.metrics[id].value);
    const prior = weighted(reporting, (c) => c.metrics[id].prior);
    const low = weighted(reporting, (c) => c.metrics[id].low);
    const high = weighted(reporting, (c) => c.metrics[id].high);
    const goalW = weighted(reporting, (c) => c.metrics[id].goal);
    const benchW = weighted(reporting, (c) => c.metrics[id].benchmark);
    const values = reporting.map((c) => c.metrics[id].value).sort((a, b) => a - b);
    const mean = w.value;
    const variance = mean === null ? null : reporting.reduce(
      (a, c) => a + c.enrollment * (c.metrics[id].value - mean) ** 2, 0)
      / Math.max(1, reporting.reduce((a, c) => a + c.enrollment, 0));
    const buckets = { building: 0, growing: 0, strong: 0 };
    const bucketStudents = { building: 0, growing: 0, strong: 0 };
    for (const c of reporting) {
      const v = id === 'equity' ? Math.max(0, 100 - (c.metrics[id].value / 30) * 100)
        : c.metrics[id].value;
      const key = v < 50 ? 'building' : v < 75 ? 'growing' : 'strong';
      buckets[key] += 1; bucketStudents[key] += c.enrollment;
    }
    const trendLabels = [...new Set(reporting.flatMap(
      (c) => (c.metrics[id].trend || []).map((p) => p.label)))];
    const trend = trendLabels.map((label) => {
      const rows = reporting.filter((c) => c.metrics[id].trend?.some((p) => p.label === label));
      const tw = weighted(rows, (c) => c.metrics[id].trend.find((p) => p.label === label)?.value);
      return { label, value: tw.value === null ? null : round1(tw.value),
        classrooms: rows.length, enrollment: tw.enrollment };
    });
    detail[id] = {
      reportingClassrooms: reporting.length,
      eligibleClassrooms: eligible.length,
      missingClassrooms: missing.map((c) => classroomLabel(c)),
      reportingEnrollment: w.enrollment,
      coverageClassrooms: eligible.length ? round1((reporting.length / eligible.length) * 100) : null,
      coverageEnrollment: totalEnrollment ? round1((w.enrollment / totalEnrollment) * 100) : null,
      spread: mean === null ? null : {
        sd: round1(Math.sqrt(variance)),
        min: round1(values[0]), q1: round1(quantile(values, 0.25)),
        median: round1(quantile(values, 0.5)), q3: round1(quantile(values, 0.75)),
        max: round1(values.at(-1)),
      },
      distribution: { classrooms: buckets, students: bucketStudents },
      trend,
    };
    metrics[id] = {
      value: mean === null ? null : round1(mean),
      low: low.value === null ? undefined : round1(low.value),
      high: high.value === null ? undefined : round1(high.value),
      prior: prior.value === null ? undefined : round1(prior.value),
      goal: finite(goals[id]) ? goals[id] : (goalW.value === null ? undefined : round1(goalW.value)),
      benchmark: benchW.value === null ? undefined : round1(benchW.value),
      benchmarkLabel: reporting.find((c) => c.metrics[id].benchmarkLabel)?.metrics[id].benchmarkLabel,
      source: mean === null
        ? `No classroom data yet for this area (${eligible.length} eligible classrooms; missing data stays missing, never invented)`
        : `All-school aggregate: enrollment-weighted mean of ${reporting.length} of ${eligible.length} eligible classrooms `
          + `(${w.enrollment} students aggregate); spread and coverage in the table below; `
          + `classrooms under ${threshold} students suppressed`,
      noData: mean === null,
    };
  }
  const groupBy = (keyOf) => {
    const groups = new Map();
    for (const c of eligible) {
      const key = keyOf(c) || 'Not specified';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(c);
    }
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([label, rows]) => {
      const agg = aggregateSchool(rows, { threshold, goals, _nested: true });
      return {
        label, classrooms: rows.length,
        enrollment: rows.reduce((a, c) => a + c.enrollment, 0),
        metrics: agg.metrics, detail: agg.detail,
        classroomIds: rows.map((c) => c.id),
      };
    });
  };
  const gapsFor = (groups, metricId = 'achievement') => {
    const usable = groups.filter((g) => finite(g.metrics[metricId]?.value)
      && g.enrollment >= threshold);
    if (usable.length < 2) return null;
    const sorted = [...usable].sort((a, b) => a.metrics[metricId].value - b.metrics[metricId].value);
    const lowG = sorted[0]; const highG = sorted.at(-1);
    return {
      metric: metricId,
      gap: round1(highG.metrics[metricId].value - lowG.metrics[metricId].value),
      lowerGroup: lowG.label, higherGroup: highG.label,
      note: 'Gap describes where support and resources may be needed; it is not a ranking of teachers or students.',
    };
  };
  const bySubject = _nested ? [] : groupBy((c) => c.subject);
  const byGrade = _nested ? [] : groupBy((c) => (c.gradeLevel ? `Grade ${c.gradeLevel}` : c.level));
  return {
    threshold,
    classroomCount: active.length,
    eligibleClassrooms: eligible.length,
    suppressedClassrooms: suppressed.length,
    suppressedLabels: suppressed.map((c) => classroomLabel(c)),
    archivedClassrooms: archived.length,
    totalEnrollment,
    metrics, detail, bySubject, byGrade,
    equityGaps: [
      { scope: 'Subject', ...gapsFor(bySubject) },
      { scope: 'Grade / level', ...gapsFor(byGrade) },
    ].filter((g) => finite(g.gap)),
    classrooms: active.map((c) => ({
      ...c,
      label: classroomLabel(c),
      suppressed: !finite(c.enrollment) || c.enrollment < threshold,
      missingMetrics: CLASSROOM_METRIC_IDS.filter((id) => !finite(c.metrics?.[id]?.value)),
    })),
  };
}

/**
 * Role scope. Administrator: aggregate only. Teacher: own classroom.
 * Counselor: consented caseload classrooms only. Student: own classroom
 * aggregate against own goal, never other classrooms.
 */
function classroomAccess(role, classroom, user = {}) {
  if (!classroom) return { allowed: false, scope: 'none' };
  if (role === 'administrator') return { allowed: true, scope: 'aggregate' };
  if (role === 'teacher') {
    const own = (user.teacherId && classroom.teacherId === user.teacherId)
      || (user.teacherName && classroom.teacherName === user.teacherName)
      || (user.classroomIds || []).includes(classroom.id);
    return { allowed: Boolean(own), scope: own ? 'own-classroom' : 'none' };
  }
  if (role === 'counselor') {
    const consented = (user.consentedClassroomIds || []).includes(classroom.id);
    return { allowed: consented, scope: consented ? 'consented-caseload' : 'none' };
  }
  if (role === 'student') {
    const own = user.classroomId === classroom.id;
    return { allowed: own, scope: own ? 'own-classroom-aggregate' : 'none' };
  }
  return { allowed: false, scope: 'none' };
}

const CSV_COLUMNS = ['id', 'subject', 'room', 'gradeLevel', 'level', 'teacherName',
  'period', 'schoolYear', 'term', 'enrollment', 'tags', 'archived',
  ...CLASSROOM_METRIC_IDS];
const csvCell = (v) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
};

function classroomsToCsv(classrooms = []) {
  const rows = classrooms.map((c) => CSV_COLUMNS.map((col) => {
    if (CLASSROOM_METRIC_IDS.includes(col)) return csvCell(c.metrics?.[col]?.value ?? '');
    if (col === 'tags') return csvCell((c.tags || []).join(';'));
    if (col === 'archived') return csvCell(c.archived ? 'yes' : 'no');
    return csvCell(c[col] ?? '');
  }).join(','));
  return [
    '# Guidepost classrooms — aggregate enrollment only, no student names required',
    '# Author: Dr. Jorge O. Nelson',
    '# Partner Development Manager: Jan Anders Nelson',
    CSV_COLUMNS.join(','), ...rows,
  ].join('\n') + '\n';
}

function parseCsvRows(text) {
  const rows = []; let row = []; let cell = ''; let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function classroomsFromCsv(text = '') {
  const lines = String(text).split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#'));
  if (!lines.length) return { classrooms: [], errors: ['No classroom CSV rows found.'] };
  const rows = parseCsvRows(lines.join('\n'));
  const headers = rows[0].map((h) => h.trim());
  const aliases = {
    grade: 'gradeLevel', grade_level: 'gradeLevel', teacher: 'teacherName',
    students: 'enrollment', class_size: 'enrollment', year: 'schoolYear',
  };
  const classrooms = []; const errors = [];
  rows.slice(1).forEach((cells, i) => {
    const raw = { metrics: {} };
    headers.forEach((h, j) => {
      const key = aliases[h] || h;
      if (CLASSROOM_METRIC_IDS.includes(key)) {
        if (cells[j]?.trim()) raw.metrics[key] = { value: Number(cells[j]) };
      } else raw[key] = cells[j]?.trim();
    });
    raw.archived = /^(yes|true|1)$/i.test(raw.archived || '');
    raw.source = 'Classroom CSV import (local only)';
    const result = addClassroom(classrooms, raw);
    if (result.errors.length) errors.push(`Line ${i + 2}: ${result.errors.join(' ')}`);
    else classrooms.push(result.classroom);
  });
  return { classrooms, errors };
}

return {SCHOOL_SUPPRESSION_THRESHOLD,CLASSROOM_METRIC_IDS,classroomLabel,normalizeClassroom,addClassroom,updateClassroom,archiveClassroom,aggregateSchool,classroomAccess,classroomsToCsv,classroomsFromCsv};
})();

const __m_src_ui_research_js = (() => {
// Research guides on demand. Jorge O. Nelson, author and owner;
// Jan Anders Nelson, Partner Development Manager. Every claim below comes from the
// model's parameter register (src/engine/parameters.js) or the
// dissertation lineage in docs/history.md — no new citations invented.
const { PARAMETERS } = __m_src_engine_parameters_js;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const byId = Object.fromEntries(PARAMETERS.map((p) => [p.id, p]));
const guideFromParam = (id, what) => {
  const p = byId[id];
  return {
    title: p.label, what,
    effect: `${p.value} ${p.unit} (range ${p.low}–${p.high})`,
    source: p.source, vintage: p.vintage, uncertainty: p.evidence,
  };
};

const RESEARCH_GUIDES = {
  achievement: {
    title: 'Student achievement',
    what: 'The headline stock in Jorge’s structure: achievement accumulates from structuring, questioning, reacting/feedback, independence, expectation, metacognition, and engagement. Gauges show class/aggregate level, never a forecast about one child.',
    effect: 'Steady state 100% published (computed 97.4% from Appendix F); 8 of 13 published runs reproduce within ±3 points',
    source: 'Jorge O. Nelson (1995), Teacher Behavior and Student Achievement, Ed.D. dissertation, University of Memphis, Tables 5–7 pp.62–70, Appendix F pp.107–119',
    vintage: '1995 lineage; live parameters current research',
    uncertainty: 'Effect sizes are averages across studies, not guarantees for a classroom. Bands show parameter-range uncertainty, not structural uncertainty.',
  },
  clarity: guideFromParam('clarityEffect', 'Clear explanations, examples, and checks for understanding in the giving-information sector.'),
  expectation: guideFromParam('expectationEffect', 'What teachers and students expect achievement to be; in Jorge’s structure expectation feeds back from achievement itself.'),
  management: guideFromParam('managementEffect', 'Organised, well-managed direct instruction: routines, pacing, and response opportunities.'),
  questioning: guideFromParam('questioningEffect', 'Higher-order questions and discussion that make students think, not only recall.'),
  waitTime: {
    title: 'Post-question wait time',
    what: 'Pause after asking a question before taking answers. Jorge’s 1995 curve reached exactly 100 at 3.00 seconds; the live model keeps a threshold near 3 seconds with wide uncertainty instead.',
    effect: 'Threshold about 2.7s (range 2.0–3.5s); strength weight assumed, wide range',
    source: 'Rowe (1974, 1986); Tobin review (1987); Jorge O. Nelson dissertation Appendix F wait-time GRAPH',
    vintage: '1974–1987; no large modern trial, never meta-analysed',
    uncertainty: 'Old, consistent in direction, thin evidence. Treat the 3-second mark as a guide, not a law.',
  },
  feedback: guideFromParam('feedbackEffect', 'Feedback that is specific, about the task and the next step — praise and negation alone are the 1995 version this refines.'),
  feedbackUptake: guideFromParam('feedbackUptakeEffect', 'Feedback only works when it is acted on: revision after feedback is the measurable half.'),
  metacognition: guideFromParam('metacognitionEffect', 'Planning, monitoring, and evaluating learning, taught inside subject content. No 1995 equivalent sector; added from current evidence.'),
  seatwork: guideFromParam('seatworkEffect', 'Independent practice at a success rate students can sustain, with help available when stuck.'),
  homework: guideFromParam('homeworkEffect', 'Homework support, stronger at secondary than primary level in the EEF strand.'),
  wellbeing: guideFromParam('wellbeingEffect', 'Teacher wellbeing reaches achievement modestly and indirectly, through interaction quality and absence — replacing Jorge’s one-way burnout collapse. Wellbeing data belongs to the teacher.'),
  workload: guideFromParam('illBeingEffect', 'Workload and absence erode wellbeing; ill-being is associated with lower interaction quality and higher absenteeism. Mostly correlational evidence.'),
  counselor: guideFromParam('counselorSupportEffect', 'Guide by the side: check-ins, agreed goals, and teacher consultation enter as a support flow into engagement, attendance, and metacognition. ASCA gives practice structure, not an effect size.'),
  engagement: guideFromParam('engagementEffect', 'Engagement/attendance stock added to Jorge’s structure. Weight is a transparent assumption pending a cited synthesis.'),
  attendance: guideFromParam('attendanceEffect', 'Time in class bounds what instruction can do. Attendance trend is also a counselor conversation signal, observed — never a child label.'),
  equity: {
    title: 'Equity gap (aggregate)',
    what: 'Gap between large public groups from aggregate data (NAEP/OSPI/CRDC), with small cells suppressed under 10. Jorge’s 1995 binary SES input does not carry over; gaps come from public aggregates, not tagging children.',
    effect: 'Working goal: gap of 5 points or less (stakeholder-set marker, pending Jorge)',
    source: 'Public aggregate sources in spec §3.3; suppression rule spec §4',
    vintage: 'Public data vintage shown on the gauge',
    uncertainty: 'Aggregate gaps describe systems, not individual students. Small groups are suppressed, never displayed.',
  },
  ai: {
    title: 'AI use in the classroom — quality, not minutes',
    what: 'Guided AI use means teacher-designed hints, feedback, and questioning that keep the student thinking; reliance means answer-first offloading. The gauge scores guided quality and unaided practice against reliance risk, shown separately in its source line. Guidepost itself sends no student data to AI services by default.',
    effect: 'Guided-use parameter 0.35 (range -0.05 to 0.68, discounted assumption); reliance-risk weight 0.25 (range 0 to 0.60). More AI is not automatically better.',
    source: 'Ma (2025) J. Computer Assisted Learning meta-analysis, 34 studies, g=0.68; Chen & Cheung (2025) Educational Research Review 49, 57 studies, g=0.80, metacognition g=0.08 n.s.; Bastani et al. (2025) PNAS 122(26) RCT, ~1,000 HS math students; EEF/NFER ChatGPT lesson-preparation trial (Dec 2024), 259 teachers, 31% prep-time saved, no pupil-attainment measure; UNESCO Guidance for Generative AI in Education and Research (2023); U.S. Dept. of Education, AI and the Future of Teaching and Learning (2023) and grant guidance (July 22, 2025)',
    vintage: '2023-2025; EEF guided-AI RCTs announced Nov 2026, results 2027-28',
    uncertainty: 'Meta-analyses are mostly short-term and much higher-education; assisted performance overstates unaided learning. Best practices from guidance (human in loop, privacy, equity of access, integrity by assessment design) are guidance, not effect sizes.',
  },
  aiDebate: {
    title: 'Open debate: does AI reliance inhibit critical thinking in developing brains?',
    what: 'Unsettled. For concern: Bastani et al. (2025) unrestricted GPT-4 raised practice scores 48% but lowered unaided exam scores 17%; Gerlich (2025, n=666) found frequent AI use correlated with lower critical-thinking scores (r=-0.68), mediated by offloading — correlation, reverse causation plausible; Kosmyna et al. MIT preprint (2025, n=54) found weakest EEG connectivity and poor essay recall in the LLM group — small, one task, not peer-reviewed at posting, EEG engagement is not capacity or damage. Against a settled harm claim: guided/tutoring designs show gains or harm removed (Bastani guarded tutor; meta-analyses above), and structured use can scaffold analysis. Short-term assisted performance, unaided assessment, and long-term capacity are three different outcomes; only the first two have data, the third — developing brains over years — does not yet.',
    effect: 'No settled effect size. Model carries a reliance-risk term, younger-age modifier, and unaided-practice protective factor as stated assumptions pending Jorge.',
    source: 'Bastani et al. (2025) PNAS 122(26):e2422633122; Gerlich (2025) Societies 15(1):6; Kosmyna et al. (2025) arXiv:2506.08872 preprint; OECD Digital Education Outlook 2026; UNESCO age-appropriateness background paper (2026)',
    vintage: '2025-2026',
    uncertainty: 'Developmental, longitudinal evidence is absent. Younger learners get stronger guardrails in the model by assumption, following UNESCO/OECD age-appropriate guidance, not measured dose-response.',
  },
  collectiveEfficacy: guideFromParam('collectiveEfficacyEffect', 'School-level belief that staff together can move achievement; administrator view, not the single-classroom run.'),
  schoolAggregate: {
    title: 'All-school aggregation across classrooms',
    what: 'Every classroom rolls into school success gauges weighted by aggregate enrollment, with distribution, spread, coverage, trend, and missing data shown beside the mean. Drill-down runs school to subject or grade to classroom. Framing is support and resources, never a ranking leaderboard; classrooms under 5 students are suppressed.',
    effect: 'No effect size claimed; aggregation and equity-monitoring method. Collective teacher efficacy is the school-level research strand behind acting on the aggregate together.',
    source: 'Jorge O. Nelson (1993) School System Simulation, ERIC ED371444: leaders load school data and trial-run ideas; collective efficacy parameter in src/engine/parameters.js; public equity aggregates NAEP/OSPI/CRDC with suppression',
    vintage: '1993 lineage; current parameters and public-data vintage shown on gauges',
    uncertainty: 'A weighted mean can hide spread, so Guidepost never shows it alone. Missing classroom data stays missing and is named; small cells are suppressed rather than estimated.',
  },
  goals: {
    title: 'Agreed goals (guide by the side)',
    what: 'The student picks the next goal beside the counselor; the app records goal, next step, and revisit date in words the student saw. Counselor notes never enter the app.',
    effect: 'No effect size claimed; practice framework',
    source: 'ASCA National Model, 5th edition (2025): Define, Manage, Deliver, Assess; MTSS Tier 1/2/3 as support provided',
    vintage: '2025',
    uncertainty: 'Goal progress is observed agreed-plan follow-through, not a prediction or risk score.',
  },
};

/** Guide id for a slider id, or null. */
function guideIdForSlider(sliderId) {
  return {
    'sc-feedback': 'feedback', 'sc-wait': 'waitTime', 'sc-workload': 'workload',
    'sc-ai-guided': 'ai', 'sc-ai-reliance': 'aiDebate',
    'student-revise': 'feedbackUptake', 'student-attendance': 'attendance',
    'session-attendance': 'attendance', 'session-revise': 'feedbackUptake',
  }[sliderId] || null;
}

/** Info-on-demand research guide card (native details, works offline). */
function researchGuide(guideId) {
  const g = RESEARCH_GUIDES[guideId];
  if (!g) return '';
  return `<details class="research-guide" data-guide="${esc(guideId)}">
    <summary aria-label="Research guide: ${esc(g.title)}">ⓘ Research guide</summary>
    <div class="research-card" role="note">
      <p class="research-title"><strong>${esc(g.title)} — what the research says</strong></p>
      <p>${esc(g.what)}</p>
      <p><strong>Effect / range:</strong> ${esc(g.effect)}</p>
      <p><strong>Source:</strong> ${esc(g.source)} · <strong>Vintage:</strong> ${esc(g.vintage)}</p>
      <p><strong>Uncertainty, plainly:</strong> ${esc(g.uncertainty)}</p>
    </div>
  </details>`;
}

return {RESEARCH_GUIDES,guideIdForSlider,researchGuide};
})();

const __m_src_ui_util_js = (() => {
// Shared UI helpers. Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
// Render functions are pure: state in, HTML string out (testable in Node, offline).

/** Escape text for HTML. @param {*} s */
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Credit line — Jorge first, everywhere. */
function creditLine() {
  return '<p class="credit">Author: <strong>Dr. Jorge O. Nelson</strong><br>Partner Development Manager: Jan Anders Nelson</p>';
}

/** Visible synthetic-data label whenever demo mode is on. */
function demoBanner(state) {
  if (!state?.demo) return '';
  if (state?.jorgeDemo?.loaded) {
    return '<p class="demo-banner" role="note">SYNTHETIC DEMO DATA — demo data generated from '
      + 'Jorge O. Nelson’s 1995 model (dissertation Tables 5–7, Appendix F), not real students. '
      + 'No real student, teacher, or counselor records are shown.</p>';
  }
  return '<p class="demo-banner" role="note">SYNTHETIC DEMO DATA — invented for demonstration, '
    + 'labeled as such. No real student, teacher, or counselor records are shown.</p>';
}

/** Whole days between an ISO timestamp and `now` (ISO), or null. */
function stalenessDays(retrievedAt, now) {
  const a = Date.parse(retrievedAt || ''); const b = Date.parse(now || '');
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return Math.max(0, Math.floor((b - a) / 86400000));
}

/** "Source: X · retrieved DATE · N days old (stale)" provenance line. */
function provenanceLine(p, now) {
  if (!p) return '<p class="small muted">Provenance: not recorded.</p>';
  const days = stalenessDays(p.retrievedAt, now);
  const age = days === null ? 'age unknown'
    : days === 0 ? 'retrieved today' : `${days} day${days === 1 ? '' : 's'} old`;
  const stale = days !== null && days > 30 ? ' — <strong>stale, refresh before relying on it</strong>' : '';
  const vintage = p.vintage ? ` · vintage ${esc(p.vintage)}` : '';
  return `<p class="small muted">Source: ${esc(p.source || 'unknown')} · retrieved `
    + `${esc((p.retrievedAt || '').slice(0, 10) || 'unknown')} · ${age}${vintage}${stale}</p>`;
}

/** Format a number with fixed digits, em dash for missing. */
function num(v, digits = 0) {
  return (typeof v === 'number' && Number.isFinite(v)) ? v.toFixed(digits) : '—';
}

/** Standard view wrapper: credit first, demo label, heading, lede, body. */
function viewShell(state, title, lede, body, extraClass = '') {
  return `<section class="${esc(extraClass)}">${creditLine()}${demoBanner(state)}`
    + `<h1>${esc(title)}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}${body}</section>`;
}

/** Plain-language slider row with a real label and live output. */
const { researchGuide, guideIdForSlider } = __m_src_ui_research_js;

function sliderRow({ id, label, value, min = 0, max = 100, step = 1, unit = '', plain = '' }) {
  const v = typeof value === 'number' ? value : min;
  return `<div class="slider-row"><label for="slider-${esc(id)}">${esc(label)}: `
    + `<output id="out-${esc(id)}" for="slider-${esc(id)}">${esc(num(v, step < 1 ? 1 : 0))}${esc(unit)}</output></label>`
    + (plain ? `<p class="small muted">${esc(plain)}</p>` : '')
    + `<input type="range" id="slider-${esc(id)}" data-slider="${esc(id)}" min="${min}" max="${max}" `
    + `step="${step}" value="${v}" aria-describedby="out-${esc(id)}">`
    + `${guideIdForSlider(id) ? researchGuide(guideIdForSlider(id)) : ''}</div>`;
}

return {esc,creditLine,demoBanner,stalenessDays,provenanceLine,num,viewShell,sliderRow};
})();

const __m_src_ui_chart_js = (() => {
// SVG trajectory chart with uncertainty band. Pure string builder, no DOM.
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
// Bands, not lines, for anything projected (spec §4/§5.2).
const { esc, num } = __m_src_ui_util_js;

const pts = (series) => (series || [])
  .map((d) => ({ x: d.day ?? d.x, y: d.value ?? d.achievement ?? d.y }))
  .filter((d) => Number.isFinite(d.x) && Number.isFinite(d.y));

/**
 * @param {{title:string, observed?:Array, median?:Array, low?:Array, high?:Array,
 *  benchmark?:{value:number,label:string}, yLabel?:string, caption?:string}} o
 * @returns {string} figure HTML with inline SVG
 */
function trajectoryChart(o) {
  const observed = pts(o.observed); const median = pts(o.median);
  const low = pts(o.low); const high = pts(o.high);
  const all = [...observed, ...median, ...low, ...high];
  if (!all.length) {
    return `<figure class="chart"><figcaption>${esc(o.title)}: no data yet — connect data or load the synthetic demo.</figcaption></figure>`;
  }
  const W = 680; const H = 360; const pad = { l: 52, r: 16, t: 18, b: 44 };
  const xMax = Math.max(...all.map((d) => d.x), 1);
  const yMin = 0; const yMax = 100;
  const X = (x) => pad.l + (x / xMax) * (W - pad.l - pad.r);
  const Y = (y) => H - pad.b - ((Math.min(yMax, Math.max(yMin, y)) - yMin) / (yMax - yMin)) * (H - pad.t - pad.b);
  const line = (s) => s.map((d) => `${X(d.x).toFixed(1)},${Y(d.y).toFixed(1)}`).join(' ');
  const band = (low.length && high.length)
    ? `<polygon points="${line(high)} ${line([...low].reverse())}" fill="var(--band)" opacity="0.55"><title>Uncertainty band</title></polygon>` : '';
  const bench = o.benchmark && Number.isFinite(o.benchmark.value)
    ? `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(o.benchmark.value)}" y2="${Y(o.benchmark.value)}" stroke="var(--bench)" stroke-width="2" stroke-dasharray="7 4"><title>${esc(o.benchmark.label)}: ${num(o.benchmark.value)}</title></line>`
      + `<text x="${W - pad.r}" y="${Y(o.benchmark.value) - 6}" text-anchor="end" font-size="13" fill="var(--bench)">${esc(o.benchmark.label)} ${num(o.benchmark.value)}</text>` : '';
  const grid = [0, 25, 50, 75, 100].map((y) =>
    `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--line)"/>`
    + `<text x="${pad.l - 8}" y="${Y(y) + 4}" text-anchor="end" font-size="13" fill="var(--muted)">${y}</text>`).join('');
  const last = median[median.length - 1];
  const summary = last ? `Projected median ends near ${num(last.y)} on a 0–100 scale, inside an uncertainty band.` : '';
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title)}. ${esc(summary)}">`
    + `<title>${esc(o.title)}</title><desc>${esc(summary)} Bands show uncertainty; they are not a promise about any child.</desc>`
    + grid + band + bench
    + (median.length ? `<polyline points="${line(median)}" fill="none" stroke="var(--median)" stroke-width="3"><title>Projected median</title></polyline>` : '')
    + (observed.length ? `<polyline points="${line(observed)}" fill="none" stroke="var(--observed)" stroke-width="3" stroke-dasharray="2 5"><title>Observed</title></polyline>`
      + observed.map((d) => `<circle cx="${X(d.x)}" cy="${Y(d.y)}" r="4" fill="var(--observed)"><title>Day ${d.x}: ${num(d.y)}</title></circle>`).join('') : '')
    + `<text x="${pad.l}" y="${H - 12}" font-size="13" fill="var(--muted)">Day 0</text>`
    + `<text x="${W - pad.r}" y="${H - 12}" text-anchor="end" font-size="13" fill="var(--muted)">Day ${xMax}</text>`
    + `<text x="14" y="${pad.t + 4}" font-size="13" fill="var(--muted)">${esc(o.yLabel || 'Achievement (0–100)')}</text>`
    + `</svg><figcaption><strong>${esc(o.title)}.</strong> `
    + `<span class="legend-swatch" style="background:var(--band)"></span>uncertainty band `
    + `<span class="legend-swatch" style="background:var(--median)"></span>projected median `
    + `<span class="legend-swatch" style="background:var(--observed)"></span>observed. `
    + `${esc(o.caption || 'A band, not a line: the future is uncertain, and this is not a forecast about an individual child.')}`
    + `</figcaption></figure>`;
}

return {trajectoryChart};
})();

const __m_src_ui_gauges_js = (() => {
// Success gauges for Guidepost dashboard.
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
// Class/aggregate framing only. A gauge is not a label or forecast
// about an individual child; student progress is against their own goal.
const { esc, num } = __m_src_ui_util_js;
const { researchGuide } = __m_src_ui_research_js;

const clamp100 = (v) => Math.min(100, Math.max(0, v));
const finite = (v) => typeof v === 'number' && Number.isFinite(v);
const lastValue = (series) => {
  const rows = (series || []).filter((d) => finite(d?.value));
  return rows.length ? rows[rows.length - 1].value : null;
};
const earlierValue = (series) => {
  const rows = (series || []).filter((d) => finite(d?.value));
  return rows.length > 2 ? rows[Math.max(0, rows.length - 4)].value : (rows[0]?.value ?? null);
};

/**
 * Metric areas are the model’s existing stocks/sectors and dashboard
 * aggregates (spec §5.1): achievement, engagement, metacognition,
 * reacting/feedback, questioning, seatwork, wellbeing, attendance,
 * counselor support/goals, and public-aggregate equity gap.
 * `goal` is a working goal shown as a marker, not a research claim;
 * stakeholders establish their own goals. Benchmark/steady-state is
 * separate where one exists.
 */
const GAUGE_AREAS = [
  { id: 'achievement', label: 'Student achievement', plain: 'Class-level achievement trajectory, 0–100.', goal: 85, unit: '' },
  { id: 'engagement', label: 'Engagement', plain: 'Engagement stock: attendance, support, success, and participation together.', goal: 80, unit: '' },
  { id: 'metacognition', label: 'Metacognition', plain: 'Planning, monitoring, and evaluating learning.', goal: 75, unit: '' },
  { id: 'feedback', label: 'Feedback quality & uptake', plain: 'Specific feedback, acted on — both halves matter.', goal: 85, unit: '' },
  { id: 'questioning', label: 'Questioning & wait time', plain: 'Question quality with time to think after the question.', goal: 80, unit: '' },
  { id: 'seatwork', label: 'Seatwork & homework support', plain: 'Independent practice at a success rate students can sustain, with help available.', goal: 85, unit: '' },
  { id: 'wellbeing', label: 'Teacher wellbeing', plain: 'Wellbeing, not burnout: higher is healthier. The teacher’s own data.', goal: 80, unit: '' },
  { id: 'attendance', label: 'Attendance', plain: 'Share of school days attended, aggregate.', goal: 95, unit: '%' },
  { id: 'counselor', label: 'Counselor support & goals', plain: 'Agreed goals progressing and support reaching the caseload — never a child score.', goal: 90, unit: '%' },
  { id: 'ai', label: 'AI use in the classroom', plain: 'Quality of AI use — guided, feedback-rich, think-first — shown against reliance risk. More minutes is not better.', goal: 75, unit: '' },
  { id: 'equity', label: 'Equity gap', plain: 'Gap between large public groups. Smaller is better; needle shows closeness to no gap.', goal: 5, unit: ' pts', inverse: true },
];

function metric(state, id, fallback) {
  const m = state.metrics?.[id] || {};
  return { ...fallback, ...m };
}

/** Derive gauge values from current state. Pure; state.metrics wins. */
function deriveGauges(state = {}) {
  const jorge = Boolean(state.jorgeDemo?.loaded);
  const sourceDemo = jorge
    ? 'Jorge demo data generated from Jorge O. Nelson’s 1995 model (Tables 5–7, Appendix F) — not real students'
    : 'Synthetic demo data — invented, labeled';
  const achievement = lastValue(state.teacher?.band?.median) ?? lastValue(state.teacher?.classTrajectory);
  const achievementLow = lastValue(state.teacher?.band?.low);
  const achievementHigh = lastValue(state.teacher?.band?.high);
  const benchmark = state.teacher?.benchmarks?.[0];
  const equityGap = state.admin?.equityGaps?.[0]?.gap;
  const attendance = finite(state.student?.attendanceRate) ? state.student.attendanceRate * 100 : null;
  const feedbackSlider = state.scenarios?.sliders?.find((s) => s.id === 'sc-feedback')?.value;
  const waitSlider = state.scenarios?.sliders?.find((s) => s.id === 'sc-wait')?.value;
  const workloadSlider = state.scenarios?.sliders?.find((s) => s.id === 'sc-workload')?.value;
  const climateWellbeing = state.admin?.climate?.find((c) => /wellbeing/i.test(c.label))?.value;

  const fallbacks = {
    achievement: {
      value: achievement, low: achievementLow, high: achievementHigh,
      prior: earlierValue(state.teacher?.classTrajectory),
      benchmark: benchmark?.value ?? (jorge ? 100 : null),
      benchmarkLabel: benchmark?.label || (jorge ? 'My model’s steady state, published Table 5 p.62' : 'Benchmark'),
      source: jorge ? 'Mean of my 12 respondent runs; band is respondent envelope, steady state Table 5 p.62' : sourceDemo,
    },
    engagement: { value: null, source: 'Live-model engagement stock; load data or run a scenario' },
    metacognition: { value: null, source: 'Live-model metacognition stock; no 1995 equivalent sector' },
    feedback: {
      value: finite(feedbackSlider) ? feedbackSlider : null,
      prior: finite(feedbackSlider) ? Math.max(0, feedbackSlider - 5) : null,
      source: 'Scenario feedback-quality setting until observed feedback/uptake data is connected',
    },
    questioning: {
      value: finite(waitSlider) ? clamp100(45 + waitSlider * 12) : null,
      source: 'Scenario wait-time setting against the roughly 3-second threshold (Rowe/Tobin, wide uncertainty)',
    },
    seatwork: { value: null, source: 'Seatwork success and homework support inputs / imported course progress' },
    wellbeing: {
      value: finite(climateWellbeing) ? climateWellbeing
        : finite(workloadSlider) ? clamp100(100 - Math.max(0, workloadSlider - 35) * 1.4) : null,
      source: jorge ? 'My burnout sector excluded from published runs (pp.64, 71); enthusiasm held at steady state'
        : 'Voluntary aggregated climate demo / workload scenario; teacher wellbeing belongs to the teacher',
    },
    attendance: {
      value: attendance, prior: finite(attendance) ? attendance - 2 : null,
      source: jorge ? 'Not an input in Jorge’s 1995 published runs — connect attendance data for this gauge' : sourceDemo,
      noData: jorge && !state.metrics?.attendance,
    },
    counselor: { value: null, source: 'Agreed-goal progress from check-ins; structured goals only, no counselor notes' },
    equity: {
      value: finite(equityGap) ? equityGap : null,
      benchmark: 0, benchmarkLabel: 'No gap',
      source: state.admin?.equityGaps?.[0]?.source || 'Public aggregates with small-cell suppression',
    },
  };

  return GAUGE_AREAS.map((area) => {
    const m = metric(state, area.id, fallbacks[area.id]);
    const value = finite(m.value) ? m.value : null;
    // Inverse gauge: display the gap, needle scores closeness to zero
    // (30+ points = 0, 0 points = 100). Stated on the gauge itself.
    const score = value === null ? null
      : area.inverse ? clamp100(100 - (value / 30) * 100) : clamp100(value);
    const lowScore = finite(m.low) ? (area.inverse ? clamp100(100 - (m.high / 30) * 100) : clamp100(m.low)) : null;
    const highScore = finite(m.high) ? (area.inverse ? clamp100(100 - (m.low / 30) * 100) : clamp100(m.high)) : null;
    const goalScore = area.inverse ? clamp100(100 - (area.goal / 30) * 100) : area.goal;
    const benchmarkScore = finite(m.benchmark)
      ? (area.inverse ? clamp100(100 - (m.benchmark / 30) * 100) : clamp100(m.benchmark)) : null;
    const prior = finite(m.prior) ? m.prior : null;
    const trend = value === null || prior === null ? null
      : area.inverse ? prior - value : value - prior;
    return {
      ...area, ...m, value, score, lowScore, highScore, goalScore,
      benchmarkScore, prior, trend,
      source: m.source || sourceDemo,
    };
  });
}

/**
 * Metrics from imported CSV records (canonical schema kinds).
 * Only observed aggregates are computed; missing areas stay missing
 * rather than being filled in. Returns {}-partial metrics object.
 */
function metricsFromRecords(records = [], source = 'CSV import') {
  const out = {};
  const scores = records.filter((r) => r.kind === 'score' && finite(r.value) && finite(r.maxValue) && r.maxValue > 0);
  if (scores.length) {
    const pct = scores.map((r) => (r.value / r.maxValue) * 100);
    const sorted = [...scores].sort((a, b) => String(a.at).localeCompare(String(b.at)));
    const half = Math.max(1, Math.floor(sorted.length / 2));
    const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
    out.achievement = {
      value: Math.round(mean(pct) * 10) / 10,
      low: Math.round(Math.min(...pct) * 10) / 10,
      high: Math.round(Math.max(...pct) * 10) / 10,
      prior: Math.round(mean(sorted.slice(0, half).map((r) => (r.value / r.maxValue) * 100)) * 10) / 10,
      source: `${source}: mean of ${scores.length} imported scores (aggregate); band is observed score range`,
    };
    const withFeedback = scores.filter((r) => r.feedbackAt);
    if (withFeedback.length) {
      const revised = withFeedback.filter((r) => r.revisedAt).length;
      out.feedback = {
        value: Math.round((revised / withFeedback.length) * 1000) / 10,
        source: `${source}: feedback uptake — ${revised} of ${withFeedback.length} feedback records revised`,
      };
    }
  }
  const attendance = records.filter((r) => r.kind === 'attendance' && typeof r.present === 'boolean');
  if (attendance.length) {
    const sorted = [...attendance].sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const half = Math.max(1, Math.floor(sorted.length / 2));
    const rate = (xs) => (xs.filter((r) => r.present).length / xs.length) * 100;
    out.attendance = {
      value: Math.round(rate(attendance) * 10) / 10,
      prior: Math.round(rate(sorted.slice(0, half)) * 10) / 10,
      source: `${source}: ${attendance.length} imported attendance records (aggregate)`,
    };
    out.engagement = {
      value: Math.round(rate(attendance) * 10) / 10,
      source: `${source}: attendance component of engagement until richer engagement data is connected`,
    };
  }
  const goals = records.filter((r) => r.kind === 'goal');
  if (goals.length) {
    const agreed = goals.filter((r) => r.agreedAt && r.nextStep).length;
    out.counselor = {
      value: Math.round((agreed / goals.length) * 1000) / 10,
      source: `${source}: ${agreed} of ${goals.length} agreed goals with a next step (structured goals only, no notes)`,
    };
  }
  const observations = records.filter((r) => r.kind === 'observation' && finite(Number(r.value)));
  const obsMean = (match, scale = 1) => {
    const rows = observations.filter((r) => match.test(String(r.behavior || '')));
    return rows.length ? Math.round((rows.reduce((a, r) => a + Number(r.value), 0) / rows.length) * scale * 10) / 10 : null;
  };
  const wait = obsMean(/wait/i);
  const questioning = obsMean(/question/i);
  if (wait !== null || questioning !== null) {
    out.questioning = {
      value: clamp100(Math.round((((questioning ?? 60) + clamp100((wait ?? 1.5) / 3 * 100)) / 2) * 10) / 10),
      source: `${source}: observed questioning/wait-time tallies${wait !== null ? `, mean wait ${wait}s vs ~3s threshold` : ''}`,
    };
  }
  const seatwork = obsMean(/seatwork|homework|independent/i);
  if (seatwork !== null) {
    out.seatwork = { value: clamp100(seatwork), source: `${source}: observed seatwork/homework support tallies` };
  }
  return out;
}

/**
 * Metrics from a live-model band + inputs (scenario/slider runs).
 * Stocks come from the band finals; sector gauges from the inputs
 * that drive them, labeled as scenario settings.
 */
function metricsFromLiveBand(band, inputs = {}, source = 'Live model scenario (current-research parameters)') {
  const final = (run, key) => run?.final?.[key] ?? run?.days?.at(-1)?.[key];
  const out = {};
  const stock = (id, key, label) => {
    const value = final(band?.median, key);
    if (!finite(value)) return;
    out[id] = {
      value: Math.round(value * 10) / 10,
      low: finite(final(band.low, key)) ? Math.round(final(band.low, key) * 10) / 10 : undefined,
      high: finite(final(band.high, key)) ? Math.round(final(band.high, key) * 10) / 10 : undefined,
      source: `${source}: ${label} stock at day 180, band from parameter ranges`,
    };
  };
  stock('achievement', 'achievement', 'achievement');
  stock('engagement', 'engagement', 'engagement');
  stock('metacognition', 'metacognition', 'metacognition');
  stock('wellbeing', 'wellbeing', 'teacher wellbeing');
  const pct = (v) => finite(v) ? Math.round(v * 1000) / 10 : null;
  if (finite(inputs.feedbackQuality) || finite(inputs.feedbackUptake)) {
    out.feedback = {
      value: Math.round(((inputs.feedbackQuality ?? 0) * 0.55 + (inputs.feedbackUptake ?? 0) * 0.45) * 1000) / 10,
      source: `${source}: feedback quality ${pct(inputs.feedbackQuality)}% weighted with uptake ${pct(inputs.feedbackUptake)}% (scenario settings)`,
    };
  }
  if (finite(inputs.questioning) || finite(inputs.waitTimeSec)) {
    out.questioning = {
      value: Math.round((((inputs.questioning ?? 0.6) * 100) + clamp100(((inputs.waitTimeSec ?? 1.5) / 3) * 100)) / 2 * 10) / 10,
      source: `${source}: questioning ${pct(inputs.questioning)}% with wait time ${inputs.waitTimeSec ?? '—'}s vs ~3s threshold (scenario settings)`,
    };
  }
  if (finite(inputs.seatworkSuccess) || finite(inputs.homeworkSupport)) {
    out.seatwork = {
      value: Math.round(((inputs.seatworkSuccess ?? 0) * 0.65 + (inputs.homeworkSupport ?? 0) * 0.35) * 1000) / 10,
      source: `${source}: seatwork success ${pct(inputs.seatworkSuccess)}% weighted with homework support ${pct(inputs.homeworkSupport)}% (scenario settings)`,
    };
  }
  if (finite(inputs.attendanceRate)) {
    out.attendance = { value: pct(inputs.attendanceRate), source: `${source}: attendance input (scenario setting)` };
  }
  if (finite(inputs.aiGuidedUse) || finite(inputs.aiReliance)) {
    const guided = inputs.aiGuidedUse ?? 0; const reliance = inputs.aiReliance ?? 0;
    const unaided = inputs.unaidedPractice ?? 0.6;
    const quality = clamp100(Math.round((guided * 70 + unaided * 30 - reliance * 40) * 10) / 10);
    out.ai = {
      value: quality, low: clamp100(quality - 20), high: clamp100(quality + 15),
      source: `${source}: guided-use quality ${pct(guided)}% and unaided practice ${pct(unaided)}% vs reliance/offloading risk ${pct(reliance)}% shown separately in this line; age modifier ${inputs.learnerAgeYears ?? 12}y. Wide band: evidence young, debate open (scenario settings)`,
    };
  }
  if (finite(inputs.engagementSupport)) {
    out.counselor = {
      value: pct(inputs.engagementSupport),
      source: `${source}: counselor engagement-support flow strength (scenario setting; goals progress comes from check-ins)`,
    };
  }
  return out;
}

const polar = (cx, cy, r, score) => {
  const angle = Math.PI - (clamp100(score) / 100) * Math.PI;
  return [cx + r * Math.cos(angle), cy - r * Math.sin(angle)];
};
const arc = (cx, cy, r, from, to) => {
  const [x1, y1] = polar(cx, cy, r, from);
  const [x2, y2] = polar(cx, cy, r, to);
  const large = Math.abs(to - from) > 50 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};
const zoneOf = (score) => score === null ? 'No data yet'
  : score < 50 ? 'Building' : score < 75 ? 'Growing' : 'Strong';

/** One SVG success gauge. Pure string builder. */
function successGauge(g) {
  const cx = 110; const cy = 104; const r = 82;
  const has = g.score !== null && !g.noData;
  const trendText = g.trend === null || g.trend === undefined ? 'trend: —'
    : Math.abs(g.trend) < 0.5 ? 'trend: steady ●'
      : g.trend > 0 ? `trend: improving ▲ ${num(Math.abs(g.trend), 1)}`
        : `trend: slipping ▼ ${num(Math.abs(g.trend), 1)}`;
  const valueText = has ? `${num(g.value, Number.isInteger(g.value) ? 0 : 1)}${esc(g.unit || '')}` : 'No data';
  const bandArc = has && finite(g.lowScore) && finite(g.highScore) && g.highScore > g.lowScore
    ? `<path d="${arc(cx, cy, r, g.lowScore, g.highScore)}" fill="none" stroke="var(--band)" stroke-width="26" opacity="0.65"><title>Uncertainty band ${num(g.low, 1)}–${num(g.high, 1)}</title></path>` : '';
  const marker = (score, kind, label) => {
    if (!finite(score)) return '';
    const [x1, y1] = polar(cx, cy, r - 20, score);
    const [x2, y2] = polar(cx, cy, r + 14, score);
    const dash = kind === 'goal' ? '' : ' stroke-dasharray="4 3"';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" `
      + `stroke="var(--ink)" stroke-width="${kind === 'goal' ? 4 : 3}"${dash}><title>${esc(label)}</title></line>`;
  };
  const needle = has ? (() => {
    const [x, y] = polar(cx, cy, r - 26, g.score);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>`
      + `<circle cx="${cx}" cy="${cy}" r="8" fill="var(--ink)"/>`;
  })() : `<text class="gauge-no-data" x="${cx}" y="${cy - 18}" text-anchor="middle" font-size="15" fill="var(--muted)">no data yet</text>`;
  const aria = `${g.label}: ${has ? valueText : 'no data yet'}, ${zoneOf(has ? g.score : null)}. `
    + `Working goal ${g.goal}${g.unit || ''}. `
    + (finite(g.benchmark) ? `Benchmark ${g.benchmarkLabel || 'benchmark'} ${g.benchmark}. ` : '')
    + `${trendText}. Source: ${g.source}`;
  return `<article class="gauge-card" data-gauge="${esc(g.id)}">
    <h3>${esc(g.label)}</h3>
    <svg viewBox="0 0 220 132" role="img" aria-label="${esc(aria)}">
      <title>${esc(g.label)} — ${esc(valueText)}</title><desc>${esc(aria)}</desc>
      <defs>
        <pattern id="hatch-${esc(g.id)}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#f4c95d"/><line x1="0" y1="0" x2="0" y2="7" stroke="#8a5a00" stroke-width="2.5"/>
        </pattern>
        <pattern id="dots-${esc(g.id)}" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#d96c4f"/><circle cx="4" cy="4" r="1.8" fill="#6e2413"/>
        </pattern>
      </defs>
      <path d="${arc(cx, cy, r, 0, 50)}" fill="none" stroke="url(#dots-${esc(g.id)})" stroke-width="20"><title>Building zone, 0–50</title></path>
      <path d="${arc(cx, cy, r, 50, 75)}" fill="none" stroke="url(#hatch-${esc(g.id)})" stroke-width="20"><title>Growing zone, 50–75</title></path>
      <path d="${arc(cx, cy, r, 75, 100)}" fill="none" stroke="#2e7d4f" stroke-width="20"><title>Strong zone, 75–100</title></path>
      ${bandArc}
      ${marker(g.goalScore, 'goal', `Working goal ${g.goal}${g.unit || ''} (solid tick)`)}
      ${marker(g.benchmarkScore, 'benchmark', `${g.benchmarkLabel || 'Benchmark'} ${g.benchmark} (dashed tick)`)}
      ${needle}
    </svg>
    <ul class="gauge-legend">
      <li><span class="gauge-swatch gauge-swatch-building" aria-hidden="true"></span><span>Building</span> <span>0–50</span></li>
      <li><span class="gauge-swatch gauge-swatch-growing" aria-hidden="true"></span><span>Growing</span> <span>50–75</span></li>
      <li><span class="gauge-swatch gauge-swatch-strong" aria-hidden="true"></span><span>Strong</span> <span>75–100</span></li>
    </ul>
    <p class="gauge-value">${esc(valueText)} <span class="gauge-zone">${esc(zoneOf(has ? g.score : null))}</span></p>
    <p class="small">${esc(g.plain)}</p>
    <p class="small muted">Working goal ${esc(String(g.goal))}${esc(g.unit || '')} (solid tick)`
    + `${finite(g.benchmark) ? ` · ${esc(g.benchmarkLabel || 'Benchmark')} ${esc(String(g.benchmark))} (dashed tick)` : ''}`
    + `${has && finite(g.low) && finite(g.high) ? ` · band ${num(g.low, 1)}–${num(g.high, 1)}` : ''} · ${esc(trendText)}</p>
    <details class="gauge-source"><summary>Where this comes from</summary>
      <p class="small muted">${esc(g.source)}. Working goals are stakeholder-set markers, pending Jorge’s direction — not research claims.</p>
    </details>
    ${researchGuide(g.id === 'feedback' ? 'feedback' : g.id === 'questioning' ? 'questioning' : g.id === 'seatwork' ? 'seatwork' : g.id)}
  </article>`;
}

/** Whole success-gauge dashboard section. */
function renderSuccessGauges(state) {
  const gauges = deriveGauges(state);
  return `<section aria-labelledby="success-gauges-heading">
  <h2 id="success-gauges-heading">Success gauges</h2>
  <p>Each metric area as a gauge: needle is where things stand, pale arc is the
  uncertainty band, solid tick is the working goal, dashed tick is the benchmark
  or my model’s steady state where one exists. Zones are labeled Building / Growing /
  Strong with pattern as well as color. Class and aggregate level — never a
  label or forecast about an individual child; a student’s own progress is
  against their own goal in the student view.</p>
  <div class="gauge-grid" id="success-gauges">${gauges.map(successGauge).join('')}</div>
  </section>`;
}

return {GAUGE_AREAS,deriveGauges,metricsFromRecords,metricsFromLiveBand,successGauge,renderSuccessGauges};
})();

const __m_src_ui_school_js = (() => {
// All-school administrator dashboard + classroom registry UI.
// Author: Dr. Jorge O. Nelson
// Partner Development Manager: Jan Anders Nelson
// Aggregates every classroom; support/resources framing, no leaderboard,
// no named students, small cells suppressed.
const { esc, num } = __m_src_ui_util_js;
const { aggregateSchool, classroomLabel, CLASSROOM_METRIC_IDS } = __m_src_classrooms_js;
const { GAUGE_AREAS, renderSuccessGauges } = __m_src_ui_gauges_js;
const { researchGuide } = __m_src_ui_research_js;

const areaLabel = (id) => GAUGE_AREAS.find((a) => a.id === id)?.label || id;
const field = (name, label, value = '', attrs = '') => `
  <label for="classroom-${esc(name)}">${esc(label)}</label>
  <input id="classroom-${esc(name)}" data-classroom-field="${esc(name)}"
    value="${esc(value)}" ${attrs}>`;

function renderClassroomRegistry(state) {
  const school = state.school || {};
  const classrooms = school.classrooms || [];
  const editing = classrooms.find((c) => c.id === school.editingId) || {};
  const rows = classrooms.map((c) => `<tr>
    <td>${esc(classroomLabel(c))}${c.archived ? ' (archived)' : ''}</td>
    <td>${esc(c.teacherName || '—')}</td>
    <td>${esc([c.schoolYear, c.term].filter(Boolean).join(' · ') || '—')}</td>
    <td>${c.enrollment == null ? '—' : num(c.enrollment)}</td>
    <td>${esc((c.tags || []).join(', ') || '—')}</td>
    <td>
      <button type="button" class="secondary" data-action="classroom-edit" data-room-key="${esc(c.id)}">Edit ${esc(classroomLabel(c))}</button>
      <button type="button" class="secondary" data-action="classroom-archive" data-room-key="${esc(c.id)}">${c.archived ? 'Restore' : 'Archive'} ${esc(classroomLabel(c))}</button>
    </td></tr>`).join('');
  return `<h2>Classroom registry</h2>
  <p>Add every classroom with subject, room, grade or level, period, term, and
  aggregate enrollment count. No student names are required or asked for.
  Teacher display name is optional. Everything stays on this device.</p>
  ${researchGuide('schoolAggregate')}
  <form data-classroom-form>
    ${field('subject', 'Subject (required)', editing.subject || '', 'type="text" required autocomplete="off"')}
    ${field('room', 'Room', editing.room || '', 'type="text" autocomplete="off"')}
    ${field('gradeLevel', 'Grade', editing.gradeLevel || '', 'type="text" inputmode="numeric" autocomplete="off"')}
    ${field('level', 'Level', editing.level || '', 'type="text" autocomplete="off"')}
    ${field('teacherName', 'Teacher display name (optional)', editing.teacherName || '', 'type="text" autocomplete="off"')}
    ${field('period', 'Period or block', editing.period || '', 'type="text" autocomplete="off"')}
    ${field('schoolYear', 'School year', editing.schoolYear || '', 'type="text" autocomplete="off"')}
    ${field('term', 'Term', editing.term || '', 'type="text" autocomplete="off"')}
    ${field('enrollment', 'Enrollment count (aggregate only)', editing.enrollment ?? '', 'type="number" min="0" max="500" step="1" inputmode="numeric"')}
    ${field('tags', 'Tags (comma separated)', (editing.tags || []).join(', '), 'type="text" autocomplete="off"')}
    <h3>Classroom success data (optional, 0–100 unless noted)</h3>
    <p class="small muted">Leave blank where data does not exist yet. Missing stays
    missing on the all-school dashboard; it is never invented.</p>
    ${CLASSROOM_METRIC_IDS.map((id) => field(`metric-${id}`, areaLabel(id),
      editing.metrics?.[id]?.value ?? '', 'type="number" step="0.1" inputmode="decimal"')).join('')}
    <p>
      <button type="submit" data-action="classroom-save">${editing.id ? 'Save classroom changes' : 'Add classroom'}</button>
      ${editing.id ? '<button type="button" class="secondary" data-action="classroom-cancel-edit">Cancel editing</button>' : ''}
      <button type="button" class="secondary" data-action="classroom-load-demo">Load demo school</button>
      <button type="button" class="secondary" data-action="classroom-export-csv">Export classrooms CSV</button>
    </p>
  </form>
  <h3>Import classrooms CSV</h3>
  <label for="classroom-csv-file">Classrooms CSV file</label>
  <input type="file" id="classroom-csv-file" accept=".csv,text/csv">
  <label for="classroom-csv-text">Or paste classrooms CSV</label>
  <textarea id="classroom-csv-text" data-classroom-csv rows="5"></textarea>
  <p><button type="button" data-action="classroom-import-csv">Import classrooms</button></p>
  ${school.message ? `<p class="notice" role="status">${esc(school.message)}</p>` : ''}
  ${classrooms.length ? `<table><caption>Registered classrooms (${classrooms.length})</caption>
    <thead><tr><th scope="col">Classroom</th><th scope="col">Teacher</th>
    <th scope="col">Year · term</th><th scope="col">Enrollment</th>
    <th scope="col">Tags</th><th scope="col">Actions</th></tr></thead>
    <tbody>${rows}</tbody></table>`
    : '<p class="notice" role="status">No classrooms registered yet. Add one above, import CSV, or load the labeled demo school.</p>'}`;
}

function groupTable(caption, groups) {
  if (!groups.length) return `<p class="small muted">No ${esc(caption.toLowerCase())} data yet.</p>`;
  const rows = groups.map((g) => `<tr><td>${esc(g.label)}</td>
    <td>${num(g.classrooms)}</td><td>${num(g.enrollment)}</td>
    <td>${num(g.metrics.achievement?.value, 1)}</td>
    <td>${num(g.metrics.engagement?.value, 1)}</td>
    <td>${num(g.metrics.attendance?.value, 1)}</td>
    <td>${num(g.metrics.feedback?.value, 1)}</td></tr>`).join('');
  return `<table><caption>${esc(caption)} — drill-down aggregates, support framing</caption>
    <thead><tr><th scope="col">Group</th><th scope="col">Classrooms</th>
    <th scope="col">Students (aggregate)</th><th scope="col">Achievement</th>
    <th scope="col">Engagement</th><th scope="col">Attendance</th>
    <th scope="col">Feedback</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function renderAllSchoolDashboard(state) {
  const classrooms = state.school?.classrooms || [];
  const agg = aggregateSchool(classrooms, { goals: state.school?.goals || {} });
  const gaugeState = { ...state, metrics: agg.metrics };
  const detailRows = CLASSROOM_METRIC_IDS.map((id) => {
    const d = agg.detail[id]; const m = agg.metrics[id];
    const spread = d.spread
      ? `median ${num(d.spread.median, 1)}, middle half ${num(d.spread.q1, 1)}–${num(d.spread.q3, 1)}, range ${num(d.spread.min, 1)}–${num(d.spread.max, 1)}, SD ${num(d.spread.sd, 1)}`
      : 'no spread yet';
    const dist = d.distribution.classrooms;
    const trend = d.trend.length
      ? d.trend.map((p) => `${esc(p.label)} ${num(p.value, 1)}`).join(' → ')
      : (m.prior === undefined ? 'no prior term yet' : `prior ${num(m.prior, 1)} → now ${num(m.value, 1)}`);
    return `<tr><td>${esc(areaLabel(id))}</td><td>${num(m.value, 1)}</td>
      <td>${d.reportingClassrooms} of ${d.eligibleClassrooms} (${num(d.coverageClassrooms)}%)</td>
      <td>${esc(spread)}</td>
      <td>Building ${dist.building} · Growing ${dist.growing} · Strong ${dist.strong}</td>
      <td>${trend}</td>
      <td>${d.missingClassrooms.length ? esc(d.missingClassrooms.join('; ')) : 'none'}</td></tr>`;
  }).join('');
  const classroomRows = agg.classrooms.map((c) => {
    if (c.suppressed) {
      return `<tr><td>${esc(c.label)}</td><td class="suppressed" colspan="5">Suppressed — enrollment under ${agg.threshold} or not recorded; values not displayed or aggregated.</td></tr>`;
    }
    return `<tr><td>${esc(c.label)}</td><td>${num(c.enrollment)}</td>
      <td>${num(c.metrics?.achievement?.value, 1)}</td>
      <td>${num(c.metrics?.engagement?.value, 1)}</td>
      <td>${num(c.metrics?.attendance?.value, 1)}</td>
      <td>${c.missingMetrics.length ? esc(c.missingMetrics.map(areaLabel).join(', ')) : 'none'}</td></tr>`;
  }).join('');
  return `<h2>All-school dashboard</h2>
  <p>Every classroom aggregated into the same success gauges, weighted by
  enrollment. Distribution, spread, coverage, and missing data are shown with
  the mean — a school average alone can hide the classrooms that need support.
  This is for resources and support, never a ranking or shaming leaderboard.</p>
  ${researchGuide('equity')}
  <div class="cards">
    <div class="card"><h3>Classrooms</h3><p class="big-number">${num(agg.classroomCount)}</p>
      <p>${num(agg.eligibleClassrooms)} eligible · ${num(agg.suppressedClassrooms)} suppressed · ${num(agg.archivedClassrooms)} archived</p></div>
    <div class="card"><h3>Students (aggregate)</h3><p class="big-number">${num(agg.totalEnrollment)}</p>
      <p>Enrollment-weighted. No named students in this view.</p></div>
    <div class="card"><h3>Small-cell rule</h3><p class="big-number">&lt; ${agg.threshold}</p>
      <p>Classrooms under ${agg.threshold} students are suppressed, always.</p></div>
  </div>
  ${renderSuccessGauges(gaugeState)}
  <h3>Coverage, spread, distribution, and trend by metric area</h3>
  <table><caption>All-school aggregate detail — missing data named by classroom</caption>
    <thead><tr><th scope="col">Metric area</th><th scope="col">School value</th>
    <th scope="col">Classrooms reporting</th><th scope="col">Spread across classrooms</th>
    <th scope="col">Distribution</th><th scope="col">Trend over term</th>
    <th scope="col">Missing data</th></tr></thead>
    <tbody>${detailRows}</tbody></table>
  <h3>Drill down: school to subject and grade</h3>
  ${groupTable('By subject', agg.bySubject)}
  ${groupTable('By grade or level', agg.byGrade)}
  <h3>Equity gaps across classrooms</h3>
  ${agg.equityGaps.length ? `<table><caption>Achievement gaps between large subject and grade aggregates</caption>
    <thead><tr><th scope="col">Scope</th><th scope="col">Gap (points)</th>
    <th scope="col">Lower aggregate</th><th scope="col">Higher aggregate</th><th scope="col">Framing</th></tr></thead>
    <tbody>${agg.equityGaps.map((g) => `<tr><td>${esc(g.scope)}</td><td>${num(g.gap, 1)}</td>
      <td>${esc(g.lowerGroup)}</td><td>${esc(g.higherGroup)}</td><td>${esc(g.note)}</td></tr>`).join('')}</tbody></table>`
    : '<p class="small muted">Not enough large subject or grade aggregates yet to show a gap honestly.</p>'}
  <h3>Classrooms compared with school goal and benchmark</h3>
  <p class="small muted">Classroom rows are in registry order, not ranked. Compare each
  classroom with the working goal and benchmark on its gauge, with uncertainty —
  then ask what support it needs.</p>
  ${agg.classrooms.length ? `<table><caption>Classroom aggregates and missing metric areas</caption>
    <thead><tr><th scope="col">Classroom</th><th scope="col">Enrollment</th>
    <th scope="col">Achievement</th><th scope="col">Engagement</th>
    <th scope="col">Attendance</th><th scope="col">Missing metric areas</th></tr></thead>
    <tbody>${classroomRows}</tbody></table>`
    : '<p class="notice" role="status">Add classrooms in the registry below to build the all-school dashboard.</p>'}
  <h3>Who sees what</h3>
  <ul class="tight">
    <li>Administrator: all-school and classroom aggregates only; no named students, no counselor check-in content.</li>
    <li>Teacher: own classroom only.</li>
    <li>Counselor: consented caseload classrooms only, behind existing consent gates.</li>
    <li>Student: own classroom aggregate against their own goal; no other classrooms.</li>
  </ul>`;
}

/** Deterministic labeled demo school (synthetic, or Jorge-derived values). */
function demoSchoolClassrooms(jorge = false) {
  const source = jorge
    ? 'Jorge demo school generated from Jorge O. Nelson’s 1995 model — not real students'
    : 'Synthetic demo school — invented, labeled, not real students';
  const rows = [
    ['Mathematics', '101', '6', 'Period 1', 24, 68, 70, 93, 61],
    ['Mathematics', '102', '7', 'Period 2', 26, 74, 73, 94, 66],
    ['English language arts', '201', '6', 'Period 1', 23, 71, 76, 92, 70],
    ['English language arts', '202', '8', 'Period 3', 25, 79, 78, 95, 74],
    ['Science', '301', '7', 'Period 2', 22, 66, 72, 91, 58],
    ['Science', '302', '8', 'Period 4', 21, 82, 81, 96, 77],
    ['Social studies', '401', '7', 'Period 3', 27, 63, 65, 90, 55],
    ['Art', '501', '6', 'Period 4', 18, 84, 86, 96, 80],
    ['Small seminar', '601', '8', 'Period 5', 4, 52, 55, 88, 49],
  ];
  return rows.map(([subject, room, gradeLevel, period, enrollment,
    achievement, engagement, attendance, feedback], i) => ({
    id: `demo-${i + 1}`, subject, room, gradeLevel, level: '', teacherName: '',
    period, schoolYear: 'Demo year', term: 'Demo term', enrollment,
    tags: ['demo'], archived: false, source,
    metrics: {
      achievement: { value: achievement, low: achievement - 7, high: achievement + 6,
        prior: achievement - 4, goal: 85, benchmark: jorge ? 100 : 63,
        benchmarkLabel: jorge ? 'My model’s steady state, published Table 5 p.62' : 'State benchmark (synthetic demo)',
        source, trend: [{ label: 'Term start', value: achievement - 6 },
          { label: 'Mid-term', value: achievement - 3 }, { label: 'Now', value: achievement }] },
      engagement: { value: engagement, prior: engagement - 3, source },
      metacognition: { value: Math.max(35, achievement - 14), source },
      feedback: { value: feedback, prior: feedback - 5, source },
      questioning: { value: Math.max(35, feedback + 2), source },
      seatwork: { value: Math.max(35, achievement - 5), source },
      wellbeing: { value: 58 + (i % 4) * 5, source },
      attendance: jorge ? { value: null, source: 'Attendance is not in Jorge’s 1995 published runs' }
        : { value: attendance, prior: attendance - 2, source },
      counselor: { value: 55 + (i % 3) * 10, source },
      ai: { value: 40 + (i % 4) * 7, low: 25 + (i % 4) * 7, high: 58 + (i % 4) * 7, source },
      equity: { value: Math.max(4, 18 - i), source },
    },
  }));
}

return {renderClassroomRegistry,renderAllSchoolDashboard,demoSchoolClassrooms};
})();

const __m_src_ui_studentTeacher_js = (() => {
// Student teacher version (Jan Dec 31 2026): baseline gauges and wizard
// assumptions locked at the start of the semester, tracking against those
// assumptions week by week, and a mentor conference view. Amendments are
// new dated rows, never silent edits. Curriculum tie: the student-teacher
// arc worked example ("Maja", demo) in the Guidepost curriculum.
// Author: Dr. Jorge O. Nelson. Partner Development Manager: Jan Anders Nelson.
const { viewShell, provenanceLine, esc, num } = __m_src_ui_util_js;
const { renderSuccessGauges } = __m_src_ui_gauges_js;

/** Demo semester (mirrors the curriculum worked example; invented, labeled). */
function defaultStudentTeacher() {
  return {
    name: 'Maja, student teacher (demo)',
    placement: 'Grade 7 science placement classroom (demo, aggregate only)',
    mentor: 'Mentor teacher (demo)',
    locked: true,
    lockedAt: 'Week 3 (demo)',
    baselineWeek: 2,
    assumptions: [
      { label: 'Feedback uptake', baseline: 38, predicted: 55, actual: 52, check: 'Week 8', verdict: 'Held' },
      { label: 'Questioning & wait time', baseline: 41, predicted: 55, actual: 55, check: 'Week 8', verdict: 'Held' },
      { label: 'Engagement', baseline: 62, predicted: 68, actual: 60, check: 'Week 8', verdict: 'Failed, then recovered' },
      { label: 'Student achievement', baseline: 58, predicted: 64, actual: 61, check: 'Week 8', verdict: 'Partly' },
      { label: 'Teacher wellbeing', baseline: 66, predicted: 70, actual: 52, check: 'Week 8', verdict: 'Failed at midcourse' },
    ],
    tracking: [
      { week: 2, predicted: 58, actual: 58 },
      { week: 4, predicted: 60, actual: 59 },
      { week: 6, predicted: 62, actual: 60 },
      { week: 8, predicted: 64, actual: 61 },
      { week: 10, predicted: 66, actual: 63 },
      { week: 12, predicted: 68, actual: 65 },
      { week: 14, predicted: 70, actual: 66 },
    ],
    conference: [
      { label: 'Compare each locked assumption with what actually happened', done: true },
      { label: 'Name one lever to change before the next check', done: true },
      { label: 'Agree what to watch, and the next conference date', done: false },
      { label: 'Record amendments as new dated rows; never edit the locked baseline', done: false },
    ],
    message: '',
  };
}

const delta = (a, b) => (Number.isFinite(a) && Number.isFinite(b)
  ? `${a - b >= 0 ? '+' : ''}${num(a - b)}` : '—');

function renderStudentTeacher(state) {
  const st = { ...defaultStudentTeacher(), ...(state.studentTeacher || {}) };
  const assumptionRows = st.assumptions.map((a) => `<tr>
    <td>${esc(a.label)}</td><td>${num(a.baseline)}</td><td>${num(a.predicted)}</td>
    <td>${num(a.actual)}</td><td>${delta(a.actual, a.predicted)}</td>
    <td>${esc(a.check)}</td><td>${esc(a.verdict)}</td></tr>`).join('');
  const trackingRows = st.tracking.map((w) => `<tr>
    <td>Week ${num(w.week)}</td><td>${num(w.predicted)}</td><td>${num(w.actual)}</td>
    <td>${delta(w.actual, w.predicted)}</td></tr>`).join('');
  const conference = st.conference.map((c, i) => `
    <label class="check"><input type="checkbox" id="st-check-${i}" data-st-check="${i}" ${c.done ? 'checked' : ''}>
    <span>${esc(c.label)}</span></label>`).join('');
  const body = `
  <p class="party-names">${esc(st.name)} · ${esc(st.placement)}</p>
  <div class="boundary"><strong>Aggregate classroom data only, with mentor permission.</strong>
  This view tracks the class and the student teacher's own assumptions — never a
  score or label for an individual child. Wellbeing is the student teacher's own
  private data.</div>
  ${st.message ? `<p class="notice" role="status">${esc(st.message)}</p>` : ''}

  <h2>Baseline gauges</h2>
  <p>Start here in weeks 1–3: run the <a href="#wizard">Interview wizard</a> as a
  teacher, read the gauges with your mentor, then lock the baseline. The gauges
  below are the current class gauges; the locked baseline is the table after them.</p>
  ${renderSuccessGauges(state)}

  <h2>Locked assumptions: prediction against actual</h2>
  <p>Status: <strong>${st.locked ? `Locked ${esc(st.lockedAt)}` : 'Not locked yet'}</strong>.
  A locked baseline is never silently edited. If an assumption changes, add a new
  dated amendment row and keep the original prediction visible.</p>
  <p>${st.locked
    ? '<button type="button" class="secondary" data-action="st-unlock">Unlock to add an amendment</button>'
    : '<button type="button" data-action="st-lock">Lock baseline and assumptions</button>'}</p>
  <table>
    <caption>Assumption log: baseline week ${num(st.baselineWeek)}, prediction, actual, verdict</caption>
    <thead><tr><th scope="col">Gauge</th><th scope="col">Baseline</th><th scope="col">Predicted</th>
    <th scope="col">Actual</th><th scope="col">Actual minus predicted</th>
    <th scope="col">Check</th><th scope="col">Verdict</th></tr></thead>
    <tbody>${assumptionRows}</tbody>
  </table>

  <h2>Semester tracking</h2>
  <p>Weekly tracking against the locked prediction (student achievement gauge,
  0–100). The gap between prediction and actual is the lesson: predict, run,
  compare, reflect.</p>
  <table>
    <caption>Predicted against actual, by week</caption>
    <thead><tr><th scope="col">Week</th><th scope="col">Predicted</th>
    <th scope="col">Actual</th><th scope="col">Actual minus predicted</th></tr></thead>
    <tbody>${trackingRows}</tbody>
  </table>
  ${provenanceLine(state.provenance, state.now)}

  <h2>Mentor conference</h2>
  <p>For the midcourse conference with ${esc(st.mentor)}. Bring the locked
  assumption log, not just the newest gauges. A counselor can join in a
  <a href="#session">Guide-by-the-side session</a>; the end-of-term audit belongs
  in <a href="#facilitator">Facilitator</a> mode.</p>
  ${conference}

  <h2>Curriculum</h2>
  <p>This view follows the Guidepost curriculum for teacher candidates, prepared
  by Dr. Jorge O. Nelson, Author. Worked example:
  <a href="curriculum/08-student-teacher-arc-worked-example.pdf">The Student-Teacher
  Arc — “Maja” worked example (PDF, on the Guidepost site)</a>, and the full
  <a href="curriculum.html">Curriculum</a> page on the Guidepost site.</p>`;
  return viewShell(state, 'Student teacher',
    'Baseline first, assumptions locked, then track the semester against them — with your mentor beside you.',
    body);
}

return {defaultStudentTeacher,renderStudentTeacher};
})();

const __m_src_ui_diep_js = (() => {
// DIEP output (Jan Dec 31 2026): Digital Individualized Education Plan,
// from Jorge O. Nelson's SOAR (c. 1999) — the student's own plan, updated
// as results come in, shared only with consent. Role views for counselor,
// student, and teacher. Counselor notes never enter this app and never
// appear in a DIEP. A DIEP is not a special-education IEP and does not
// replace one. Download as HTML or JSON, or print.
// Author: Dr. Jorge O. Nelson. Partner Development Manager: Jan Anders Nelson.
const { viewShell, esc, num } = __m_src_ui_util_js;
const { deriveGauges } = __m_src_ui_gauges_js;

const DIEP_ROLES = {
  student: { label: 'Student', gauges: ['achievement', 'engagement', 'metacognition', 'feedback', 'attendance'] },
  teacher: { label: 'Teacher', gauges: null }, // all class gauges
  counselor: { label: 'Counselor', gauges: ['achievement', 'engagement', 'attendance', 'counselor'] },
};

const CONSENT = 'Shared only with the people named here, only with consent. '
  + 'The default is: nothing is shared.';
const PRIVACY = 'Counselor notes never enter this app and are never in this plan. '
  + 'Administrators never see named students or check-in content. '
  + 'This DIEP is not a special-education IEP and does not replace one.';

/** Build the DIEP document object for one role. Pure; demo stays labeled. */
function buildDiep(state, role = 'student') {
  const r = DIEP_ROLES[role] ? role : 'student';
  const s = state.session || {};
  const a = s.agreeNow || {};
  const agreedGoal = a.goal || s.lastGoal?.text || state.student?.goal?.text || '';
  const gauges = deriveGauges(state)
    .filter((g) => !DIEP_ROLES[r].gauges || DIEP_ROLES[r].gauges.includes(g.id))
    .map((g) => ({
      id: g.id, label: g.label, value: g.value ?? null,
      band: Number.isFinite(g.low) && Number.isFinite(g.high) ? [g.low, g.high] : null,
      goal: g.goal ?? null, source: g.source || '',
    }));
  const actions = r === 'teacher'
    ? (state.teacher?.levers || []).slice(0, 4).map((l) => l.label)
    : [a.nextStep || state.student?.goal?.nextStep || ''].filter(Boolean);
  return {
    kind: 'DIEP',
    title: 'DIEP — Digital Individualized Education Plan',
    author: 'Dr. Jorge O. Nelson',
    partnerDevelopmentManager: 'Jan Anders Nelson',
    role: r,
    roleLabel: DIEP_ROLES[r].label,
    generatedAt: state.now || new Date().toISOString(),
    demo: Boolean(state.demo),
    demoNote: state.demo
      ? 'SYNTHETIC DEMO DATA — invented for demonstration, not a real student.'
      : '',
    student: s.partnerName || state.student?.name || 'Student',
    counselor: s.counselorName || state.counselor?.name || 'Counselor',
    teacher: state.teacher?.name || 'Teacher',
    goal: agreedGoal,
    nextStep: a.nextStep || state.student?.goal?.nextStep || '',
    reviewDate: a.revisitDate || s.lastGoal?.revisitDate || state.student?.goal?.revisitDate || '',
    approvedByPartner: Boolean(a.approvedByPartner),
    consentToShare: Boolean(a.consentToShare),
    shareWith: a.consentToShare
      ? String(a.shareWith || '').split(',').map((x) => x.trim()).filter(Boolean) : [],
    gauges,
    actions,
    consent: CONSENT,
    privacy: PRIVACY,
    provenance: state.provenance || null,
  };
}

function diepSections(d) {
  const gaugeRows = d.gauges.map((g) => `<tr><td>${esc(g.label)}</td>
    <td>${num(g.value)}</td><td>${g.band ? `${num(g.band[0])}–${num(g.band[1])}` : '—'}</td>
    <td>${num(g.goal)}</td></tr>`).join('');
  return `
  ${d.demo ? `<p class="demo-banner" role="note">${esc(d.demoNote)}</p>` : ''}
  <p><strong>Student:</strong> ${esc(d.student)} ·
  <strong>Counselor:</strong> ${esc(d.counselor)} ·
  <strong>Teacher:</strong> ${esc(d.teacher)}</p>
  <h2>Goal</h2>
  <p>${esc(d.goal || 'No goal agreed yet. Agree one together in a guide-by-the-side session.')}</p>
  <p><strong>Next step:</strong> ${esc(d.nextStep || '—')}</p>
  <p><strong>Review date:</strong> ${esc(d.reviewDate || '—')}</p>
  <p>${d.approvedByPartner
    ? 'The student or teacher has seen this plan and approved it.'
    : 'Not yet approved on screen by the student or teacher.'}</p>
  <h2>Success gauges</h2>
  <table>
    <caption>Gauges for the ${esc(d.roleLabel)} view: value, uncertainty band, working goal</caption>
    <thead><tr><th scope="col">Gauge</th><th scope="col">Value</th>
    <th scope="col">Band</th><th scope="col">Goal</th></tr></thead>
    <tbody>${gaugeRows}</tbody>
  </table>
  <h2>Actions</h2>
  ${d.actions.length
    ? `<ul class="tight">${d.actions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
    : '<p>No actions recorded yet.</p>'}
  <h2>Consent and privacy</h2>
  <p>${esc(d.consent)} ${d.consentToShare && d.shareWith.length
    ? `Consent given to share with: ${esc(d.shareWith.join(', '))}.`
    : 'No sharing consent recorded.'}</p>
  <p>${esc(d.privacy)}</p>
  <p class="small muted">Generated ${esc(String(d.generatedAt).slice(0, 10))} ·
  Author: Dr. Jorge O. Nelson · Partner Development Manager: Jan Anders Nelson ·
  Establish the goal. Track the growth. Guide by the side.</p>`;
}

/** Standalone printable DIEP document (download / print). */
function diepHtml(state, role = 'student') {
  const d = buildDiep(state, role);
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.title)} — ${esc(d.roleLabel)} view</title>
<style>body{font-family:system-ui,sans-serif;color:#14213d;line-height:1.55;
max-width:48rem;margin:2rem auto;padding:0 1rem}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #b9c4d6;
padding:.5rem .7rem;text-align:left}.demo-banner{background:#fff3c4;
border:2px solid #d9a400;padding:.7rem 1rem;font-weight:700}
@media print{body{margin:0}}</style></head>
<body>
<p>Author: <strong>Dr. Jorge O. Nelson</strong><br>
Partner Development Manager: Jan Anders Nelson</p>
<h1>${esc(d.title)}</h1>
<p>${esc(d.roleLabel)} view</p>
${diepSections(d)}
</body>
</html>
`;
}

function renderDiep(state) {
  const role = DIEP_ROLES[state.diep?.role] ? state.diep.role : 'student';
  const d = buildDiep(state, role);
  const roleButtons = Object.entries(DIEP_ROLES).map(([id, r]) =>
    `<button type="button" data-action="diep-role" data-role="${id}"
      aria-pressed="${id === role}">${esc(r.label)}</button>`).join('');
  const body = `
  <p>The DIEP — Digital Individualized Education Plan — comes from Jorge's
  SOAR work (c. 1999): the student's own plan, updated as results come in,
  owned by the student and shared only with consent. It is not a
  special-education IEP and does not replace one.</p>
  <div class="boundary"><strong>Counselor notes are never in a DIEP.</strong>
  They never enter this app. A DIEP holds the agreed goal, the gauges, the
  actions, and the review date — what the student, teacher, and counselor
  agreed together, on one shared screen.</div>
  <h2>Choose a view</h2>
  <p>${roleButtons}</p>
  <p class="small muted">Each role sees the sections that belong to that role:
  the student sees their goal and gauges, the teacher sees the class gauges
  and actions, the counselor sees the agreed goal, review date, and consent.</p>
  <h2>Preview: ${esc(d.roleLabel)} view</h2>
  <article class="card" aria-label="DIEP preview">${diepSections(d)}</article>
  <h2>Take it with you</h2>
  <p>
    <button type="button" data-action="diep-download-html">Download DIEP (HTML)</button>
    <button type="button" class="secondary" data-action="diep-download-json">Download DIEP (JSON)</button>
    <button type="button" class="secondary" data-action="diep-print">Print DIEP</button>
  </p>
  <p class="small muted">Downloads are made on this device. Nothing is sent
  anywhere. Agree or change the goal in a
  <a href="#session">Guide-by-the-side session</a> first; the DIEP reflects it.</p>
  ${state.diep?.message ? `<p class="notice" role="status">${esc(state.diep.message)}</p>` : ''}`;
  return viewShell(state, 'DIEP output',
    'The student’s own plan — goal, gauges, actions, review date — for counselor, student, and teacher.',
    body);
}

return {DIEP_ROLES,buildDiep,diepHtml,renderDiep};
})();

const __m_src_ui_demo_js = (() => {
// Synthetic demo dataset — invented, labeled everywhere it appears.
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
// No real student, teacher, or counselor records. Deterministic (no RNG).
const { demoSchoolClassrooms } = __m_src_ui_school_js;
const { defaultStudentTeacher } = __m_src_ui_studentTeacher_js;

function series(start, end, wobble = 0) {
  const out = [];
  for (let day = 0; day <= 180; day += 15) {
    const t = day / 180;
    const v = start + (end - start) * (1 - Math.exp(-2.2 * t)) / (1 - Math.exp(-2.2));
    out.push({ day, value: Math.round((v + Math.sin(day / 28) * wobble) * 10) / 10 });
  }
  return out;
}
const band = (median, spread) => ({
  median,
  low: median.map((d) => ({ day: d.day, value: Math.max(0, d.value - spread * (d.day / 180)) })),
  high: median.map((d) => ({ day: d.day, value: Math.min(100, d.value + spread * (d.day / 180)) })),
});

/** Default app state. Demo on, synthetic, with provenance + staleness inputs. */
function defaultState(now = new Date().toISOString()) {
  const retrievedAt = now;
  const studentTraj = series(52, 71, 1.6);
  const classTraj = series(55, 74, 1.1);
  const scenarioMedian = series(58, 80, 0);
  return {
    now, demo: true,
    engineStatus: 'Engine not loaded yet.',
    engineReady: false,
    provenance: { source: 'Synthetic demo dataset (invented)', retrievedAt, vintage: 'demo' },
    dashboard: {
      observedDays: 96, sourcesConnected: 0,
      note: 'Demo figures only until you connect your own data.',
    },
    // Success-gauge metrics (synthetic demo values, labeled as such).
    metrics: {
      achievement: { value: 74, low: 66, high: 81, prior: 61, benchmark: 63, benchmarkLabel: 'State benchmark (synthetic demo)', source: 'Synthetic demo class trajectory and band' },
      engagement: { value: 72, low: 64, high: 79, prior: 66, source: 'Synthetic demo engagement stock' },
      metacognition: { value: 58, low: 48, high: 67, prior: 52, source: 'Synthetic demo metacognition stock (EEF +8 months strand)' },
      feedback: { value: 63, low: 54, high: 71, prior: 57, source: 'Synthetic demo: feedback quality 65% weighted with uptake 60%' },
      questioning: { value: 65, low: 52, high: 76, prior: 58, source: 'Synthetic demo: questioning with wait time near 2s vs ~3s threshold' },
      seatwork: { value: 68, low: 60, high: 75, prior: 63, source: 'Synthetic demo seatwork success and homework support' },
      wellbeing: { value: 62, low: 54, high: 70, prior: 65, source: 'Synthetic demo voluntary aggregated staff wellbeing; teacher’s own data' },
      attendance: { value: 92, low: 90, high: 94, prior: 90, source: 'Synthetic demo attendance, aggregate' },
      counselor: { value: 67, low: 50, high: 83, prior: 50, source: 'Synthetic demo: 2 of 3 agreed goals progressing (structured goals only)' },
      ai: { value: 48, low: 28, high: 63, prior: 44, source: 'Synthetic demo: guided quality vs reliance risk; evidence young, wide band, debate open' },
      equity: { value: 12, low: 9, high: 15, prior: 14, benchmark: 0, benchmarkLabel: 'No gap', source: 'Synthetic demo gap between two large public groups; real gaps from NAEP/OSPI/CRDC aggregates' },
    },
    student: {
      name: 'Demo Student A (synthetic)',
      trajectory: studentTraj.slice(0, 7),
      band: band(series(58, 74), 9),
      attendanceRate: 0.92,
      nextFeedback: {
        assignment: 'Demo essay draft (synthetic)',
        text: 'Your second paragraph makes the claim clearly. Next step: add the evidence sentence your teacher marked, then resubmit.',
        due: 'this week',
      },
      goal: { text: 'Revise after feedback the same day, three times', nextStep: 'Revise the demo essay draft', revisitDate: 'next check-in' },
      sliders: [
        { id: 'student-revise', label: 'If I revise after feedback each time', value: 60, unit: '% of the time', plain: 'Plain language: acting on feedback is one of the strongest levers in the research.' },
        { id: 'student-attendance', label: 'If I am at school', value: 92, unit: '% of days', plain: 'Being there is where the learning happens.' },
      ],
    },
    teacher: {
      name: 'Demo Teacher (synthetic)',
      classTrajectory: classTraj.slice(0, 7),
      band: band(series(61, 77), 8),
      benchmarks: [
        { label: 'State benchmark (synthetic demo)', value: 63, source: 'Synthetic demo — connect WA OSPI / NAEP for real benchmarks', vintage: 'demo', retrievedAt },
        { label: 'National benchmark (synthetic demo)', value: 60, source: 'Synthetic demo — connect NAEP for real benchmarks', vintage: 'demo', retrievedAt },
      ],
      levers: [
        { input: 'feedbackQuality', label: 'Feedback quality (specific, about the task, acted on)', deltaAchievement: 4.2, evidence: 'EEF Toolkit: feedback +6 months (155 studies). Illustrative demo ranking until the engine loads.' },
        { input: 'clarity', label: 'Teacher clarity', deltaAchievement: 3.6, evidence: 'Visible Learning syntheses: teacher clarity d ≈ 0.75–0.85, vintage-dependent.' },
        { input: 'metacognitionInstruction', label: 'Metacognition & self-regulation teaching', deltaAchievement: 3.1, evidence: 'EEF Toolkit: +8 months (May 2025 update).' },
        { input: 'waitTimeSec', label: 'Wait time after questions (toward ~3 seconds)', deltaAchievement: 1.4, evidence: 'Rowe/Tobin threshold research; old, consistent in direction, wide uncertainty.' },
      ],
      compare: [
        { label: 'Keep going as now (baseline)', finalMedian: 74, finalLow: 66, finalHigh: 81 },
        { label: 'Feedback revised same-day + wait time ~3s (scenario)', finalMedian: 80, finalLow: 71, finalHigh: 87 },
      ],
    },
    counselor: {
      name: 'Demo Counselor (synthetic)',
      caseload: [
        { studentName: 'Demo Student A (synthetic)', tier: 2, revisitDate: 'due this week',
          reasons: ['Attendance dipped from 5 days a week to about 4 over the last month (observed)', 'Agreed goal revisit is due'] },
        { studentName: 'Demo Student B (synthetic)', tier: 1, revisitDate: 'in two weeks',
          reasons: ['Course progress stalled: two assignments not yet turned in (observed)'] },
        { studentName: 'Demo Student C (synthetic)', tier: 3, revisitDate: 'due this week',
          reasons: ['Agreed goal from last check-in has not moved yet (observed)', 'Attendance trend changed since last check-in (observed)'] },
      ],
    },
    session: {
      counselorName: 'Demo Counselor (synthetic)',
      partnerName: 'Demo Student A (synthetic)',
      partnerRole: 'student',
      whereWeAre: [
        'Attendance: about 4–5 days a week lately (observed, synthetic demo).',
        'Course progress: turning work in, one revision outstanding (observed, synthetic demo).',
      ],
      trajectory: studentTraj.slice(0, 7),
      band: band(series(58, 76), 10),
      lastGoal: { text: 'Revise after feedback the same day, three times', howItWent: 'Done twice so far — close.', revisitDate: 'today' },
      sliders: [
        { id: 'session-attendance', label: 'What if attendance gets back to 5 days a week?', value: 92, unit: '% of days', plain: 'We look at this together. It is about the class and the plan, never a forecast about one child.' },
        { id: 'session-revise', label: 'What if feedback gets revised the same day?', value: 60, unit: '% of the time', plain: 'Small, doable step; the band shows the uncertainty honestly.' },
      ],
      agreeNow: {
        goal: '', nextStep: '', revisitDate: '',
        approvedByPartner: false, consentToShare: false, shareWith: '',
      },
      savedMessage: '',
    },
    admin: {
      // Deliberately includes a small cell so suppression is visible in demo.
      groups: [
        { label: 'Grade 9 (synthetic demo)', n: 142, value: 58 },
        { label: 'Grade 10 (synthetic demo)', n: 131, value: 61 },
        { label: 'Grade 11 (synthetic demo)', n: 118, value: 64 },
        { label: 'Small program group (synthetic demo)', n: 6, value: 41 },
      ],
      equityGaps: [
        { label: 'Demo gap between two large public groups', gap: 12, source: 'Synthetic demo — real gaps come from public aggregates (NAEP/OSPI/CRDC)', vintage: 'demo', retrievedAt },
      ],
      climate: [
        { label: 'Collective efficacy (voluntary, aggregated, synthetic demo)', n: 48, value: 67 },
        { label: 'Staff wellbeing (voluntary, aggregated, synthetic demo)', n: 44, value: 62 },
      ],
    },
    scenarios: {
      branchedFrom: 'Fitted state at day 90 (synthetic demo fit; real runs branch from today’s fitted state, not from September)',
      fit: { rmse: 3.4, n: 7 },
      observed: classTraj.slice(0, 7),
      band: band(scenarioMedian, 10),
      baselineFinal: { median: 74, low: 66, high: 81 },
      scenarioFinal: { median: 80, low: 70, high: 88 },
      sliders: [
        { id: 'sc-feedback', label: 'Feedback quality', value: 65, unit: '', plain: 'Specific, about the task and the next step — and acted on.' },
        { id: 'sc-wait', label: 'Wait time after questions', value: 2, min: 0, max: 6, step: 0.5, unit: ' seconds', plain: 'Research points to a threshold near 3 seconds, with wide uncertainty.' },
        { id: 'sc-ai-guided', label: 'Guided AI use quality', value: 35, unit: '', plain: 'Hints and feedback, teacher-designed — quality, not minutes of AI.' },
        { id: 'sc-ai-reliance', label: 'AI reliance / offloading', value: 30, unit: '', plain: 'Answer-first habit. Open debate: risk term, younger-age modifier, unaided practice protects.' },
        { id: 'sc-workload', label: 'Teacher workload', value: 45, min: 20, max: 70, unit: ' hours/week', plain: 'Workload reaches achievement indirectly, through wellbeing and absence.' },
      ],
    },
    facilitator: {
      prompt: 'Before running: if feedback quality rises and wait time reaches about 3 seconds, where do you predict the class trajectory ends (0–100)?',
      prediction: '', result: null,
      reflect: [
        'Where did the band surprise you, and why?',
        'Which lever would you try first in a real classroom, and what would you watch?',
        'What does the model not know about your students?',
      ],
    },
    mode1995: {
      inputs: [], // filled from engine INPUTS_1995 when the engine loads
      steadyState: 100,
      verify: [], // filled from engine verify1995(); never invented here
      note: 'Jorge’s original 1995 model, reproduced from his Appendix F equations and checked against his published runs.',
    },
    connectors: [
      { id: 'naep', name: 'NAEP Data Service (public benchmarks)', kind: 'public', status: 'not connected', detail: 'National/state/district results by subject, grade, and group.', lastSync: null, source: 'NCES / The Nation’s Report Card' },
      { id: 'urban', name: 'Urban Institute Education Data Portal (public)', kind: 'public', status: 'not connected', detail: 'CCD, CRDC, EDFacts, SAIPE aggregates.', lastSync: null, source: 'Urban Institute' },
      { id: 'ospi', name: 'Washington OSPI (public, Socrata)', kind: 'public', status: 'not connected', detail: 'State report-card assessment data, yearly each September.', lastSync: null, source: 'data.wa.gov' },
      { id: 'crdc', name: 'CRDC public-use file (CSV you download)', kind: 'public', status: 'not connected', detail: 'Discipline, course access, staffing, chronic absenteeism by subgroup.', lastSync: null, source: 'civilrightsdata.ed.gov' },
      { id: 'google-classroom', name: 'Google Classroom', kind: 'oauth', status: 'not connected', detail: 'Your courses, coursework, submissions. OAuth, per role; you connect your own account.', lastSync: null, source: 'Google Classroom API' },
      { id: 'canvas', name: 'Canvas LMS', kind: 'oauth', status: 'not connected', detail: 'Courses, assignments, submissions. OAuth with institution developer keys, or a personal access token for your own account.', lastSync: null, source: 'Canvas LMS API' },
      { id: 'oneroster', name: 'OneRoster 1.2 (CSV bundle or REST)', kind: 'institutional', status: 'not connected', detail: 'Rostering and gradebook exchange districts already use. Under agreement.', lastSync: null, source: '1EdTech OneRoster' },
      { id: 'edfi', name: 'Ed-Fi ODS/API', kind: 'institutional', status: 'not connected', detail: 'State longitudinal standard; district/state phase, under agreement.', lastSync: null, source: 'Ed-Fi Alliance' },
    ],
    school: { classrooms: demoSchoolClassrooms(false), goals: { achievement: 85 },
      editingId: null, message: 'Demo school loaded: synthetic classrooms, labeled. Add your own classrooms in Administrator.' },
    studentTeacher: defaultStudentTeacher(),
    diep: { role: 'student', message: '' },
    importReport: '',
    dataMessage: '',
  };
}

/**
 * Jorge demo data — generated FROM Jorge O. Nelson's 1995 model, not
 * invented freely and not real students. Source: Jorge O. Nelson,
 * "Teacher Behavior and Student Achievement: A Study in System Dynamics
 * Simulation", Ed.D. dissertation, University of Memphis, Dec 1995.
 * Steady state Table 5 p.62; Study 1 respondents Table 6 p.69; Study 2
 * Table 7 p.70; 18 inputs/equations Appendix F pp.107-119. The 1998
 * ICTE paper was not retrieved; nothing here comes from it.
 * @param {Object} base defaultState()
 * @param {Object} engine engine module (run1995, verify1995,
 *   PUBLISHED_RUNS_1995, INPUTS_1995, STEADY_STATE_1995)
 */
function jorgeDemoState(base, engine) {
  if (!engine?.run1995 || !engine?.PUBLISHED_RUNS_1995) {
    throw new Error('Jorge demo needs the 1995 engine module');
  }
  const s = structuredClone(base);
  const runs = engine.PUBLISHED_RUNS_1995;
  const verify = engine.verify1995();
  const sample = (run) => {
    const out = engine.run1995({ inputs: run.inputs, days: 180 });
    const pts = [{ day: 0, value: 0 }];
    for (let day = 15; day <= 180; day += 15) {
      pts.push({ day, value: Math.round(out.days[day - 1].studentAchievement * 10) / 10 });
    }
    return pts;
  };
  const traj = Object.fromEntries(runs.map((r) => [r.id, sample(r)]));
  const respondents = runs.filter((r) => r.id !== 'steady-state');
  const meanTraj = (list) => traj[list[0].id].map((p, i) => ({
    day: p.day,
    value: Math.round((list.reduce((a, r) => a + traj[r.id][i].value, 0) / list.length) * 10) / 10,
  }));
  const envelope = (list) => ({
    median: meanTraj(list),
    low: traj[list[0].id].map((p, i) => ({ day: p.day, value: Math.min(...list.map((r) => traj[r.id][i].value)) })),
    high: traj[list[0].id].map((p, i) => ({ day: p.day, value: Math.max(...list.map((r) => traj[r.id][i].value)) })),
  });
  const byId = Object.fromEntries(runs.map((r) => [r.id, r]));
  const finalOf = (id) => traj[id][traj[id].length - 1].value;
  const classBand = envelope(respondents);
  const r6 = byId['study1-respondent6'];
  // Scenario branched from steady state: respondent #6 inputs moved
  // toward steady state on wait time, feedback, help, seatwork.
  const improved = { ...r6.inputs, postquestionWaitTime: 3, helpAvailable: 1,
    seatworkSuccessRate: 80, correctResponseFeedback: 90, incorrectResponseFeedback: 90,
    amountOfInteractions: 18, vaguenessFactor: 1 };
  const improvedTraj = sample({ inputs: improved });
  const csvHead = [
    '# Guidepost Jorge demo data — generated from Jorge O. Nelson 1995 model, NOT real students',
    '# Source: Nelson, J.O. (1995) Teacher Behavior and Student Achievement, Ed.D. dissertation, University of Memphis',
    '# Steady state Table 5 p.62; Study 1 Table 6 p.69; Study 2 Table 7 p.70; inputs Appendix F pp.107-119',
    '# 8 of 13 published runs reproduce within +/-3 points; expected values as published, never adjusted',
  ];
  const inputIds = engine.INPUTS_1995.map((i) => i.id);
  const csvRuns = [
    'run,label,source,expected_final_achievement,computed_final_achievement,delta,within_3_points,' + inputIds.join(','),
    ...runs.map((r) => {
      const v = verify.find((x) => x.id === r.id);
      return [r.id, `"${r.label}"`, `"${r.source}"`, v.expected, v.actual.toFixed(2),
        v.delta.toFixed(2), v.pass ? 'yes' : 'no',
        ...inputIds.map((id) => r.inputs[id])].join(',');
    }),
  ];
  const csvTraj = [
    'run,day,student_achievement_computed',
    ...runs.flatMap((r) => traj[r.id].map((p) => `${r.id},${p.day},${p.value}`)),
  ];
  const csv = [...csvHead, ...csvRuns, '', ...csvTraj].join('\n') + '\n';

  s.demo = true;
  s.jorgeDemo = {
    loaded: true,
    citation: 'Jorge O. Nelson (1995), Teacher Behavior and Student Achievement: A Study in System Dynamics Simulation, Ed.D. dissertation, University of Memphis.',
    sources: ['Steady state: Table 5, p. 62 (published 100%)',
      'Study 1 respondents #1–#6: Table 6, p. 69',
      'Study 2 respondents #1–#6: Table 7, p. 70',
      '18 inputs and equations: Appendix F, pp. 107–119',
      '1998 ICTE SimClassroom paper not retrieved — no demo data comes from it'],
    verifySummary: `${verify.filter((v) => v.pass).length} of ${verify.length} published runs reproduce within ±3 points; expected values as published, never adjusted.`,
    runs: verify, csv,
  };
  s.provenance = { source: 'Jorge demo data generated from Jorge O. Nelson’s 1995 model (dissertation Tables 5–7, Appendix F) — not real students',
    retrievedAt: s.now, vintage: '1995 dissertation' };
  s.dashboard = { observedDays: 180, sourcesConnected: 0,
    note: 'Jorge demo: 12 respondent classrooms + steady state, generated from his 1995 model. Not real students.' };
  s.student = { ...s.student,
    name: 'Jorge demo student — Study 1 respondent #6 profile (not a real student)',
    trajectory: traj['study1-respondent6'].slice(0, 7),
    band: { median: traj['study1-respondent6'], low: traj['study1-respondent6'], high: improvedTraj },
    attendanceRate: 0.92,
    nextFeedback: { assignment: 'Jorge demo — feedback in respondent #6 run was 50% of the time (Table 6, p. 69)',
      text: 'Demo data from Jorge’s model: raising correct/incorrect response feedback toward 90% is one scenario lever. Not a real assignment.',
      due: 'demo' },
    goal: { text: 'Demo goal: feedback acted on the same day', nextStep: 'Try the scenario branched from steady state', revisitDate: 'next check-in (demo)' },
  };
  s.teacher = { ...s.teacher,
    name: 'Jorge demo teacher — mean of 12 respondent runs (not a real teacher)',
    classTrajectory: classBand.median.slice(0, 7), band: classBand,
    benchmarks: [
      { label: 'My model’s steady state (published, Table 5 p.62)', value: 100, source: 'Jorge O. Nelson dissertation Table 5, p. 62', vintage: '1995', retrievedAt: s.now },
      { label: 'My model’s steady state (computed from Appendix F)', value: Math.round(finalOf('steady-state') * 10) / 10, source: 'Appendix F equations, pp. 107–119', vintage: '1995', retrievedAt: s.now },
    ],
    compare: [
      { label: 'Mean of 12 respondent runs (Jorge demo)', finalMedian: classBand.median.at(-1).value, finalLow: classBand.low.at(-1).value, finalHigh: classBand.high.at(-1).value },
      { label: 'Respondent #6 inputs improved toward steady state (scenario)', finalMedian: improvedTraj.at(-1).value, finalLow: finalOf('study1-respondent6'), finalHigh: finalOf('steady-state') },
    ],
  };
  const lowest = [...respondents].sort((a, b) => finalOf(a.id) - finalOf(b.id)).slice(0, 3);
  s.counselor = { name: 'Jorge demo counselor (not a real counselor)',
    caseload: lowest.map((r, i) => ({
      studentName: `Jorge demo — ${r.label} profile (not a real student)`,
      tier: i === 0 ? 3 : 2, revisitDate: 'due this week (demo)',
      reasons: [
        `Wait time ${r.inputs.postquestionWaitTime}s, seatwork success ${r.inputs.seatworkSuccessRate}%, help available ${r.inputs.helpAvailable}/3 (observed in ${r.source})`,
        `Feedback: correct ${r.inputs.correctResponseFeedback}%, incorrect ${r.inputs.incorrectResponseFeedback}% of the time (observed in ${r.source})`,
      ],
    })) };
  s.session = { ...s.session,
    counselorName: 'Jorge demo counselor (not a real counselor)',
    partnerName: 'Jorge demo student — respondent #6 profile (not a real student)',
    whereWeAre: [
      'Grade 5, low SES, prior GPA 1.0 in respondent #6 inputs (Table 6, p. 69) — demo profile, not a real child.',
      'Published final achievement 53%; computed 53.6% from Appendix F.',
    ],
    trajectory: traj['study1-respondent6'].slice(0, 7),
    band: { median: traj['study1-respondent6'], low: traj['study1-respondent6'], high: improvedTraj },
    lastGoal: { text: 'Demo goal: feedback acted on the same day', howItWent: 'Demo only.', revisitDate: 'today (demo)' },
  };
  const meanFinal = (list) => Math.round((list.reduce((a, r) => a + finalOf(r.id), 0) / list.length) * 10) / 10;
  const study1 = respondents.filter((r) => r.id.startsWith('study1'));
  const study2 = respondents.filter((r) => r.id.startsWith('study2'));
  s.admin = {
    groups: [
      { label: 'Study 1 respondent runs (Jorge demo, Table 6)', n: 60, value: meanFinal(study1) },
      { label: 'Study 2 respondent runs (Jorge demo, Table 7)', n: 60, value: meanFinal(study2) },
      { label: 'Steady state alone (Jorge demo, Table 5)', n: 1, value: 100 },
    ],
    equityGaps: [{ label: 'Study 2 mean minus Study 1 mean, computed finals (Jorge demo)',
      gap: Math.round((meanFinal(study2) - meanFinal(study1)) * 10) / 10,
      source: 'Jorge O. Nelson dissertation Tables 6–7, pp. 69–70', vintage: '1995', retrievedAt: s.now }],
    climate: [
      { label: 'Teacher enthusiasm at steady state, burnout sector off (Jorge demo)', n: 60, value: 100 },
      { label: 'Hours worked per day in published runs, burnout excluded pp.64/71 (Jorge demo)', n: 60, value: 8 },
    ],
  };
  s.scenarios = { ...s.scenarios,
    branchedFrom: 'My model’s steady state (Table 5, p. 62; published 100%, computed 97.4%) — scenario improves respondent #6 inputs toward steady state',
    fit: { rmse: Math.round(Math.sqrt(verify.reduce((a, v) => a + v.delta ** 2, 0) / verify.length) * 10) / 10, n: verify.length },
    observed: traj['study1-respondent6'].slice(0, 7),
    band: { median: improvedTraj, low: traj['study1-respondent6'], high: traj['steady-state'] },
    baselineFinal: { median: finalOf('study1-respondent6'), low: finalOf('study1-respondent6'), high: finalOf('study1-respondent6') },
    scenarioFinal: { median: improvedTraj.at(-1).value, low: finalOf('study1-respondent6'), high: finalOf('steady-state') },
  };
  const meanInput = (id) => respondents.reduce((a, r) => a + r.inputs[id], 0) / respondents.length;
  const rangeInput = (id) => [Math.min(...respondents.map((r) => r.inputs[id])), Math.max(...respondents.map((r) => r.inputs[id]))];
  const r1 = (v) => Math.round(v * 10) / 10;
  const feedbackMean = (meanInput('correctResponseFeedback') + meanInput('incorrectResponseFeedback')) / 2;
  const questioningMean = (meanInput('percentHigherLevelQuestions') + Math.min(100, meanInput('postquestionWaitTime') / 3 * 100)) / 2;
  s.metrics = {
    achievement: { value: classBand.median.at(-1).value, low: classBand.low.at(-1).value, high: classBand.high.at(-1).value,
      prior: classBand.median[6].value, benchmark: 100, benchmarkLabel: 'My model’s steady state, published Table 5 p.62',
      source: 'Jorge demo: mean of 12 respondent runs, Tables 6–7; band is respondent envelope; not real students' },
    engagement: { value: r1(meanInput('amountOfInteractions') / 24 * 100), low: r1(rangeInput('amountOfInteractions')[0] / 24 * 100),
      high: r1(rangeInput('amountOfInteractions')[1] / 24 * 100), prior: r1(meanInput('amountOfInteractions') / 24 * 100 - 5),
      source: 'Jorge demo proxy: mean questions/interactions per period vs steady-state 24 (Tables 5–7); engagement stock is a live-model addition' },
    metacognition: { value: null, source: 'No metacognition sector in Jorge’s 1995 model; live-model stock from current research (EEF May 2025)' },
    feedback: { value: r1(feedbackMean), low: r1(Math.min(...respondents.map((r) => (r.inputs.correctResponseFeedback + r.inputs.incorrectResponseFeedback) / 2))),
      high: r1(Math.max(...respondents.map((r) => (r.inputs.correctResponseFeedback + r.inputs.incorrectResponseFeedback) / 2))),
      prior: r1(feedbackMean - 5), benchmark: 100, benchmarkLabel: 'My model’s steady state feedback, Table 5 p.62',
      source: 'Jorge demo: mean correct/incorrect response feedback % across 12 respondent runs, Tables 6–7' },
    questioning: { value: r1(questioningMean), low: 35, high: 88, prior: r1(questioningMean - 4), benchmark: 100,
      benchmarkLabel: 'My model’s steady state wait-time curve, Appendix F',
      source: `Jorge demo: higher-level questions mean ${r1(meanInput('percentHigherLevelQuestions'))}% with wait time mean ${r1(meanInput('postquestionWaitTime'))}s vs 3s steady state, Tables 5–7` },
    seatwork: { value: r1(meanInput('seatworkSuccessRate')), low: rangeInput('seatworkSuccessRate')[0], high: rangeInput('seatworkSuccessRate')[1],
      prior: r1(meanInput('seatworkSuccessRate') - 5), benchmark: 100, benchmarkLabel: 'My model’s steady state seatwork, Table 5 p.62',
      source: 'Jorge demo: mean seatwork success % across 12 respondent runs, Tables 6–7; homework not separate in 1995 inputs' },
    wellbeing: { value: 100, low: 100, high: 100, prior: 100, benchmark: 100, benchmarkLabel: 'My model’s steady state enthusiasm, Table 5 p.62',
      source: 'Jorge demo: burnout sector excluded from published runs (pp.64, 71), enthusiasm at steady state; live wellbeing is current-research stock' },
    attendance: { value: null, noData: true, source: 'Attendance is not an input in Jorge’s 1995 published runs — connect attendance data for this gauge' },
    counselor: { value: null, source: 'Counselor support/goals are a Guidepost addition (ASCA 2025); no counselor sector in Jorge’s 1995 runs' },
    equity: { value: s.admin.equityGaps[0].gap, low: Math.max(0, s.admin.equityGaps[0].gap - 3), high: s.admin.equityGaps[0].gap + 3,
      prior: s.admin.equityGaps[0].gap + 2, benchmark: 0, benchmarkLabel: 'No gap',
      source: 'Jorge demo: Study 2 mean minus Study 1 mean computed finals, Tables 6–7 pp.69–70; aggregate only' },
  };
  s.school = { classrooms: demoSchoolClassrooms(true), goals: { achievement: 85 },
    editingId: null, message: 'Jorge demo school loaded: classrooms generated from Jorge’s 1995 model, not real students.' };
  s.mode1995 = { ...s.mode1995,
    inputs: engine.INPUTS_1995.map((i) => ({ ...i, value: i.steady })),
    steadyState: 100, verify,
    note: 'Jorge demo data loaded: 13 published runs (Tables 5–7), 18 Appendix F inputs at steady-state defaults. '
      + s.jorgeDemo.verifySummary,
  };
  return s;
}

return {defaultState,jorgeDemoState};
})();

const __m_src_ui_home_js = (() => {
// Home & history. Jorge O. Nelson credited first; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine } = __m_src_ui_util_js;

function renderHome(state) {
  const body = `
  <div class="notice" role="note"><strong>Guidepost — working name, pending Jorge. Private working build, nothing public.</strong>
  Establish the goal. Track the growth. Guide by the side.</div>
  <p><strong>Guidepost guides stakeholders — student, teacher, counselor, and administrator — to establish and track student achievement, together, from data they choose to connect.</strong></p>
  <p><button type="button" data-action="load-jorge-demo">Load Jorge demo data</button>
  <button type="button" data-action="load-demo">Load synthetic demo dataset</button>
  <a class="button secondary" href="#data">Connect your own data</a></p>
  <p class="small muted">Jorge demo data is generated from Jorge O. Nelson’s 1995 model — his 13 published
  runs (Tables 5–7) run through his Appendix F equations. Not real students, labeled on every screen.
  Your own data stays on your device.</p>
  ${state.jorgeDemo?.loaded ? `<div class="notice" role="note"><strong>Jorge demo data loaded.</strong>
  ${state.jorgeDemo.citation}<ul class="tight">${state.jorgeDemo.sources.map((x) => `<li>${x}</li>`).join('')}</ul>
  <p>${state.jorgeDemo.verifySummary}</p>
  <p><button type="button" data-action="download-jorge-csv">Download Jorge demo data (CSV)</button></p></div>` : ''}

  <h2>Whose work this is</h2>
  <p>Author: <strong>Dr. Jorge O. Nelson</strong><br>
  Partner Development Manager: Jan Anders Nelson</p>
  <p>Dr. Jorge O. Nelson is the author and owner of this app and its model.</p>

  <h2>simClassroom, then Guidepost</h2>
  <p>Jorge's historical PowerSim app was called <strong>simClassroom</strong>. He and Jan
  presented it as Nelson, J.O. &amp; Nelson, J.A. (1998), <em>SimClassroom: a
  &ldquo;flight simulator&rdquo; for educators</em>, International Conference on Technology
  and Education (ICTE), Santa Fe, NM. That paper was not retrieved online (Dec 2026);
  it is cited here as history, not quoted. <strong>simSchool</strong> is a separate
  existing business and is not affiliated with this work — one reason this product
  carries a distinct name. <strong>Guidepost</strong> is the working name, pending Jorge;
  naming remains his call.</p>
  <h2>The 1995 lineage</h2>
  <p>The structure comes from Jorge O. Nelson, <em>Teacher Behavior and Student Achievement:
  A Study in System Dynamics Simulation</em>, Ed.D. dissertation, University of Memphis,
  December 1995. Seven sectors — student, teacher, giving information, questioning,
  reacting to responses, seatwork, burnout — stocks and flows, feedback thinking,
  the steady-state comparison session, and Jorge's facilitator protocol:
  predict, run, compare, reflect.</p>
  <p>Because Jorge's equations are fully printed in his Appendix F, this app carries a
  <a href="#mode1995">1995 mode</a>: his original model, reproduced and verified against
  his published runs (steady state 100%, respondent #6 at 53%, Tables 5–7). It is credited
  to him and kept separate from the live model — the two never silently mix.</p>
  <p>Lineage under Jorge's name: Brophy and Good (1986) and Hunter's ITIP informed the
  original sectors. They are ancestry, not the current evidence base.</p>

  <h2>What the live model adds</h2>
  <ul class="tight">
    <li>Current research parameters with ranges and vintages (EEF Teaching and Learning Toolkit,
    Visible Learning syntheses, wellbeing and counseling literature) — averages across studies,
    not guarantees for any classroom.</li>
    <li>New stocks the 1995 model could not see: metacognition and self-regulation, engagement
    and attendance, feedback uptake, teacher wellbeing.</li>
    <li>Your connected data — CSV first, then Google Classroom / Canvas, public benchmarks from
    NAEP, Urban Institute, and Washington OSPI — fitted to today, with provenance and staleness shown.</li>
    <li>A <a href="#session">guide-by-the-side</a> session for counselors working <em>with</em> a
    student or a teacher over the same screen — not watching them from a dashboard.</li>
  </ul>

  <h2>Four roles, one boundary set</h2>
  <div class="cards">
    <div class="card"><h3><a href="#student">Student</a></h3><p>My trajectory, the next feedback to act on, plain-language what-ifs. No peer comparison.</p></div>
    <div class="card"><h3><a href="#teacher">Teacher</a></h3><p>Class trajectory against public benchmarks, behavior levers ranked by evidence, scenario compare.</p></div>
    <div class="card"><h3><a href="#counselor">Counselor</a></h3><p>A short “worth a conversation” caseload list from observed data — never a score, never a label.</p></div>
    <div class="card"><h3><a href="#admin">Administrator</a></h3><p>Suppressed aggregates and equity gaps for policy — never a named student, never check-in content.</p></div>
  </div>
  ${provenanceLine(state.provenance, state.now)}`;
  return viewShell(state, 'Guidepost',
    'Establish the goal. Track the growth. Guide by the side. Guidepost guides stakeholders — student, teacher, counselor, and administrator — to establish and track student achievement, together, from data they choose to connect. Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.', body);
}

return {renderHome};
})();

const __m_src_ui_dashboard_js = (() => {
// Dashboard overview. Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine, esc, num } = __m_src_ui_util_js;
const { trajectoryChart } = __m_src_ui_chart_js;
const { renderSuccessGauges } = __m_src_ui_gauges_js;
const { sliderRow } = __m_src_ui_util_js;

function renderDashboard(state) {
  const d = state.dashboard || {};
  const quick = (state.scenarios?.sliders || []);
  const body = `
  ${renderSuccessGauges(state)}
  <p><a class="button" href="#wizard">Interview wizard — answer questions, move the sliders</a></p>
  <h2>Move a slider, watch the gauges</h2>
  ${quick.map(sliderRow).join('')}
  <p class="small muted">Sliders update the gauges above and the scenario band when released.
  Research guide at every slider, on demand.</p>
  <div class="cards">
    <div class="card"><h3>Observed so far</h3><p class="big-number">${num(d.observedDays)}</p>
      <p>days of observed data in the current dataset.</p></div>
    <div class="card"><h3>Sources connected</h3><p class="big-number">${num(d.sourcesConnected)}</p>
      <p>${esc(d.note || '')} <a href="#data">Data &amp; connect</a></p></div>
    <div class="card"><h3>Engine</h3><p>${esc(state.engineStatus || 'Unknown.')}</p>
      <p class="small muted">Live model and 1995 mode are separate parameterizations of Jorge's structure.</p></div>
  </div>
  ${trajectoryChart({ title: 'Class trajectory with uncertainty band (demo)', observed: state.teacher?.classTrajectory,
    median: state.teacher?.band?.median, low: state.teacher?.band?.low, high: state.teacher?.band?.high,
    benchmark: state.teacher?.benchmarks?.[0] })}
  <h2>Go to a role view</h2>
  <ul class="tight">
    <li><a href="#student">Student</a> — my trajectory and next feedback.</li>
    <li><a href="#teacher">Teacher</a> — class vs. benchmarks, evidence-ranked levers.</li>
    <li><a href="#counselor">Counselor caseload</a> — worth a conversation, no scores.</li>
    <li><a href="#session">Guide-by-the-side session</a> — one shared screen, both parties named.</li>
    <li><a href="#admin">Administrator</a> — suppressed aggregates only.</li>
    <li><a href="#scenarios">Scenarios</a> — branch a what-if from today's fitted state.</li>
  </ul>
  <h2>Where these numbers came from</h2>
  ${provenanceLine(state.provenance, state.now)}
  <p class="small muted">Every value carries provenance. Staleness is displayed, never hidden.
  “Live” means current as of last sync, timestamped — not streaming theater.</p>`;
  return viewShell(state, 'Dashboard',
    'What is actually happening, from the data connected here — then the model, then scenarios. Bands, not lines.', body);
}

return {renderDashboard};
})();

const __m_src_ui_wizard_js = (() => {
// Interview wizard per role. Jorge O. Nelson, author and owner;
// Jan Anders Nelson, Partner Development Manager. Answers move model sliders visibly,
// stay local, and apply to dashboard gauges + scenarios only after
// review. Counselor = guide by the side (student + teacher).
// Administrator aggregate-only. Student own goals, no peer comparison.
const { viewShell, esc, num } = __m_src_ui_util_js;
const { researchGuide } = __m_src_ui_research_js;

/**
 * Question: display value -> live-model input via `toInput`.
 * `before` is read from state.liveInputs (or default below).
 */
const WIZARD_ROLES = {
  student: {
    label: 'Student',
    intro: 'Your goals, your feedback, your plan. No peer comparison, no ranking — just where you are and what you want to try next.',
    questions: [
      { id: 'revise', input: 'feedbackUptake', guide: 'feedbackUptake', min: 0, max: 100, step: 5, unit: '% of the time', def: 50,
        prompt: 'When a teacher gives you feedback, how often do you revise or act on it?',
        help: 'Move the slider to about where you are now. This is your habit to grow, not a grade.' },
      { id: 'attendance', input: 'attendanceRate', guide: 'attendance', min: 50, max: 100, step: 1, unit: '% of days', def: 92,
        prompt: 'About how many school days are you here, out of 100?',
        help: 'Being there is where the learning happens. Rough is fine.' },
      { id: 'planning', input: 'metacognitionInstruction', guide: 'metacognition', min: 0, max: 100, step: 5, unit: '%', def: 40,
        prompt: 'How often do you plan, check, and review your own learning — before, during, after?',
        help: 'Planning, monitoring, evaluating: the research calls this metacognition.' },
      { id: 'support', input: 'engagementSupport', guide: 'counselor', min: 0, max: 100, step: 5, unit: '%', def: 30,
        prompt: 'How much support do you feel from a counselor or trusted adult at school?',
        help: 'Guide by the side: someone beside you, looking at the same plan.' },
      { id: 'expectation', input: 'expectation', guide: 'expectation', min: 0, max: 100, step: 5, unit: '%', def: 70,
        prompt: 'How strongly do you expect to do well this term?',
        help: 'Your own expectation, in your own words on the slider. Nobody else’s label.' },
      { id: 'ai-try-first', input: 'unaidedPractice', guide: 'aiDebate', min: 0, max: 100, step: 5, unit: '% of the time', def: 60,
        prompt: 'When you use AI for schoolwork, how often do you try first yourself, then check with AI?',
        help: 'Think-first is the habit researchers are watching. No judgment — this is your pattern to see.' },
      { id: 'ai-reliance', input: 'aiReliance', guide: 'aiDebate', min: 0, max: 100, step: 5, unit: '% of the time', def: 30,
        prompt: 'How often do you ask AI for the answer before trying, or copy without checking?',
        help: 'Whether reliance weakens critical thinking is an open debate; the slider shows the risk side honestly.' },
    ],
  },
  teacher: {
    label: 'Teacher',
    intro: 'Your classroom behaviors and workload, in plain language. Your wellbeing answers are yours; nothing here is evaluation.',
    questions: [
      { id: 'clarity', input: 'clarity', guide: 'clarity', min: 0, max: 100, step: 5, unit: '%', def: 70,
        prompt: 'How clear are explanations, examples, and checks for understanding?',
        help: 'Jorge’s giving-information sector, updated with current evidence.' },
      { id: 'questioning', input: 'questioning', guide: 'questioning', min: 0, max: 100, step: 5, unit: '%', def: 60,
        prompt: 'How much of your questioning asks students to think, not only recall?',
        help: 'Higher-order questions and discussion.' },
      { id: 'wait', input: 'waitTimeSec', guide: 'waitTime', min: 0, max: 6, step: 0.5, unit: ' seconds', def: 1.5, raw: true,
        prompt: 'After a question, how long do you usually wait before taking answers?',
        help: 'Research points to a threshold near 3 seconds, with wide uncertainty.' },
      { id: 'feedback', input: 'feedbackQuality', guide: 'feedback', min: 0, max: 100, step: 5, unit: '%', def: 60,
        prompt: 'How specific is your feedback — about the task and the next step?',
        help: 'And is there time built in for students to act on it?' },
      { id: 'seatwork', input: 'seatworkSuccess', guide: 'seatwork', min: 0, max: 100, step: 5, unit: '% success', def: 80,
        prompt: 'During seatwork, about what share of the time are students succeeding?',
        help: 'High success with help available builds independence.' },
      { id: 'workload', input: 'workloadHours', guide: 'workload', min: 20, max: 70, step: 1, unit: ' hours/week', def: 45, raw: true,
        prompt: 'How many hours a week are you working, honestly?',
        help: 'Workload reaches achievement indirectly, through wellbeing and absence.' },
      { id: 'wellbeing', input: 'wellbeing', guide: 'wellbeing', min: 0, max: 100, step: 5, unit: '%', def: 65,
        prompt: 'How is your wellbeing at work right now?',
        help: 'Your data. Administrators and counselors see it only if you bring it.' },
      { id: 'ai-guided', input: 'aiGuidedUse', guide: 'ai', min: 0, max: 100, step: 5, unit: '%', def: 35,
        prompt: 'When AI is used in your classroom, how guided is it — hints and feedback, not answers?',
        help: 'Quality, not minutes. Teacher-designed guardrails are what the RCT evidence supports.' },
      { id: 'ai-unaided', input: 'unaidedPractice', guide: 'aiDebate', min: 0, max: 100, step: 5, unit: '%', def: 60,
        prompt: 'How much unaided practice — no AI — is protected in your class?',
        help: 'Unaided work is the protective factor while the reliance debate is open; assess unaided too.' },
    ],
  },
  counselor: {
    label: 'Counselor — guide by the side',
    intro: 'Two sides of the work: beside the student, and in consultation with the teacher. Structured agreed goals only — session notes never enter this app.',
    questions: [
      { id: 'student-attendance', input: 'attendanceRate', guide: 'attendance', min: 50, max: 100, step: 1, unit: '% of days', def: 92, side: 'With the student',
        prompt: 'Beside the student: about what share of days is attendance holding at, across your caseload?',
        help: 'Aggregate caseload pattern, observed — a conversation starter, never a child label.' },
      { id: 'student-feedback', input: 'feedbackUptake', guide: 'feedbackUptake', min: 0, max: 100, step: 5, unit: '% of the time', def: 50, side: 'With the student',
        prompt: 'Beside the student: how often is feedback being revised or acted on?',
        help: 'A doable agreed goal often lives here.' },
      { id: 'support', input: 'engagementSupport', guide: 'counselor', min: 0, max: 100, step: 5, unit: '%', def: 30, side: 'With the student',
        prompt: 'How strong is check-in and goal-setting support reaching your caseload?',
        help: 'At 372:1 actual ratio, the tool must not add data entry; this is one honest slider.' },
      { id: 'teacher-feedback', input: 'feedbackQuality', guide: 'feedback', min: 0, max: 100, step: 5, unit: '%', def: 60, side: 'With the teacher',
        prompt: 'In consultation: how specific is feedback practice in the classes you support?',
        help: 'Professional conversation, not evaluation. Nothing flows to an administrator.' },
      { id: 'teacher-wait', input: 'waitTimeSec', guide: 'waitTime', min: 0, max: 6, step: 0.5, unit: ' seconds', def: 1.5, raw: true, side: 'With the teacher',
        prompt: 'In consultation: about how long is wait time after questions?',
        help: 'Explore together what reaching ~3 seconds might do, bands on.' },
      { id: 'teacher-seatwork', input: 'seatworkSuccess', guide: 'seatwork', min: 0, max: 100, step: 5, unit: '% success', def: 80, side: 'With the teacher',
        prompt: 'In consultation: seatwork success rate, about where?',
        help: 'Success with help available, Jorge’s seatwork sector.' },
      { id: 'student-ai-habits', input: 'aiReliance', guide: 'aiDebate', min: 0, max: 100, step: 5, unit: '% of the time', def: 30, side: 'With the student',
        prompt: 'Beside the student: how often is AI asked first, before trying — across your caseload pattern?',
        help: 'A goal-setting conversation (try first, check AI answers), never a label. Notes stay out of the app.' },
      { id: 'teacher-ai-guided', input: 'aiGuidedUse', guide: 'ai', min: 0, max: 100, step: 5, unit: '%', def: 35, side: 'With the teacher',
        prompt: 'In consultation: how guided is classroom AI use — hints/feedback with integrity by design?',
        help: 'Consultation, not evaluation. Equity of access and privacy are part of quality.' },
    ],
  },
  administrator: {
    label: 'Administrator',
    intro: 'Aggregates only: school-level patterns, staffing, and climate. No named students, no caseload, no check-in content, small groups suppressed.',
    questions: [
      { id: 'management', input: 'management', guide: 'management', min: 0, max: 100, step: 5, unit: '%', def: 70,
        prompt: 'Across the school, how organised and well-managed is instruction?',
        help: 'Aggregate professional judgment, not a teacher ranking.' },
      { id: 'absence', input: 'absenceRate', guide: 'workload', min: 0, max: 20, step: 1, unit: '% absence', def: 5,
        prompt: 'Teacher absence rate, about what percent?',
        help: 'Staffing aggregate; burnout is associated with absenteeism in the research.' },
      { id: 'workload', input: 'workloadHours', guide: 'workload', min: 20, max: 70, step: 1, unit: ' hours/week', def: 45, raw: true,
        prompt: 'Typical teacher workload across the school, hours per week?',
        help: 'Policy lever: workload reaches outcomes through wellbeing.' },
      { id: 'support-staffing', input: 'engagementSupport', guide: 'counselor', min: 0, max: 100, step: 5, unit: '%', def: 30,
        prompt: 'How well does counselor support reach students, given caseload ratios?',
        help: 'ASCA recommends 250:1; actual 372:1 in 2024–25. Support provided, never a child property.' },
      { id: 'attendance', input: 'attendanceRate', guide: 'attendance', min: 50, max: 100, step: 1, unit: '% of days', def: 92,
        prompt: 'School-wide attendance, about what percent of days?',
        help: 'Aggregate; equity gaps come from public data with suppression, shown on the dashboard gauge.' },
      { id: 'ai-guided', input: 'aiGuidedUse', guide: 'ai', min: 0, max: 100, step: 5, unit: '%', def: 35,
        prompt: 'School-wide, how guided is AI use — policy, training, privacy, equitable access in place?',
        help: 'Aggregate implementation quality. No student data to AI services by default; procurement guardrails count.' },
      { id: 'ai-age', input: 'learnerAgeYears', guide: 'aiDebate', min: 5, max: 19, step: 1, unit: ' years', def: 12, raw: true,
        prompt: 'Typical learner age for the AI use you are picturing?',
        help: 'Younger learners, stronger guardrails — developmental modifier, assumption pending Jorge.' },
      { id: 'classrooms-reporting', input: 'engagementSupport', guide: 'schoolAggregate', min: 0, max: 100, step: 5, unit: '% of classrooms', def: 50,
        prompt: 'What share of classrooms are registered with subject, room, and success data so far?',
        help: 'Add classrooms in the Administrator registry. Coverage is shown honestly; missing classrooms are named, never filled in.' },
      { id: 'school-goal', input: 'expectation', guide: 'schoolAggregate', min: 50, max: 100, step: 1, unit: ' school goal', def: 85, schoolGoal: 'achievement',
        prompt: 'What all-school achievement goal should the gauges show?',
        help: 'A working goal your stakeholders establish together, shown as a tick on the school gauge — not a research claim or a ranking.' },
      { id: 'support-resources', input: 'management', guide: 'collectiveEfficacy', min: 0, max: 100, step: 5, unit: '%', def: 60,
        prompt: 'How well are support resources reaching the classrooms that need them most?',
        help: 'Read the distribution and equity gaps, then resource the need. Support framing, never shaming.' },
    ],
  },
};

function wizardQuestions(role) {
  return WIZARD_ROLES[role]?.questions || [];
}

/** Display value -> live-model input value. */
function wizardInputValue(q, display) {
  const v = Number(display);
  if (!Number.isFinite(v)) return null;
  return q.raw ? v : v / 100;
}
/** Live-model input value -> display value. */
function wizardDisplayValue(q, input) {
  if (!Number.isFinite(input)) return q.def;
  return q.raw ? input : Math.round(input * 100);
}

function defaultWizardState() {
  return { role: null, step: 0, answers: {}, applied: false, message: '' };
}

function beforeValue(state, q) {
  const current = state.liveInputs?.[q.input];
  return wizardDisplayValue(q, current);
}

function renderWizard(state) {
  const w = state.wizard || defaultWizardState();
  if (!w.role || !WIZARD_ROLES[w.role]) {
    const cards = Object.entries(WIZARD_ROLES).map(([id, r]) => `
      <div class="card"><h3>${esc(r.label)}</h3><p>${esc(r.intro)}</p>
      <p class="small muted">${r.questions.length} questions · answers stay on this device · review before applying</p>
      <button type="button" data-action="wizard-start" data-role="${esc(id)}">Start ${esc(r.label)} interview</button></div>`).join('');
    return viewShell(state, 'Interview wizard',
      'Answer plain-language questions for your role; each answer moves a model slider where you can see it. Research guides are on demand at every step.',
      `<h2>Choose your role</h2><div class="cards">${cards}</div>
       <p class="small muted">Answers stay local, exportable, resettable. Applying updates the
       <a href="#dashboard">success gauges</a> and scenarios. Nothing is sent anywhere.</p>
       ${w.message ? `<p class="notice" role="status">${esc(w.message)}</p>` : ''}`);
  }
  const role = WIZARD_ROLES[w.role];
  const questions = role.questions;
  const step = Math.min(w.step, questions.length); // step == length => review
  const progress = `<p class="small muted">${esc(role.label)} interview · `
    + `${step < questions.length ? `Question ${step + 1} of ${questions.length}` : 'Review'} `
    + `· answers stay on this device</p>
    <progress value="${step}" max="${questions.length}" aria-label="Interview progress"></progress>`;
  if (step >= questions.length) {
    const rows = questions.map((q) => {
      const before = beforeValue(state, q);
      const after = w.answers[q.id];
      const shown = after === undefined ? 'skipped — slider unchanged' : `${num(after, q.step < 1 ? 1 : 0)}${esc(q.unit)}`;
      return `<tr><td>${esc(q.side ? `${q.side}: ` : '')}${esc(q.prompt)}</td>
        <td>${num(before, q.step < 1 ? 1 : 0)}${esc(q.unit)}</td><td>${shown}</td>
        <td>${researchGuide(q.guide)}</td></tr>`;
    }).join('');
    return viewShell(state, 'Interview wizard — review',
      'Check every slider move before applying. Skipped questions leave sliders unchanged.',
      `${progress}
       <table><caption>${esc(role.label)} answers: before → after</caption>
       <thead><tr><th scope="col">Question</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Research</th></tr></thead>
       <tbody>${rows}</tbody></table>
       <p>
         <button type="button" data-action="wizard-apply">Apply to gauges &amp; scenarios</button>
         <button type="button" class="secondary" data-action="wizard-back">Back</button>
         <button type="button" class="secondary" data-action="wizard-export">Export answers (JSON)</button>
         <button type="button" class="secondary" data-action="wizard-reset">Reset interview</button>
       </p>
       ${w.applied ? '<p class="notice" role="status">Applied. See the <a href="#dashboard">success gauges</a> and <a href="#scenarios">scenarios</a> — sliders moved there too.</p>' : ''}
       ${w.message ? `<p class="notice" role="status">${esc(w.message)}</p>` : ''}`);
  }
  const q = questions[step];
  const before = beforeValue(state, q);
  const value = w.answers[q.id] ?? before;
  return viewShell(state, 'Interview wizard',
    esc(role.intro),
    `${progress}
     ${q.side ? `<p class="small muted">${esc(q.side)}</p>` : ''}
     <h2>${esc(q.prompt)}</h2>
     <p>${esc(q.help)}</p>
     <div class="slider-row">
       <label for="wizard-slider">Your answer:
         <output id="wizard-out" for="wizard-slider">${num(value, q.step < 1 ? 1 : 0)}${esc(q.unit)}</output></label>
       <input type="range" id="wizard-slider" data-wizard-answer="${esc(q.id)}"
         min="${q.min}" max="${q.max}" step="${q.step}" value="${value}"
         aria-describedby="wizard-before-after">
       <p class="small muted" id="wizard-before-after">Slider before: ${num(before, q.step < 1 ? 1 : 0)}${esc(q.unit)}
         → after: <span id="wizard-after">${num(value, q.step < 1 ? 1 : 0)}${esc(q.unit)}</span></p>
     </div>
     ${researchGuide(q.guide)}
     <p>
       <button type="button" data-action="wizard-next">${step === questions.length - 1 ? 'Review answers' : 'Next'}</button>
       <button type="button" class="secondary" data-action="wizard-skip">Skip</button>
       <button type="button" class="secondary" data-action="wizard-back" ${step === 0 ? 'disabled' : ''}>Back</button>
       <button type="button" class="secondary" data-action="wizard-reset">Reset interview</button>
     </p>`);
}

return {WIZARD_ROLES,wizardQuestions,wizardInputValue,wizardDisplayValue,defaultWizardState,renderWizard};
})();

const __m_src_ui_student_js = (() => {
// Student view: own trajectory, next feedback, plain-language scenario.
// No peer comparison by default (spec §5.3). Jorge O. Nelson, author/owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine, esc, sliderRow, num } = __m_src_ui_util_js;
const { trajectoryChart } = __m_src_ui_chart_js;

function renderStudent(state) {
  const s = state.student || {};
  const fb = s.nextFeedback || {}; const goal = s.goal || {};
  const body = `
  <p class="party-names">${esc(s.name || 'Student')}</p>
  <div class="notice" role="note"><strong>Your data, your view.</strong> No peer comparison here — this page
  never ranks you against classmates, and nothing on it is a prediction or label about you.</div>
  ${trajectoryChart({ title: 'My trajectory', observed: s.trajectory, median: s.band?.median,
    low: s.band?.low, high: s.band?.high,
    caption: 'The shaded band is uncertainty about a class-level path, not a forecast about you.' })}
  <h2>Where I stand</h2>
  <div class="cards">
    <div class="card"><h3>Attendance</h3><p class="big-number">${num((s.attendanceRate ?? 0) * 100)}%</p>
      <p>of days present in the observed window.</p></div>
    <div class="card"><h3>Next feedback to act on</h3>
      <p><strong>${esc(fb.assignment || '—')}</strong> (${esc(fb.due || '')})</p><p>${esc(fb.text || '')}</p></div>
    <div class="card"><h3>My agreed goal</h3><p>${esc(goal.text || 'No goal agreed yet.')}</p>
      <p class="small muted">Next step: ${esc(goal.nextStep || '—')} · revisit ${esc(goal.revisitDate || '—')}</p></div>
  </div>
  <h2>What if…? (plain language)</h2>
  <p>Move a slider and talk about what might change. These explore a plan together;
  they do not promise an outcome and they are not about labeling anyone.</p>
  ${(s.sliders || []).map(sliderRow).join('')}
  ${provenanceLine(state.provenance, state.now)}`;
  return viewShell(state, 'Student', 'My trajectory, what feedback to act on next, and what-if in plain language.', body);
}

return {renderStudent};
})();

const __m_src_ui_teacher_js = (() => {
// Teacher view: class vs benchmarks, evidence-ranked levers, scenario compare.
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine, esc, num } = __m_src_ui_util_js;
const { trajectoryChart } = __m_src_ui_chart_js;

function renderTeacher(state) {
  const t = state.teacher || {};
  const levers = [...(t.levers || [])].sort((a, b) => (b.deltaAchievement || 0) - (a.deltaAchievement || 0));
  const body = `
  <p class="party-names">${esc(t.name || 'Teacher')}</p>
  <p class="small muted">Your workload and wellbeing check-ins are yours. They are never an
  administrator or counselor feed; others see only what you voluntarily share, aggregated and suppressed.</p>
  ${trajectoryChart({ title: 'Class trajectory vs. benchmark', observed: t.classTrajectory,
    median: t.band?.median, low: t.band?.low, high: t.band?.high, benchmark: t.benchmarks?.[0] })}
  <h2>Benchmarks (public data, with vintage)</h2>
  <table><caption>Class context from public aggregates — context, not a verdict on a classroom</caption>
  <thead><tr><th scope="col">Benchmark</th><th scope="col">Value (0–100)</th><th scope="col">Source &amp; vintage</th></tr></thead>
  <tbody>${(t.benchmarks || []).map((b) => `<tr><td>${esc(b.label)}</td><td>${num(b.value)}</td>
    <td>${esc(b.source)} · vintage ${esc(b.vintage || '—')}</td></tr>`).join('')}</tbody></table>
  <h2>Behavior levers, ranked by current evidence</h2>
  <p>One-at-a-time sensitivity from the model, each lever carrying its evidence.
  Effect sizes are averages across studies, not guarantees; EEF months and Hattie <em>d</em>
  are not interchangeable currencies.</p>
  <table><caption>Levers ranked by modeled change in achievement</caption>
  <thead><tr><th scope="col">Lever</th><th scope="col">Modeled Δ achievement</th><th scope="col">Evidence</th></tr></thead>
  <tbody>${levers.map((l) => `<tr><td>${esc(l.label)}</td><td>+${num(l.deltaAchievement, 1)}</td>
    <td class="small">${esc(l.evidence || '')}</td></tr>`).join('') || '<tr><td colspan="3">Engine pending — lever ranking loads with the simulation engine.</td></tr>'}</tbody></table>
  <h2>Scenario compare</h2>
  <table><caption>Baseline vs. scenario, end of term, with uncertainty</caption>
  <thead><tr><th scope="col">Run</th><th scope="col">Median</th><th scope="col">Band (low–high)</th></tr></thead>
  <tbody>${(t.compare || []).map((c) => `<tr><td>${esc(c.label)}</td><td>${num(c.finalMedian)}</td>
    <td>${num(c.finalLow)}–${num(c.finalHigh)}</td></tr>`).join('')}</tbody></table>
  <p><a class="button" href="#scenarios">Open scenarios</a>
  <a class="button secondary" href="#session">Consultation session with counselor</a></p>
  ${provenanceLine(state.provenance, state.now)}`;
  return viewShell(state, 'Teacher', 'Class trajectory against public benchmarks, levers ranked by evidence, scenarios compared with uncertainty shown.', body);
}

return {renderTeacher};
})();

const __m_src_ui_counselor_js = (() => {
// Counselor caseload: "worth a conversation" from observed data. NO scores,
// NO risk labels, NO ranking of children (spec §4, §5.3, §5.4).
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine, esc } = __m_src_ui_util_js;

function renderCounselor(state) {
  const c = state.counselor || {};
  const rows = (c.caseload || []).map((item) => `
    <div class="card">
      <h3>${esc(item.studentName)}</h3>
      <p class="small muted">Support tier ${esc(item.tier ?? '—')} (MTSS — a support the school
      provides, never a property of the child) · goal revisit ${esc(item.revisitDate || '—')}</p>
      <p><strong>Worth a conversation because (observed):</strong></p>
      <ul class="tight">${(item.reasons || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
      <p><a class="button" href="#session">Start guide-by-the-side session</a></p>
    </div>`).join('');
  const body = `
  <p class="party-names">${esc(c.name || 'Counselor')}</p>
  <div class="boundary"><strong>Guide by the side, not surveillance.</strong>
  This list is ordered for conversation, from observed changes only. There is no score,
  no risk label, and no ranking of children here — and there never will be in this app.
  You see your assigned caseload only (legitimate educational interest); access ends when
  the assignment ends. Counselor notes never enter this app.</div>
  <h2>Worth a conversation</h2>
  <div class="cards">${rows || '<p>No caseload loaded. Import the caseload CSV or load the synthetic demo.</p>'}</div>
  <h2>Between sessions</h2>
  <ul class="tight">
    <li>Whose agreed-goal revisit is due comes first — that is the list above.</li>
    <li>Tier 2 groups can form around a shared pattern (attendance, feedback uptake, course progress).</li>
    <li>Program effectiveness is assessed in aggregate — never as student labels.</li>
    <li>Teacher consultation is the same shared screen, with the teacher beside you:
    <a href="#session">open a session</a>. Nothing from a consultation flows to an administrator.</li>
  </ul>
  ${provenanceLine(state.provenance, state.now)}`;
  return viewShell(state, 'Counselor caseload',
    'A short list worth a conversation, each item showing the observed data behind it. No scores. No labels.', body);
}

return {renderCounselor};
})();

const __m_src_ui_session_js = (() => {
// Guide-by-the-side session (spec §5.4): one shared screen, large type, both
// parties named, NO hidden counselor panel — if the counselor can see it, the
// person beside them can see it. Plan approved by student/teacher before save;
// sharing consent-gated; counselor notes never entered (no notes field exists).
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine, esc, sliderRow } = __m_src_ui_util_js;
const { trajectoryChart } = __m_src_ui_chart_js;

function renderSession(state) {
  const s = state.session || {};
  const a = s.agreeNow || {};
  const approved = !!a.approvedByPartner;
  const consent = !!a.consentToShare;
  const body = `
  <p class="party-names">Together: ${esc(s.counselorName || 'Counselor')} (counselor, guide by the side)
  and ${esc(s.partnerName || 'Student')} (${esc(s.partnerRole || 'student')})</p>
  <div class="boundary"><strong>One shared screen.</strong> Everything on this page is visible to
  both of us — there is no separate counselor-only view during this session.
  Counselor notes are never entered into this app. What we agree below can be shared,
  only with consent, to people we name together; everything else stays in the room.</div>

  <h2>1. Where we are</h2>
  <ul class="tight">${(s.whereWeAre || []).map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
  ${trajectoryChart({ title: 'Where we are, and the uncertain path ahead', observed: s.trajectory,
    median: s.band?.median, low: s.band?.low, high: s.band?.high,
    caption: 'Class-level framing with uncertainty bands — never a forecast about this child.' })}
  ${provenanceLine(state.provenance, state.now)}

  <h2>2. What we agreed last time</h2>
  <p><strong>Goal:</strong> ${esc(s.lastGoal?.text || 'No previous goal.')}</p>
  <p><strong>How it went:</strong> ${esc(s.lastGoal?.howItWent || '—')}
  <span class="muted">(revisit: ${esc(s.lastGoal?.revisitDate || '—')})</span></p>

  <h2>3. What if…? Together</h2>
  ${(s.sliders || []).map(sliderRow).join('')}

  <h2>4. What we agree now</h2>
  <p>The ${esc(s.partnerRole || 'student')} picks the next goal, in words they have seen on this screen.</p>
  <label for="agree-goal">Agreed goal</label>
  <input type="text" id="agree-goal" data-field="goal" value="${esc(a.goal || '')}" autocomplete="off">
  <label for="agree-next">Next step</label>
  <input type="text" id="agree-next" data-field="nextStep" value="${esc(a.nextStep || '')}" autocomplete="off">
  <label for="agree-revisit">Date to revisit</label>
  <input type="date" id="agree-revisit" data-field="revisitDate" value="${esc(a.revisitDate || '')}">

  <label class="check"><input type="checkbox" id="agree-approved" data-field="approvedByPartner" ${approved ? 'checked' : ''}>
  <span>${esc(s.partnerName || 'The student/teacher')} has seen this plan on this screen and approves it.
  The plan cannot be saved before this approval.</span></label>

  <label class="check"><input type="checkbox" id="agree-consent" data-field="consentToShare" ${consent ? 'checked' : ''}>
  <span>Consent to share this agreed plan (only this plan — “here is what we agreed to try”)
  with the people named below. Default is: nothing is shared.</span></label>
  <label for="agree-share">Share only with (named people)</label>
  <input type="text" id="agree-share" data-field="shareWith" value="${esc(a.shareWith || '')}"
    ${consent ? '' : 'disabled'} autocomplete="off"
    placeholder="${consent ? 'e.g. a named teacher or parent' : 'Enable consent above first'}">

  <p><button type="button" data-action="save-plan" ${approved ? '' : 'disabled'}>
  Save agreed plan</button>
  <span class="small muted">${approved ? 'Approved on screen — ready to save locally.'
    : 'Waiting for approval on this shared screen before saving.'}</span></p>
  ${s.savedMessage ? `<p class="notice" role="status">${esc(s.savedMessage)}</p>` : ''}`;
  return viewShell(state, 'Guide-by-the-side session',
    'Counselor beside student or teacher, same data, same scenarios, same screen. Predict, run, compare, reflect — together.',
    body, 'session-large');
}

return {renderSession};
})();

const __m_src_ui_admin_js = (() => {
// Administrator view: suppressed aggregates + equity gaps from public data.
// Never named students, never check-in content (spec §4, §5.3).
// Small-cell suppression is enforced here in rendering, threshold default 10,
// even if a fixture/state object wrongly carries names or small values.
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, esc, num } = __m_src_ui_util_js;
const { renderAllSchoolDashboard, renderClassroomRegistry } = __m_src_ui_school_js;

const SUPPRESSION_THRESHOLD = 10;

/** Suppress groups below threshold: value removed, label kept generic-safe. */
function suppressForAdmin(groups, threshold = SUPPRESSION_THRESHOLD) {
  return (groups || []).map((g) => (typeof g.n === 'number' && g.n >= threshold)
    ? { label: g.label, n: g.n, value: g.value, suppressed: false }
    : { label: g.label, n: null, value: null, suppressed: true });
}

function groupTable(caption, groups) {
  const rows = suppressForAdmin(groups).map((g) => g.suppressed
    ? `<tr><td>${esc(g.label)}</td><td class="suppressed" colspan="2">Suppressed — group smaller than ${SUPPRESSION_THRESHOLD}; not displayed.</td></tr>`
    : `<tr><td>${esc(g.label)}</td><td>${num(g.n)}</td><td>${num(g.value)}</td></tr>`).join('');
  return `<table><caption>${esc(caption)}</caption>
  <thead><tr><th scope="col">Group</th><th scope="col">n</th><th scope="col">Value (0–100)</th></tr></thead>
  <tbody>${rows}</tbody></table>`;
}

function renderAdmin(state) {
  const a = state.admin || {};
  const body = `
  <div class="boundary"><strong>Aggregates for policy — the opposite of a caseload.</strong>
  This view never shows a named student and never shows counselor check-in content.
  Any group smaller than ${SUPPRESSION_THRESHOLD} is suppressed, always.
  Teacher wellbeing appears only if voluntarily shared, aggregated and suppressed — or not at all.
  If a district asks for flag lists or check-in access here, the answer is no; that boundary
  is part of Jorge's design.</div>
  ${renderAllSchoolDashboard(state)}
  ${renderClassroomRegistry(state)}
  <h2>School aggregates (suppressed)</h2>
  ${groupTable('Achievement by group, small cells suppressed', a.groups)}
  <h2>Equity gaps (public aggregates)</h2>
  <table><caption>Gaps from public aggregate data, with source and vintage — never from tagging children</caption>
  <thead><tr><th scope="col">Gap</th><th scope="col">Points</th><th scope="col">Source &amp; vintage</th></tr></thead>
  <tbody>${(a.equityGaps || []).map((g) => `<tr><td>${esc(g.label)}</td><td>${num(g.gap)}</td>
    <td class="small">${esc(g.source || '')} · vintage ${esc(g.vintage || '—')}</td></tr>`).join('')}</tbody></table>
  <h2>Climate &amp; collective efficacy (voluntary, aggregated)</h2>
  ${groupTable('Voluntary climate indicators, small cells suppressed', a.climate)}
  <h2>Policy scenarios</h2>
  <p>Explore tutoring, feedback professional development, or workload policy in
  <a href="#scenarios">Scenarios</a> — parameters only, no identifiable student data,
  uncertainty bands always on.</p>`;
  return viewShell(state, 'Administrator',
    'All-school dashboard aggregating every classroom, plus equity gaps and policy scenarios from aggregates. Suppression is architectural, not a setting.', body);
}

return {SUPPRESSION_THRESHOLD,suppressForAdmin,renderAdmin};
})();

const __m_src_ui_scenarios_js = (() => {
// Scenarios: SVG chart with uncertainty bands, branching from fitted state.
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine, esc, sliderRow, num } = __m_src_ui_util_js;
const { trajectoryChart } = __m_src_ui_chart_js;

function renderScenarios(state) {
  const s = state.scenarios || {};
  const body = `
  <div class="notice" role="note"><strong>Branched from the fitted state, not from September.</strong>
  ${esc(s.branchedFrom || '')}
  ${s.fit ? `Fit quality shown honestly: RMSE ${num(s.fit.rmse, 1)} over ${num(s.fit.n)} observed points.
  A model that won't show its misses doesn't get trusted with scenarios.` : ''}</div>
  ${trajectoryChart({ title: 'Scenario trajectory with uncertainty band', observed: s.observed,
    median: s.band?.median, low: s.band?.low, high: s.band?.high })}
  <h2>Change a behavior, a policy, a workload</h2>
  ${(s.sliders || []).map(sliderRow).join('')}
  <p><button type="button" data-action="run-scenario">Run scenario</button>
  <span class="small muted">${state.engineReady
    ? 'Runs the live engine from the fitted state; band from parameter ranges.'
    : 'Engine pending: the chart above is the labeled synthetic demo band until the engine module loads.'}</span></p>
  <h2>End-of-term compare (with uncertainty)</h2>
  <table><caption>Baseline vs. scenario — medians inside bands, never a promise</caption>
  <thead><tr><th scope="col">Run</th><th scope="col">Median</th><th scope="col">Band (low–high)</th></tr></thead>
  <tbody>
    <tr><td>Baseline (keep going as now)</td><td>${num(s.baselineFinal?.median)}</td>
      <td>${num(s.baselineFinal?.low)}–${num(s.baselineFinal?.high)}</td></tr>
    <tr><td>Scenario (sliders above)</td><td>${num(s.scenarioFinal?.median)}</td>
      <td>${num(s.scenarioFinal?.low)}–${num(s.scenarioFinal?.high)}</td></tr>
  </tbody></table>
  <p class="small muted">Scenario links carry parameters only — no identifiable student data by default.
  Old scenarios keep the model version they ran under.</p>
  ${provenanceLine(state.provenance, state.now)}`;
  return viewShell(state, 'Scenarios',
    'What-if runs against the live baseline: change a behavior, see the projected trajectory with uncertainty — never as a promise about a real child.', body);
}

return {renderScenarios};
})();

const __m_src_ui_facilitator_js = (() => {
// Facilitator mode: Jorge's predict–run–compare–reflect protocol (spec §5.4/§6).
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, esc, num } = __m_src_ui_util_js;
const { trajectoryChart } = __m_src_ui_chart_js;

function renderFacilitator(state) {
  const f = state.facilitator || {};
  const r = f.result;
  const compare = r ? `
  <h2>3. Compare</h2>
  <table><caption>Prediction vs. model run</caption>
  <thead><tr><th scope="col"></th><th scope="col">End of term (0–100)</th></tr></thead>
  <tbody>
    <tr><td>Your prediction</td><td>${num(r.prediction)}</td></tr>
    <tr><td>Model median (inside its band)</td><td>${num(r.median)} (band ${num(r.low)}–${num(r.high)})</td></tr>
    <tr><td>Difference</td><td>${num(Math.abs((r.median ?? 0) - (r.prediction ?? 0)))} points</td></tr>
  </tbody></table>
  ${trajectoryChart({ title: 'Facilitator run with uncertainty band', observed: state.scenarios?.observed,
    median: state.scenarios?.band?.median, low: state.scenarios?.band?.low, high: state.scenarios?.band?.high })}`
    : '<h2>3. Compare</h2><p>Run the model to compare it with your prediction.</p>';
  const body = `
  <ol class="tight">
    <li><strong>Predict</strong> before running — commit to a number.</li>
    <li><strong>Run</strong> the scenario.</li>
    <li><strong>Compare</strong> prediction with the band, not just the median.</li>
    <li><strong>Reflect</strong> together on what the model knows and does not know.</li>
  </ol>
  <h2>1. Predict</h2>
  <p>${esc(f.prompt || '')}</p>
  <label for="fac-prediction">Your prediction (0–100)</label>
  <input type="number" id="fac-prediction" data-field="prediction" min="0" max="100"
    value="${esc(f.prediction ?? '')}">
  <h2>2. Run</h2>
  <p><button type="button" data-action="facilitator-run">Run and compare</button>
  <span class="small muted">${state.engineReady ? 'Live engine run.' :
    'Engine pending: compare uses the labeled synthetic demo band until the engine loads.'}</span></p>
  ${compare}
  <h2>4. Reflect</h2>
  <ul class="tight">${(f.reflect || []).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
  <p class="small muted">This is Jorge's facilitator protocol from the 1995 steady-state
  comparison session, brought to live data — for groups, classes, and check-ins alike.</p>`;
  return viewShell(state, 'Facilitator: predict, run, compare, reflect',
    'Jorge’s session protocol, on live data. The prediction comes first — that is where the learning is.', body);
}

return {renderFacilitator};
})();

const __m_src_ui_mode1995_js = (() => {
// 1995 mode: Jorge's original model, verified against his published runs.
// Kept separate from the live model; the two never silently mix.
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, esc, num } = __m_src_ui_util_js;

function renderMode1995(state) {
  const m = state.mode1995 || {};
  const inputs = m.inputs || [];
  const verify = m.verify || [];
  const inputRows = inputs.length ? inputs.map((i) => `
    <tr><td><label for="in1995-${esc(i.id)}">${esc(i.label)}</label></td>
    <td><input type="number" id="in1995-${esc(i.id)}" data-input1995="${esc(i.id)}"
      min="${esc(i.min ?? '')}" max="${esc(i.max ?? '')}" step="any" value="${esc(i.value ?? i.steady ?? '')}"></td>
    <td>${esc(i.unit || '')}</td><td>${esc(i.steady ?? '—')}</td></tr>`).join('')
    : '<tr><td colspan="4">Engine pending — Jorge’s 18 Appendix F inputs load from the engine module (INPUTS_1995). They are not invented in the UI.</td></tr>';
  const verifyRows = verify.length ? verify.map((v) => `
    <tr><td>${esc(v.label)}</td><td>${num(v.expected, 1)}</td><td>${num(v.actual, 1)}</td>
    <td>${num(v.delta, 2)}</td><td class="${v.pass ? 'pass' : 'fail'}">${v.pass ? 'Pass' : 'Fail'}</td></tr>`).join('')
    : '<tr><td colspan="5">Engine pending — verification rows come from verify1995() against Jorge’s thirteen published runs. No results are fabricated here.</td></tr>';
  const body = `
  <div class="notice" role="note"><strong>Jorge's original artifact.</strong> ${esc(m.note || '')}
  Steady state: <strong>${num(m.steadyState)}%</strong>. Published anchors include respondent #6 at 53%
  (Tables 5–7, pp. 62–70). Equal weights and the other 1995 assumptions live here only;
  the live model parameterizes Jorge's structure from current research instead.</div>
  <h2>Jorge's 18 inputs (Appendix F)</h2>
  <table><caption>1995 model inputs, with Jorge's steady-state values</caption>
  <thead><tr><th scope="col">Input</th><th scope="col">Value</th><th scope="col">Unit</th><th scope="col">Steady state</th></tr></thead>
  <tbody>${inputRows}</tbody></table>
  <p><button type="button" data-action="run-1995" ${inputs.length ? '' : 'disabled'}>Run 1995 model</button>
  ${m.result ? `<span role="status">Final student achievement: <strong>${num(m.result, 1)}%</strong></span>` : ''}</p>
  <h2>Verify against Jorge's published runs</h2>
  <table><caption>Reproduction check — expected (published) vs. actual (this implementation)</caption>
  <thead><tr><th scope="col">Published run</th><th scope="col">Expected</th><th scope="col">Actual</th>
  <th scope="col">Delta</th><th scope="col">Result</th></tr></thead>
  <tbody>${verifyRows}</tbody></table>
  ${m.verify?.length ? '<p><button type="button" data-action="load-jorge-demo">Load Jorge demo data</button> '
    + '<button type="button" data-action="download-jorge-csv">Download Jorge demo data (CSV)</button></p>' : ''}
  <p class="small muted">8 of 13 published runs reproduce within ±3 points from the printed
  Appendix F equations; 5 do not, and steady state computes to 97.4 against the published 100.
  Expected values were not adjusted. Likely the version run in the 1995 sessions differed from
  the Appendix F printout — a finding for Jorge, shown here, not hidden. This mode is the
  regression test and the lineage. Credit: Jorge O. Nelson (1995).</p>`;
  return viewShell(state, '1995 mode — Jorge’s original model',
    'Reproduced from Appendix F and checked against the published runs. Separate from the live model, always.', body);
}

return {renderMode1995};
})();

const __m_src_ui_dataConnect_js = (() => {
// Data & connect: CSV import UI, connector status incl. OAuth connect buttons,
// export/delete all, provenance + staleness (spec §3, §4, §5.5).
// Jorge O. Nelson, author and owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell, provenanceLine, esc, stalenessDays } = __m_src_ui_util_js;

const KINDS = [
  ['grades', 'Grades'], ['assignments', 'Assignments'], ['attendance', 'Attendance'],
  ['roster', 'Roster'], ['caseload', 'Counselor caseload'],
];

function connectorCard(c, now) {
  const days = c.lastSync ? stalenessDays(c.lastSync, now) : null;
  const sync = c.lastSync
    ? `Last sync ${esc(c.lastSync.slice(0, 10))} (${days} day${days === 1 ? '' : 's'} old${days > 30 ? ' — <strong>stale</strong>' : ''})`
    : 'Never synced';
  const button = c.kind === 'oauth'
    ? `<button type="button" data-action="oauth-connect" data-connector="${esc(c.id)}">Connect with OAuth</button>`
    : `<button type="button" class="secondary" data-action="connector-refresh" data-connector="${esc(c.id)}">Check / refresh</button>`;
  return `<div class="card"><h3>${esc(c.name)}</h3>
    <p>${esc(c.detail || '')}</p>
    <p class="small">Status: <span class="${c.status === 'connected' ? 'status-ok' : 'status-off'}">${esc(c.status)}</span>
    · Source: ${esc(c.source || '—')} · ${sync}</p>
    <p>${button}</p>
    <p class="small muted">Before connecting, read the <a href="#privacy">plain-language privacy notice</a>:
    what is pulled, where it lives, who can see it, how to disconnect and delete.</p></div>`;
}

function renderDataConnect(state) {
  const body = `
  <div class="notice" role="note"><strong>Local-first.</strong> Imported and connected data lives on this device
  (or storage you control). No project server holds student records. Nothing leaves the device
  during CSV import. Offline, the dashboard, caseload, session, and simulation keep working
  from local data.</div>
  <p><button type="button" data-action="load-demo">Load synthetic demo dataset</button>
  <span class="small muted">Invented data, labeled on every screen — for trying the app safely.</span></p>

  <h2>Import a CSV (works with every SIS/LMS export)</h2>
  <p>Templates live in <code>templates/</code>. Column mapping and a validation report
  follow the import; errors are shown, never silently swallowed.</p>
  <label for="csv-kind">What kind of file?</label>
  <select id="csv-kind" data-field="csvKind">
    ${KINDS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}
  </select>
  <label for="csv-file">CSV file from your device</label>
  <input type="file" id="csv-file" accept=".csv,text/csv">
  <label for="csv-text">…or paste CSV text</label>
  <textarea id="csv-text" data-field="csvText" rows="6" placeholder="Paste CSV rows here (they stay on this device)"></textarea>
  <p><button type="button" data-action="import-csv">Import CSV</button></p>
  ${state.importReport ? `<div class="notice" role="status">${esc(state.importReport)}</div>` : ''}

  <h2>Connectors</h2>
  <p>Public data needs nobody's permission. Your own records connect by you, per role.
  Institutional feeds (OneRoster, Ed-Fi, caseload assignment) run under written agreement.
  Staleness is shown on every source.</p>
  <div class="cards">${(state.connectors || []).map((c) => connectorCard(c, state.now)).join('')}</div>

  <h2>Your data: export or delete everything</h2>
  <p>One tap each, locally verifiable. Export includes provenance. Delete removes the local
  store from this device.</p>
  <p><button type="button" data-action="export-all">Export all my data (JSON)</button>
  <button type="button" class="danger" data-action="delete-all">Delete all my data</button></p>
  ${state.dataMessage ? `<div class="notice" role="status">${esc(state.dataMessage)}</div>` : ''}

  <h2>Current dataset provenance</h2>
  ${provenanceLine(state.provenance, state.now)}`;
  return viewShell(state, 'Data & connect',
    'CSV first, then your LMS, with public benchmarks for context. Provenance and staleness always shown.', body);
}

return {renderDataConnect};
})();

const __m_src_ui_privacy_js = (() => {
// Plain-language privacy notice (spec §4). Jorge O. Nelson, author/owner; Jan Anders Nelson, Partner Development Manager.
const { viewShell } = __m_src_ui_util_js;

function renderPrivacy(state) {
  const body = `
  <p class="lede">Short version: your data stays with you. This app does not sell data,
  does not advertise, and never trains models on student records.</p>

  <h2>Where data lives</h2>
  <p>On your device, or in storage you or your district control. No project server holds
  student records. Scenario links carry parameters only, not identifiable student data.
  The app works offline from local data.</p>

  <h2>Who can see what</h2>
  <ul class="tight">
    <li><strong>Student:</strong> their own data only. No peer comparison by default.</li>
    <li><strong>Teacher:</strong> their own rosters. Their workload and wellbeing check-ins
    belong to them — never an administrator surveillance feed.</li>
    <li><strong>Counselor:</strong> their assigned caseload only, on the same
    legitimate-educational-interest basis schools already use. Access ends when the
    assignment ends.</li>
    <li><strong>Administrator:</strong> aggregates with small groups suppressed
    (nothing under 10 is ever displayed). Never a named student. Never check-in content.</li>
  </ul>

  <h2>Counselor boundaries (design, not settings)</h2>
  <ul class="tight">
    <li>Counselor session notes never enter this app — not typed, not synced, not summarized.</li>
    <li>A check-in records only what was agreed on the shared screen: goal, next step, revisit date.</li>
    <li>What a teacher or parent sees is that agreed plan, shared only with consent, to named people.
    The default is that nothing is shared.</li>
    <li>No flag lists, no risk scores, no prediction labels on children. Uncertainty bands always on.</li>
  </ul>

  <h2>Before you connect anything</h2>
  <p>Each connector says what it pulls, where it lives, who can see it, and how to disconnect.
  Public benchmarks (NAEP, Urban Institute, Washington OSPI, CRDC) are cached with their
  retrieval date and vintage, and staleness is shown on screen.</p>

  <h2>Export and delete</h2>
  <p>One tap to export everything (with provenance), one tap to delete everything from this
  device, on the <a href="#data">Data &amp; connect</a> page.</p>

  <h2>The legal frame, plainly</h2>
  <p>FERPA: education records reach a vendor without parental consent only under the
  school-official exception, under the school's direct control, with no redisclosure.
  Local-first design keeps individual users out of that chain; any district deployment
  signs a data-privacy agreement first. COPPA: under-13 use runs through a school or
  parent, never direct-to-child signup. This posture is recommended to Jorge as
  non-negotiable; the call is his.</p>

  <h2>Demo data</h2>
  <p>The synthetic demo dataset is invented and labeled on every screen. It contains no
  real student, teacher, or counselor records.</p>`;
  return viewShell(state, 'Privacy notice', 'Plain language, before any connection — so a counselor can answer a parent’s question without calling IT.', body);
}

return {renderPrivacy};
})();

const __engine = {...__m_src_engine_parameters_js, ...__m_src_engine_live_js,
  ...__m_src_engine_model1995_js, ...__m_src_engine_analysis_js};
const VIEWS = [
  {id:'home',label:'Home & history',render:__m_src_ui_home_js.renderHome},
  {id:'dashboard',label:'Dashboard',render:__m_src_ui_dashboard_js.renderDashboard},
  {id:'wizard',label:'Interview wizard',render:__m_src_ui_wizard_js.renderWizard},
  {id:'student',label:'Student',render:__m_src_ui_student_js.renderStudent},
  {id:'teacher',label:'Teacher',render:__m_src_ui_teacher_js.renderTeacher},
  {id:'counselor',label:'Counselor caseload',render:__m_src_ui_counselor_js.renderCounselor},
  {id:'session',label:'Guide-by-the-side session',render:__m_src_ui_session_js.renderSession},
  {id:'admin',label:'Administrator',render:__m_src_ui_admin_js.renderAdmin},
  {id:'scenarios',label:'Scenarios',render:__m_src_ui_scenarios_js.renderScenarios},
  {id:'facilitator',label:'Facilitator',render:__m_src_ui_facilitator_js.renderFacilitator},
  {id:'mode1995',label:'1995 mode',render:__m_src_ui_mode1995_js.renderMode1995},
  {id:'data',label:'Data & connect',render:__m_src_ui_dataConnect_js.renderDataConnect},
  {id:'student-teacher',label:'Student teacher',render:__m_src_ui_studentTeacher_js.renderStudentTeacher},
  {id:'diep',label:'DIEP output',render:__m_src_ui_diep_js.renderDiep},
  {id:'privacy',label:'Privacy',render:__m_src_ui_privacy_js.renderPrivacy},
];
const defaultState = __m_src_ui_demo_js.defaultState;
const metricsFromRecords = __m_src_ui_gauges_js.metricsFromRecords;
const metricsFromLiveBand = __m_src_ui_gauges_js.metricsFromLiveBand;
const WIZARD_ROLES = __m_src_ui_wizard_js.WIZARD_ROLES;
const wizardQuestions = __m_src_ui_wizard_js.wizardQuestions;
const wizardInputValue = __m_src_ui_wizard_js.wizardInputValue;
const defaultWizardState = __m_src_ui_wizard_js.defaultWizardState;
const jorgeDemoState = __m_src_ui_demo_js.jorgeDemoState;
const buildDiep = __m_src_ui_diep_js.buildDiep;
const diepHtml = __m_src_ui_diep_js.diepHtml;
const __modules = {
  '../src/engine/index.js': __engine,
  '../src/data/store.js': __m_src_data_store_js,
  '../src/data/csv.js': __m_src_data_csv_js,
  '../src/connectors/googleClassroom.js': __m_src_connectors_googleClassroom_js,
  '../src/connectors/canvas.js': __m_src_connectors_canvas_js,
  '../src/connectors/naep.js': __m_src_connectors_naep_js,
  '../src/connectors/urban.js': __m_src_connectors_urban_js,
  '../src/connectors/ospi.js': __m_src_connectors_ospi_js,
  '../src/connectors/crdc.js': __m_src_connectors_crdc_js,
  '../src/connectors/oneroster.js': __m_src_connectors_oneroster_js,
  '../src/connectors/edfi.js': __m_src_connectors_edfi_js,
};

(async () => {
// Browser entry — Guidepost (working name, pending Jorge), Jorge O. Nelson author and owner.
// Author and owner: Jorge O. Nelson. Jan Anders Nelson, Partner Development Manager.
// Offline-capable: no CDN, no external fonts. Engine/data/connectors are
// imported per INTERFACES.md contract via dynamic import with graceful
// fallback, so the UI runs (labeled synthetic demo) even before those
// modules land, and uses them automatically when present.


const { languagePicker, translateHtml, translateString, matchLocale, localeOf } = __m_src_i18n_js;
const { TRANSLATIONS } = __m_src_locales_js;
const { addClassroom, updateClassroom, archiveClassroom, classroomsToCsv, classroomsFromCsv } = __m_src_classrooms_js;
const { demoSchoolClassrooms } = __m_src_ui_school_js;


let state = defaultState();
state.wizard = defaultWizardState();
try {
  const saved = JSON.parse(localStorage.getItem('guidepost-wizard') || 'null');
  if (saved && WIZARD_ROLES[saved.role]) state.wizard = { ...defaultWizardState(), ...saved };
} catch { /* local only; ignore */ }
try {
  const savedSchool = JSON.parse(localStorage.getItem('guidepost-school') || 'null');
  if (savedSchool?.classrooms) state.school = { ...state.school, ...savedSchool, editingId: null };
} catch { /* local only; ignore */ }
try {
  const savedSt = JSON.parse(localStorage.getItem('guidepost-student-teacher') || 'null');
  if (savedSt?.assumptions) state.studentTeacher = { ...state.studentTeacher, ...savedSt };
  const savedDiep = JSON.parse(localStorage.getItem('guidepost-diep') || 'null');
  if (savedDiep?.role) state.diep = { ...state.diep, role: savedDiep.role };
} catch { /* local only; ignore */ }
let locale = 'en-US';
try { locale = localStorage.getItem('guidepost-locale') || matchLocale(navigator.language); } catch { locale = matchLocale(navigator.language); }
const t = (x) => translateString(x, locale);
async function ensureLocale(code) {
  if (!code || code.startsWith('en') || TRANSLATIONS[code]) return;
  try {
    const r = await fetch('assets/locales/' + encodeURIComponent(code) + '.json');
    if (r.ok) TRANSLATIONS[code] = await r.json();
  } catch { /* offline or missing: English stays, honestly */ }
}
window.__gpEnsureLocale = ensureLocale;

function applyLocale() {
  const loc = localeOf(locale);
  document.documentElement.lang = locale;
  document.documentElement.dir = loc.dir;
  const picker = document.getElementById('lang-picker');
  if (picker) picker.innerHTML = languagePicker(locale, TRANSLATIONS[locale] || {});
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!el.dataset.en) el.dataset.en = el.textContent;
    el.textContent = t(el.dataset.en);
  });
  const skip = document.querySelector('.skip-link');
  if (skip) skip.textContent = t('Skip to main content');
}
let engine = null;
const appEl = document.getElementById('app');
const statusEl = document.getElementById('engine-status');

const seriesOf = (run, key = 'achievement') =>
  (run?.days || []).map((d) => ({ day: d.day, value: d[key] })).filter((d) => Number.isFinite(d.value));

async function tryImport(path) { return __modules[path] || null; }

async function loadEngine() {
  engine = await tryImport('../src/engine/index.js');
  if (!engine) {
    state.engineReady = false;
    state.engineStatus = 'Simulation engine module not present yet — showing labeled synthetic demo bands. '
      + 'Views are coded to the INTERFACES.md contract and will use the engine when it lands.';
    statusEl.textContent = state.engineStatus;
    return;
  }
  try {
    state.engineReady = true;
    const inputs = engine.defaultInputs ? engine.defaultInputs() : {};
    state.liveInputs = inputs;
    if (engine.runLiveBand) {
      const band = engine.runLiveBand({ inputs, days: 180 });
      const b = { median: seriesOf(band.median), low: seriesOf(band.low), high: seriesOf(band.high) };
      if (b.median.length) { state.scenarios.band = b; state.teacher.band = b; }
      const last = (s) => s[s.length - 1]?.value;
      state.scenarios.scenarioFinal = { median: last(b.median), low: last(b.low), high: last(b.high) };
      if (!state.jorgeDemo?.loaded) {
        state.metrics = { ...(state.metrics || {}),
          ...metricsFromLiveBand(band, inputs, 'Live model, default inputs (demo until data connected)') };
      }
    }
    if (engine.leverRanking) {
      const levers = engine.leverRanking(inputs);
      if (Array.isArray(levers) && levers.length) state.teacher.levers = levers;
    }
    if (Array.isArray(engine.INPUTS_1995)) {
      state.mode1995.inputs = engine.INPUTS_1995.map((i) => ({ ...i, value: i.steady }));
    }
    if (engine.STEADY_STATE_1995) {
      state.mode1995.steadyState = engine.STEADY_STATE_1995.studentAchievement
        ?? engine.STEADY_STATE_1995.achievement ?? state.mode1995.steadyState;
    }
    if (engine.verify1995) state.mode1995.verify = engine.verify1995();
    state.engineStatus = 'Simulation engine loaded (live model + Jorge’s 1995 mode). Demo data still synthetic and labeled.';
  } catch (err) {
    state.engineReady = false;
    state.engineStatus = `Engine present but failed to initialize (${err.message}); demo bands shown, labeled synthetic.`;
  }
  statusEl.textContent = state.engineStatus;
}

function currentViewId() {
  const id = location.hash.replace('#', '');
  return VIEWS.some((v) => v.id === id) ? id : 'home';
}

function render(focusMain = false) {
  const view = VIEWS.find((v) => v.id === currentViewId());
  appEl.innerHTML = translateHtml(view.render(state), locale);
  applyLocale();
  document.title = `${view.label} — Guidepost · Jorge O. Nelson`;
  document.querySelectorAll('#nav a').forEach((a) => {
    if (a.getAttribute('href') === `#${view.id}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (focusMain) document.getElementById('main').focus({ preventScroll: true });
}

function findSlider(id) {
  for (const group of [state.student.sliders, state.session.sliders, state.scenarios.sliders]) {
    const s = (group || []).find((x) => x.id === id);
    if (s) return s;
  }
  return null;
}

function syncSlidersFromInputs() {
  const i = state.liveInputs || {};
  const set = (id, v) => { const s = findSlider(id); if (s && Number.isFinite(v)) s.value = v; };
  if (Number.isFinite(i.feedbackQuality)) set('sc-feedback', Math.round(i.feedbackQuality * 100));
  if (Number.isFinite(i.waitTimeSec)) set('sc-wait', i.waitTimeSec);
  if (Number.isFinite(i.aiGuidedUse)) set('sc-ai-guided', Math.round(i.aiGuidedUse * 100));
  if (Number.isFinite(i.aiReliance)) set('sc-ai-reliance', Math.round(i.aiReliance * 100));
  if (Number.isFinite(i.workloadHours)) set('sc-workload', i.workloadHours);
  if (Number.isFinite(i.feedbackUptake)) { set('student-revise', Math.round(i.feedbackUptake * 100)); set('session-revise', Math.round(i.feedbackUptake * 100)); }
  if (Number.isFinite(i.attendanceRate)) { set('student-attendance', Math.round(i.attendanceRate * 100)); set('session-attendance', Math.round(i.attendanceRate * 100)); }
}
function runLiveFromInputs(source) {
  if (!engine?.runLiveBand) return false;
  const inputs = { ...(engine.defaultInputs?.() || {}), ...(state.liveInputs || {}) };
  state.liveInputs = inputs;
  const band = engine.runLiveBand({ inputs, days: 180 });
  const b = { median: seriesOf(band.median), low: seriesOf(band.low), high: seriesOf(band.high) };
  state.scenarios.band = b; state.teacher.band = b;
  const last = (x) => x[x.length - 1]?.value;
  state.scenarios.scenarioFinal = { median: last(b.median), low: last(b.low), high: last(b.high) };
  const prior = state.metrics || {};
  const fresh = metricsFromLiveBand(band, inputs, source);
  for (const [k, v] of Object.entries(fresh)) {
    if (prior[k]?.value !== undefined && v.prior === undefined) v.prior = prior[k].value;
  }
  state.metrics = { ...prior, ...fresh };
  syncSlidersFromInputs();
  return true;
}
function saveSchool() {
  try { localStorage.setItem('guidepost-school', JSON.stringify({
    classrooms: state.school?.classrooms || [], goals: state.school?.goals || {} })); } catch { /* local only */ }
}
function saveWizard() {
  try { localStorage.setItem('guidepost-wizard', JSON.stringify(state.wizard)); } catch { /* local only */ }
}

document.addEventListener('change', async (e) => {
  if (e.target.id !== 'lang-select') return;
  locale = e.target.value;
  try { localStorage.setItem('guidepost-locale', locale); } catch { /* local only */ }
  await ensureLocale(locale);
  render();
  document.getElementById('lang-select')?.focus();
});
appEl.addEventListener('input', (e) => {
  const wizardId = e.target.dataset?.wizardAnswer;
  if (wizardId) {
    const q = wizardQuestions(state.wizard.role).find((x) => x.id === wizardId);
    const v = Number(e.target.value);
    state.wizard.answers[wizardId] = v;
    state.wizard.applied = false;
    const text = `${v}${q?.unit || ''}`;
    const out = document.getElementById('wizard-out'); if (out) out.textContent = text;
    const after = document.getElementById('wizard-after'); if (after) after.textContent = text;
    saveWizard();
    return;
  }
  const sliderId = e.target.dataset?.slider;
  if (sliderId) {
    const s = findSlider(sliderId);
    if (s) s.value = Number(e.target.value);
    const out = document.getElementById(`out-${sliderId}`);
    if (out) out.textContent = `${e.target.value}${s?.unit || ''}`;
    return;
  }
  const field = e.target.dataset?.field;
  if (!field) return;
  const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  if (['goal', 'nextStep', 'revisitDate', 'approvedByPartner', 'consentToShare', 'shareWith'].includes(field)) {
    state.session.agreeNow[field] = val;
    if (field === 'approvedByPartner' || field === 'consentToShare') render(); // enable/disable controls
  } else if (field === 'prediction') state.facilitator.prediction = val;
  else if (field === 'csvKind') state.csvKind = val;
  else if (field === 'csvText') state.csvText = val;
});

appEl.addEventListener('change', (e) => {
  const stCheck = e.target.dataset?.stCheck;
  if (stCheck !== undefined && state.studentTeacher?.conference?.[Number(stCheck)]) {
    state.studentTeacher.conference[Number(stCheck)].done = e.target.checked;
    try { localStorage.setItem('guidepost-student-teacher',
      JSON.stringify(state.studentTeacher)); } catch { /* local only */ }
    return;
  }
  const sliderId = e.target.dataset?.slider;
  if (!sliderId) return;
  const v = Number(e.target.value);
  state.liveInputs = { ...(engine?.defaultInputs?.() || {}), ...(state.liveInputs || {}) };
  if (sliderId === 'sc-feedback') state.liveInputs.feedbackQuality = v / 100;
  else if (sliderId === 'sc-wait') state.liveInputs.waitTimeSec = v;
  else if (sliderId === 'sc-workload') state.liveInputs.workloadHours = v;
  else if (sliderId === 'sc-ai-guided') state.liveInputs.aiGuidedUse = v / 100;
  else if (sliderId === 'sc-ai-reliance') state.liveInputs.aiReliance = v / 100;
  else if (sliderId === 'student-revise' || sliderId === 'session-revise') state.liveInputs.feedbackUptake = v / 100;
  else if (sliderId === 'student-attendance' || sliderId === 'session-attendance') state.liveInputs.attendanceRate = v / 100;
  else return;
  if (runLiveFromInputs('Live model after slider move')) render();
});

appEl.addEventListener('click', async (e) => {
  const action = e.target.dataset?.action;
  if (!action) return;
  if (action.startsWith('diep-') || action.startsWith('st-')) {
    const saveSt = () => { try { localStorage.setItem('guidepost-student-teacher',
      JSON.stringify(state.studentTeacher)); } catch { /* local only */ } };
    const download = (name, text, type) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], { type }));
      a.download = name; a.click(); URL.revokeObjectURL(a.href);
    };
    if (action === 'st-lock' || action === 'st-unlock') {
      state.studentTeacher.locked = action === 'st-lock';
      if (action === 'st-lock') state.studentTeacher.lockedAt = 'today (this device)';
      state.studentTeacher.message = action === 'st-lock'
        ? 'Baseline and assumptions locked on this device. Amendments are new dated rows.'
        : 'Unlocked to add an amendment. The original locked prediction stays visible.';
      saveSt(); render(); return;
    }
    const role = state.diep?.role || 'student';
    if (action === 'diep-role') {
      state.diep = { role: e.target.dataset.role || 'student', message: '' };
      try { localStorage.setItem('guidepost-diep', JSON.stringify({ role: state.diep.role })); } catch { /* local only */ }
    } else if (action === 'diep-download-html') {
      download(`guidepost-diep-${role}.html`, diepHtml(state, role), 'text/html');
      state.diep.message = 'DIEP HTML downloaded from this device. Nothing was sent anywhere.';
    } else if (action === 'diep-download-json') {
      download(`guidepost-diep-${role}.json`,
        JSON.stringify(buildDiep(state, role), null, 2), 'application/json');
      state.diep.message = 'DIEP JSON downloaded from this device. Nothing was sent anywhere.';
    } else if (action === 'diep-print') {
      const w = window.open('', '_blank');
      if (w) { w.document.write(diepHtml(state, role)); w.document.close(); w.focus(); w.print(); }
      else download(`guidepost-diep-${role}.html`, diepHtml(state, role), 'text/html');
      state.diep.message = 'DIEP opened for printing. Nothing was sent anywhere.';
    }
    render(); return;
  }
  if (action.startsWith('wizard-')) {
    const w = state.wizard || (state.wizard = defaultWizardState());
    const questions = wizardQuestions(w.role);
    if (action === 'wizard-start') {
      state.wizard = { ...defaultWizardState(), role: e.target.dataset.role };
    } else if (action === 'wizard-next') {
      const q = questions[w.step];
      if (q && w.answers[q.id] === undefined) {
        const el = document.getElementById('wizard-slider');
        if (el) w.answers[q.id] = Number(el.value);
      }
      w.step = Math.min(questions.length, w.step + 1);
    } else if (action === 'wizard-skip') {
      const q = questions[w.step];
      if (q) delete w.answers[q.id];
      w.step = Math.min(questions.length, w.step + 1);
    } else if (action === 'wizard-back') {
      if (w.step === 0) state.wizard = { ...defaultWizardState(), message: 'Interview paused. Answers resettable any time.' };
      else w.step -= 1;
    } else if (action === 'wizard-reset') {
      state.wizard = { ...defaultWizardState(), message: 'Interview reset. Answers cleared from this device.' };
      try { localStorage.removeItem('guidepost-wizard'); } catch { /* local only */ }
      render(); return;
    } else if (action === 'wizard-export') {
      const payload = { author: 'Jorge O. Nelson', product: 'Guidepost (working name, pending Jorge)',
        exportedAt: new Date().toISOString(), role: w.role, answers: w.answers,
        questions: questions.map((q) => ({ id: q.id, prompt: q.prompt, unit: q.unit, answer: w.answers[q.id] ?? null })),
        metrics: state.metrics || {}, provenance: state.provenance,
        note: 'Wizard answers stayed local until this export by the owner. Demo data is labeled synthetic/Jorge demo.' };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `guidepost-wizard-${w.role || 'answers'}.json`; a.click();
      URL.revokeObjectURL(a.href);
      w.message = 'Wizard answers exported from this device.';
    } else if (action === 'wizard-apply') {
      if (!engine) await loadEngine();
      state.liveInputs = { ...(engine?.defaultInputs?.() || {}), ...(state.liveInputs || {}) };
      for (const q of questions) {
        if (w.answers[q.id] !== undefined) state.liveInputs[q.input] = wizardInputValue(q, w.answers[q.id]);
      }
      for (const q of questions) {
        if (q.schoolGoal && w.answers[q.id] !== undefined) {
          state.school = state.school || { classrooms: [], goals: {} };
          state.school.goals = { ...(state.school.goals || {}), [q.schoolGoal]: w.answers[q.id] };
        }
      }
      saveSchool();
      const ok = runLiveFromInputs(`Interview wizard (${WIZARD_ROLES[w.role]?.label || w.role}) applied to live model`);
      w.applied = true;
      w.message = ok ? 'Applied: sliders, success gauges, and scenarios updated.'
        : 'Answers saved locally; engine unavailable, gauges update when it loads.';
      state.provenance = { source: `Interview wizard answers (${w.role}), local only`, retrievedAt: new Date().toISOString() };
    }
    saveWizard(); render(); return;
  }
  if (action.startsWith('classroom-')) {
    state.school = state.school || { classrooms: [], goals: {}, editingId: null, message: '' };
    const rooms = state.school.classrooms || [];
    if (action === 'classroom-edit') {
      state.school.editingId = e.target.dataset.roomKey;
      state.school.message = 'Editing classroom. Save changes when ready.';
    } else if (action === 'classroom-cancel-edit') {
      state.school.editingId = null; state.school.message = 'Editing cancelled.';
    } else if (action === 'classroom-archive') {
      const c = rooms.find((x) => x.id === e.target.dataset.roomKey);
      const r = archiveClassroom(rooms, e.target.dataset.roomKey, !c?.archived);
      state.school.classrooms = r.classrooms;
      state.school.message = r.errors.length ? r.errors.join(' ')
        : `${c?.subject || 'Classroom'} ${c?.archived ? 'restored' : 'archived'}. All-school dashboard updated.`;
      saveSchool();
    } else if (action === 'classroom-save') {
      e.preventDefault();
      const val = (name) => document.querySelector(`[data-classroom-field="${name}"]`)?.value?.trim() || '';
      const metrics = {};
      for (const id of ['achievement','engagement','metacognition','feedback','questioning','seatwork','wellbeing','attendance','counselor','ai','equity']) {
        const v = val(`metric-${id}`);
        if (v !== '') metrics[id] = { value: Number(v), source: 'Classroom registry entry (local only)' };
      }
      const input = { subject: val('subject'), room: val('room'), gradeLevel: val('gradeLevel'),
        level: val('level'), teacherName: val('teacherName'), period: val('period'),
        schoolYear: val('schoolYear'), term: val('term'),
        enrollment: val('enrollment') === '' ? null : Number(val('enrollment')),
        tags: val('tags'), metrics, source: 'Classroom registry (local only)',
        updatedAt: new Date().toISOString() };
      const editingId = state.school.editingId;
      const r = editingId ? updateClassroom(rooms, editingId, input) : addClassroom(rooms, input);
      if (r.errors.length) state.school.message = r.errors.join(' ');
      else {
        state.school.classrooms = r.classrooms; state.school.editingId = null;
        state.school.message = `${input.subject} classroom ${editingId ? 'updated' : 'added'}. All-school dashboard updated.`;
        saveSchool();
      }
    } else if (action === 'classroom-load-demo') {
      state.school.classrooms = demoSchoolClassrooms(Boolean(state.jorgeDemo?.loaded));
      state.school.editingId = null;
      state.school.message = 'Demo school loaded: labeled demo classrooms, not real students.';
      saveSchool();
    } else if (action === 'classroom-export-csv') {
      const blob = new Blob([classroomsToCsv(rooms)], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'guidepost-classrooms.csv'; a.click();
      URL.revokeObjectURL(a.href);
      state.school.message = 'Classrooms CSV exported from this device.';
    } else if (action === 'classroom-import-csv') {
      const file = document.getElementById('classroom-csv-file')?.files?.[0];
      const text = file ? await file.text()
        : (document.getElementById('classroom-csv-text')?.value || '');
      if (!text.trim()) state.school.message = 'No classrooms CSV chosen or pasted yet.';
      else {
        const r = classroomsFromCsv(text);
        state.school.classrooms = r.classrooms; state.school.editingId = null;
        state.school.message = `Imported ${r.classrooms.length} classroom(s) locally.`
          + (r.errors.length ? ` ${r.errors.length} error(s): ${r.errors.slice(0, 3).join('; ')}` : ' No errors.');
        saveSchool();
      }
    }
    render(); return;
  }
  if (action === 'load-demo') {
    const keep = { engineReady: state.engineReady, engineStatus: state.engineStatus, mode1995: state.mode1995, wizard: state.wizard, liveInputs: state.liveInputs, school: state.school, studentTeacher: state.studentTeacher, diep: state.diep };
    state = { ...defaultState(), ...keep };
    if (engine) await loadEngine();
    render();
  }
  if (action === 'load-jorge-demo') {
    if (!engine) await loadEngine();
    if (engine) {
      const keepWizard = state.wizard; const keepSchool = state.school; state = jorgeDemoState(defaultState(), engine); state.wizard = keepWizard; if (keepSchool?.classrooms?.length && !keepSchool.classrooms[0]?.id?.startsWith('demo-')) state.school = keepSchool;
      state.engineReady = true;
      state.engineStatus = 'Jorge demo data loaded — generated from Jorge O. Nelson’s 1995 model, not real students.';
      statusEl.textContent = state.engineStatus;
    }
    render();
  }
  if (action === 'download-jorge-csv' && state.jorgeDemo?.csv) {
    const blob = new Blob([state.jorgeDemo.csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'guidepost-jorge-demo-data.csv'; a.click();
    URL.revokeObjectURL(a.href);
  }
  if (action === 'save-plan') {
    const a = state.session.agreeNow;
    if (!a.approvedByPartner) return; // approval gate, enforced in UI and here
    const plan = {
      id: `goal-${Date.now()}`, kind: 'goal', studentId: state.session.partnerName, counselorId: state.session.counselorName,
      text: a.goal, nextStep: a.nextStep, revisitDate: a.revisitDate,
      agreedAt: new Date().toISOString(),
      sharedWith: a.consentToShare ? a.shareWith.split(',').map((s) => s.trim()).filter(Boolean) : [],
      consent: !!a.consentToShare, source: state.demo ? 'synthetic-demo-session' : 'guide-by-the-side-session',
      retrievedAt: new Date().toISOString(),
    };
    const dataMod = await tryImport('../src/data/store.js');
    let where = 'this device (local storage)';
    try {
      if (dataMod?.createStore) { const store = dataMod.createStore(); store.put?.(plan); where = 'the local data store'; }
      else { try { localStorage.setItem('tbs-agreed-plan', JSON.stringify(plan)); } catch { where = 'memory only (storage blocked in this viewer)'; } }
    } catch { try { localStorage.setItem('tbs-agreed-plan', JSON.stringify(plan)); } catch { where = 'memory only (storage blocked in this viewer)'; } }
    state.session.savedMessage = `Agreed plan saved to ${where}. `
      + (plan.consent && plan.sharedWith.length
        ? `Sharing consented to: ${plan.sharedWith.join(', ')}.`
        : 'Not shared with anyone (default).');
    render();
  }
  if (action === 'run-scenario' && engine?.runLiveBand) {
    const inputs = { ...(state.liveInputs || engine.defaultInputs?.() || {}) };
    const get = (id) => findSlider(id)?.value;
    if (get('sc-feedback') != null) inputs.feedbackQuality = get('sc-feedback') / 100;
    if (get('sc-wait') != null) inputs.waitTimeSec = get('sc-wait');
    if (get('sc-ai-guided') != null) inputs.aiGuidedUse = get('sc-ai-guided') / 100;
    if (get('sc-ai-reliance') != null) inputs.aiReliance = get('sc-ai-reliance') / 100;
    if (get('sc-workload') != null) inputs.workloadHours = get('sc-workload');
    state.liveInputs = inputs;
    runLiveFromInputs('Live model scenario run');
    render();
  }
  if (action === 'facilitator-run') {
    const prediction = Number(state.facilitator.prediction);
    const band = state.scenarios.band;
    const last = (s) => s?.[s.length - 1]?.value;
    state.facilitator.result = {
      prediction: Number.isFinite(prediction) ? prediction : 0,
      median: last(band.median), low: last(band.low), high: last(band.high),
    };
    render();
  }
  if (action === 'run-1995' && engine?.run1995) {
    const inputs = {};
    document.querySelectorAll('[data-input1995]').forEach((el) => { inputs[el.dataset.input1995] = Number(el.value); });
    const run = engine.run1995({ inputs, days: 180 });
    state.mode1995.result = run.final?.studentAchievement ?? run.final?.achievement
      ?? run.days?.[run.days.length - 1]?.studentAchievement;
    render();
  }
  if (action === 'import-csv') {
    const kind = state.csvKind || document.getElementById('csv-kind')?.value || 'grades';
    const file = document.getElementById('csv-file')?.files?.[0];
    const text = file ? await file.text() : (state.csvText || document.getElementById('csv-text')?.value || '');
    if (!text.trim()) { state.importReport = 'No CSV chosen or pasted yet.'; render(); return; }
    const csvMod = await tryImport('../src/data/csv.js');
    if (csvMod?.importCsv) {
      const { records, errors, mapping } = csvMod.importCsv(kind, text);
      const storeMod = await tryImport('../src/data/store.js');
      try { storeMod?.createStore?.().putMany?.(records); } catch { /* validation report below still shows */ }
      state.importReport = `Imported ${records.length} ${kind} record(s) locally. `
        + `${errors?.length ? `${errors.length} validation error(s): ${errors.slice(0, 3).join('; ')}` : 'No validation errors.'} `
        + `Column mapping: ${JSON.stringify(mapping || {})}. Nothing left this device.`;
      const csvMetrics = metricsFromRecords(records, `CSV import (${kind})`);
      if (Object.keys(csvMetrics).length) {
        state.metrics = { ...(state.metrics || {}), ...csvMetrics };
        state.dashboard = { ...(state.dashboard || {}),
          note: 'Success gauges updated from imported CSV aggregates. See Dashboard.' };
      }
      state.demo = false;
      state.provenance = { source: `CSV import (${kind})`, retrievedAt: new Date().toISOString() };
    } else {
      const lines = text.trim().split(/\r?\n/).length;
      state.importReport = `Data module not present yet — CSV read locally (${lines} lines, kind: ${kind}) `
        + 'but not imported. It will import via src/data/csv.js importCsv() when that module lands. Nothing left this device.';
    }
    render();
  }
  if (action === 'oauth-connect' || action === 'connector-refresh') {
    const id = e.target.dataset.connector;
    const file = { 'google-classroom': 'googleClassroom', canvas: 'canvas', naep: 'naep',
      urban: 'urban', ospi: 'ospi', crdc: 'crdc', oneroster: 'oneroster', edfi: 'edfi' }[id];
    const mod = file ? await tryImport(`../src/connectors/${file}.js`) : null;
    const c = state.connectors.find((x) => x.id === id);
    if (!mod) {
      if (c) c.status = 'connector module not present yet';
      state.dataMessage = `${c?.name || id}: connector module not present yet. The button is wired to `
        + `src/connectors/${file}.js per the contract; no connection was attempted and no data was fabricated.`;
    } else {
      // Use an OAuth URL builder if the connector exports one; never guess credentials.
      const builderName = Object.keys(mod).find((k) => /auth.*url|oauth.*url|build.*url/i.test(k));
      if (builderName && action === 'oauth-connect') {
        try {
          const url = mod[builderName]({ redirectUri: location.href.split('#')[0] });
          if (typeof url === 'string' && url.startsWith('https://')) { location.href = url; return; }
          state.dataMessage = `${c?.name}: OAuth needs institution/client configuration before redirecting. Nothing was sent.`;
        } catch (err) { state.dataMessage = `${c?.name}: OAuth not configured yet (${err.message}).`; }
      } else {
        state.dataMessage = `${c?.name}: connector present. Connect/refresh runs through its client `
          + 'with provenance + vintage recorded; offline it reports OfflineError rather than fabricating data.';
      }
    }
    render();
  }
  if (action === 'export-all') {
    const dataMod = await tryImport('../src/data/store.js');
    let payload;
    try { payload = dataMod?.createStore ? dataMod.createStore().exportAll() : (dataMod?.exportAll?.() ?? null); } catch { payload = null; }
    const blob = new Blob([JSON.stringify(payload ?? { exportedAt: new Date().toISOString(),
      author: 'Jorge O. Nelson', note: 'Local UI state export; demo data is synthetic.', state }, null, 2)],
      { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'teacher-behavior-data-export.json'; a.click();
    URL.revokeObjectURL(a.href);
    state.dataMessage = 'Export downloaded from this device, provenance included.';
    render();
  }
  if (action === 'delete-all') {
    if (!confirm('Delete all locally stored data for this app from this device?')) return;
    const dataMod = await tryImport('../src/data/store.js');
    try { dataMod?.createStore?.().deleteAll?.(); dataMod?.deleteAll?.(); } catch { /* fall through to local clear */ }
    try { localStorage.removeItem('guidepost-school');
    Object.keys(localStorage).filter((k) => k.startsWith('tbs-')).forEach((k) => localStorage.removeItem(k)); } catch { /* storage blocked; nothing persisted */ }
    const keep = { engineReady: state.engineReady, engineStatus: state.engineStatus, mode1995: state.mode1995, wizard: state.wizard, liveInputs: state.liveInputs };
    state = { ...defaultState(), ...keep, dataMessage: 'Local data deleted from this device. Synthetic demo reloaded, labeled.' };
    render();
  }
});

appEl.addEventListener('submit', (e) => {
  if (e.target.matches?.('[data-classroom-form]')) {
    e.preventDefault();
    document.querySelector('[data-action="classroom-save"]')?.click();
  }
});
window.addEventListener('hashchange', () => render(true));
try {
  await ensureLocale(locale);
  render();
  window.__guidepostBooted = true;
  if (window.__guidepostBootTimer) clearTimeout(window.__guidepostBootTimer);
} catch (err) {
  const help = document.getElementById('boot-help');
  const errEl = document.getElementById('boot-error');
  const status = document.getElementById('boot-status');
  if (status) status.textContent = 'Guidepost could not start.';
  if (help) help.hidden = false;
  if (errEl) errEl.textContent = `Startup error: ${err?.message || err}`;
  throw err;
}
loadEngine().then(() => render()).catch((err) => {
  statusEl.textContent = `Engine failed to load (${err?.message || err}); demo view shown.`;
});

})();
