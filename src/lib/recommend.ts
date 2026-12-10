export type QuizProperty = "home" | "shop" | "business";
export type QuizBill = "under-1500" | "1500-4000" | "4000-8000" | "above-8000";
export type QuizCuts = "rare" | "sometimes" | "often" | "very-often";
export type QuizBattery = "yes" | "no" | "unsure";
export type QuizRoof = "small" | "medium" | "large" | "unknown";
export type QuizBudget = "tight" | "medium" | "flexible" | "unknown";

export interface QuizAnswers {
  property: QuizProperty;
  bill: QuizBill;
  cuts: QuizCuts;
  battery: QuizBattery;
  roof: QuizRoof;
  budget: QuizBudget;
}

export type RecommendCode = "on-grid" | "hybrid" | "off-grid" | "assessment";
export type ReasonCode =
  | "rare-cuts"
  | "backup"
  | "unreliable"
  | "tight-budget"
  | "small-roof"
  | "high-bill"
  | "unsure"
  | "survey"
  | "offgrid-option";

export interface Recommendation {
  code: RecommendCode;
  reasons: ReasonCode[];
}

export function recommendSystem(answers: QuizAnswers): Recommendation {
  const unreliable = answers.cuts === "often" || answers.cuts === "very-often";
  const highBill = answers.bill === "4000-8000" || answers.bill === "above-8000";
  const wantsBattery = answers.battery === "yes";

  if (answers.roof === "small" && highBill) {
    return { code: "assessment", reasons: ["small-roof", "high-bill", "survey"] };
  }

  if (answers.cuts === "very-often" && wantsBattery && answers.budget === "tight") {
    return {
      code: "assessment",
      reasons: ["unreliable", "backup", "tight-budget", "survey"],
    };
  }

  if (answers.cuts === "very-often" && answers.battery !== "no") {
    return {
      code: "hybrid",
      reasons: ["unreliable", "backup", "offgrid-option", "survey"],
    };
  }

  if (unreliable || wantsBattery) {
    return {
      code: "hybrid",
      reasons: [unreliable ? "unreliable" : "backup", "survey"],
    };
  }

  if (answers.battery === "no" && (answers.cuts === "rare" || answers.cuts === "sometimes")) {
    const reasons: ReasonCode[] = ["rare-cuts"];
    if (answers.cuts === "sometimes") reasons.push("survey");
    return { code: "on-grid", reasons };
  }

  return { code: "assessment", reasons: ["unsure", "survey"] };
}
