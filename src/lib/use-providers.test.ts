import { expect, test } from "bun:test";
import { formatProviderOptionLabel } from "./use-providers";

test("omits preset suffix when name equals presetLabel", () => {
  expect(
    formatProviderOptionLabel({
      name: "OpenAI-compatible (custom)",
      preset: "openai-compatible",
      presetLabel: "OpenAI-compatible (custom)",
      model: "deepseek-v4.1-flash",
      isDefault: true,
    }),
  ).toBe("OpenAI-compatible (custom) — deepseek-v4.1-flash [Default]");
});

test("omits preset suffix case-insensitively and ignores surrounding whitespace", () => {
  expect(
    formatProviderOptionLabel({
      name: "  openai ",
      preset: "openai",
      presetLabel: "OpenAI",
      model: "gpt-4o",
      isDefault: false,
    }),
  ).toBe("openai — gpt-4o");
});

test("falls back to preset when presetLabel is empty", () => {
  expect(
    formatProviderOptionLabel({
      name: "anthropic",
      preset: "Anthropic",
      presetLabel: "",
      model: null,
      isDefault: false,
    }),
  ).toBe("anthropic");

  expect(
    formatProviderOptionLabel({
      name: "My Claude",
      preset: "anthropic",
      presetLabel: "",
      model: null,
      isDefault: false,
    }),
  ).toBe("My Claude (anthropic)");
});

test("includes preset suffix when name differs from presetLabel", () => {
  expect(
    formatProviderOptionLabel({
      name: "Work Proxy",
      preset: "openai-compatible",
      presetLabel: "OpenAI-compatible (custom)",
      model: "claude-sonnet-4",
      isDefault: false,
    }),
  ).toBe("Work Proxy (OpenAI-compatible (custom)) — claude-sonnet-4");
});

test("handles missing model and non-default flag", () => {
  expect(
    formatProviderOptionLabel({
      name: "Ollama Local",
      preset: "ollama",
      presetLabel: "Ollama",
      model: null,
      isDefault: false,
    }),
  ).toBe("Ollama Local (Ollama)");
});
