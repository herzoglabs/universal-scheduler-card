import { describe, expect, it } from "vitest";
import { normalizeConfig, scopeOf } from "../src/cards/config";

describe("card config", () => {
  it("fills in the defaults", () => {
    const c = normalizeConfig({ type: "custom:universal-scheduler-card" });
    expect(c).toMatchObject({
      row_style: "classic",
      days: "smart",
      show_next_run: true,
      day_bar: true,
      overlap: "block",
      read_only: false,
      advanced: "admin_only",
      guards: [],
    });
    expect(c.editor).toEqual({ order: "time_first", actions: "chips" });
    expect(scopeOf(c)).toEqual({ kind: "all" });
  });
  it("reads one device and some devices", () => {
    expect(scopeOf(normalizeConfig({ entity: "climate.a" }))).toEqual({
      kind: "devices",
      entities: ["climate.a"],
    });
    expect(scopeOf(normalizeConfig({ entities: ["light.a", "light.b"] }))).toEqual({
      kind: "devices",
      entities: ["light.a", "light.b"],
    });
  });
  it("never turns a skip rule on by itself: guards are empty unless written", () => {
    expect(normalizeConfig({}).guards).toEqual([]);
    expect(
      normalizeConfig({ guards: [{ label: "Skip", entity: "binary_sensor.x" }] }).guards,
    ).toEqual([{ label: "Skip", entity: "binary_sensor.x", state: "off" }]);
  });
  it("explains mistakes in plain words", () => {
    expect(() => normalizeConfig({ row_style: "big" })).toThrow(/row_style.*classic/);
    expect(() => normalizeConfig({ entity: ["a"] })).toThrow(/one entity id/);
    expect(() => normalizeConfig({ entity: "a.b", entities: ["a.c"] })).toThrow(/not both/);
    expect(() => normalizeConfig({ read_only: "yes" })).toThrow(/true or false/);
    expect(() => normalizeConfig({ guards: [{ entity: "x.y" }] })).toThrow(/label/);
    expect(() => normalizeConfig(null)).toThrow(/missing/);
  });
});

describe("size options", () => {
  it("default to regular, which sets no style at all", async () => {
    const { sizeStyle } = await import("../src/cards/config");
    const c = normalizeConfig({});
    expect(c).toMatchObject({ title_size: "regular", title_px: 22, text_size: "regular" });
    expect(sizeStyle(c)).toBe("");
  });
  it("turn presets and a custom pixel size into CSS variables", async () => {
    const { sizeStyle } = await import("../src/cards/config");
    expect(sizeStyle(normalizeConfig({ title_size: "small", text_size: "small" }))).toBe(
      "--usc-title-size:16px;--usc-text-zoom:0.9;",
    );
    expect(sizeStyle(normalizeConfig({ title_size: "large", text_size: "large" }))).toBe(
      "--usc-title-size:28px;--usc-text-zoom:1.1;",
    );
    expect(sizeStyle(normalizeConfig({ title_size: "custom", title_px: 34 }))).toBe(
      "--usc-title-size:34px;",
    );
  });
  it("say what is wrong in plain words", () => {
    expect(() => normalizeConfig({ title_size: "huge" })).toThrow(/title_size/);
    expect(() => normalizeConfig({ text_size: "tiny" })).toThrow(/text_size/);
    expect(() => normalizeConfig({ title_size: "custom", title_px: 80 })).toThrow(/12 to 48/);
  });
});
