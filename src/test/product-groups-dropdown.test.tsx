import { useState } from "react";
import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProductGroupsDropdown } from "@/components/ProductGroupsDropdown";

afterEach(cleanup);

function Example() {
  const [selected, setSelected] = useState<string[]>([]);
  return <ProductGroupsDropdown options={["PNEU", "MOTOR", "ELETRICA"]} selected={selected} onChange={setSelected} />;
}

function openDropdown() {
  render(<Example />);
  fireEvent.keyDown(screen.getByRole("button", { name: /Grupos de produto/ }), { key: "Enter" });
}

describe("Product group selection", () => {
  it("marks every option with Marcar todos", async () => {
    openDropdown();
    fireEvent.click(await screen.findByRole("button", { name: "Marcar todos" }));
    expect(screen.getAllByRole("menuitemcheckbox").map((item) => item.getAttribute("aria-checked"))).toEqual(["true", "true", "true"]);
  });

  it("clears every option with Desmarcar todos", async () => {
    openDropdown();
    fireEvent.click(await screen.findByRole("button", { name: "Marcar todos" }));
    fireEvent.click(screen.getByRole("button", { name: "Desmarcar todos" }));
    expect(screen.getAllByRole("menuitemcheckbox").map((item) => item.getAttribute("aria-checked"))).toEqual(["false", "false", "false"]);
  });

  it("keeps the dropdown open after selecting an individual option", async () => {
    openDropdown();
    fireEvent.click(await screen.findByRole("menuitemcheckbox", { name: "PNEU" }));
    expect(screen.getByRole("menuitemcheckbox", { name: "PNEU" }).getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("menuitemcheckbox", { name: "MOTOR" }).getAttribute("aria-checked")).toBe("false");
  });
});