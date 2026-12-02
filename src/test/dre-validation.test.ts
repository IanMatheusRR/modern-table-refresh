import { describe, expect, it } from "vitest";
import { applyDecision, DRE_CLASSIFICATIONS } from "@/data/dre-validation";

describe("applyDecision", () => {
  it("moves only the selected classifications to the chosen decision and group", () => {
    const result = applyDecision(DRE_CLASSIFICATIONS, new Set(["294:302", "7:395"]), "include", "PESSOAL");

    expect(result.filter((i) => i.status === "pending").map((i) => i.id)).toEqual(["7:393", "13:383"]);
    expect(result.find((i) => i.id === "294:302")).toMatchObject({ status: "include", group: "PESSOAL" });
    expect(result.find((i) => i.id === "8:57")).toMatchObject({ status: "exclude", group: null });
  });
});
