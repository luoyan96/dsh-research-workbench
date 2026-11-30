/*
 * DSH Research Workbench — native sidebar and local file workspaces.
 * This file is a prebuilt browser module: the exact DSH __ModuleLoader__ ABI
 * used by current client bundles. No DOM scraping or React duplication.
 */
(function registerResearchWorkbench() {
  'use strict';
  window.__ModuleLoader__.load({
    id: 'dsh-research-workbench',
    factory: function (require) {
      const React = require('react');
      const h = React.createElement;
      let nativeOfficeClient = null;
      /* NATIVE_OFFICE_BEGIN */
nativeOfficeClient = (function(require) { var module = { exports: {} }; var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// vendor/copylee-office/src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var React2 = __toESM(require("react"), 1);

// vendor/copylee-office/src/settings.ts
var ENTRY_ID = "research-native-office";
var DEFAULTS = {
  suite: "auto",
  silent: false,
  follow: true,
  typing: true,
  card: true,
  finalCheck: true,
  preferLive: true,
  showOnOpen: true,
  renderWidth: 1100
};
function resolveConfig(raw) {
  const out = {};
  if (raw !== null && typeof raw === "object") {
    for (const [key, value] of Object.entries(raw)) {
      out[key] = value !== null && typeof value === "object" && typeof value.get === "function" ? value.get() : value;
    }
  }
  const width = out.renderWidth;
  return {
    suite: out.suite === "office" || out.suite === "wps" ? out.suite : DEFAULTS.suite,
    silent: typeof out.silent === "boolean" ? out.silent : DEFAULTS.silent,
    follow: typeof out.follow === "boolean" ? out.follow : DEFAULTS.follow,
    typing: typeof out.typing === "boolean" ? out.typing : DEFAULTS.typing,
    card: typeof out.card === "boolean" ? out.card : DEFAULTS.card,
    finalCheck: typeof out.finalCheck === "boolean" ? out.finalCheck : DEFAULTS.finalCheck,
    preferLive: typeof out.preferLive === "boolean" ? out.preferLive : DEFAULTS.preferLive,
    showOnOpen: typeof out.showOnOpen === "boolean" ? out.showOnOpen : DEFAULTS.showOnOpen,
    renderWidth: typeof width === "number" && Number.isFinite(width) ? Math.min(2e3, Math.max(600, Math.round(width))) : DEFAULTS.renderWidth
  };
}

// vendor/copylee-office/src/client/accent.ts
var React = __toESM(require("react"), 1);
var ACCENTS = {
  orange: { name: "\u9676\u571F\u6A59", accent: "#D97757", ink: "#FFFFFF" },
  blue: { name: "\u84DD\u8272", accent: "#3D63E6", ink: "#FFFFFF" },
  // Black is the Host's own text colour, so it turns light on a dark theme and the ink turns dark.
  black: { name: "\u9ED1\u8272", accent: "var(--dsw-alias-label-primary, #1F1E1D)", ink: "var(--dsw-alias-bg-base, #FFFFFF)" }
};
var ACCENT_IDS = Object.keys(ACCENTS);
var DEFAULT_ACCENT = "orange";
var ACCENT = `var(--research-office-accent, ${ACCENTS[DEFAULT_ACCENT].accent})`;
var ACCENT_INK = `var(--research-office-accent-ink, ${ACCENTS[DEFAULT_ACCENT].ink})`;
var KEY = "research-workbench.office.accent";
var EVENT = "research-workbench-office-accent";
function isAccent(value) {
  return typeof value === "string" && Object.hasOwn(ACCENTS, value);
}
function storedAccent() {
  try {
    const stored = localStorage.getItem(KEY);
    return isAccent(stored) ? stored : null;
  } catch {
    return null;
  }
}
function readAccent() {
  return storedAccent() ?? DEFAULT_ACCENT;
}
function paint() {
  const colors = ACCENTS[readAccent()];
  document.body?.style.setProperty("--research-office-accent", colors.accent);
  document.body?.style.setProperty("--research-office-accent-ink", colors.ink);
}
function writeAccent(accent) {
  try {
    localStorage.setItem(KEY, accent);
  } catch {
  }
  paint();
  window.dispatchEvent(new Event(EVENT));
}
function installAccent() {
  if (typeof document === "undefined") return () => {
  };
  paint();
  if (document.body === null) document.addEventListener("DOMContentLoaded", paint, { once: true });
  window.addEventListener(EVENT, paint);
  window.addEventListener("storage", paint);
  return () => {
    window.removeEventListener(EVENT, paint);
    window.removeEventListener("storage", paint);
  };
}
function useAccent() {
  const [accent, setAccent] = React.useState(readAccent);
  React.useEffect(() => {
    const sync = () => setAccent(readAccent());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return [accent, writeAccent];
}
function AccentPicker({ label = "\u5F3A\u8C03\u8272", hint = "", names }) {
  const [accent, choose] = useAccent();
  const h2 = React.createElement;
  const name = (id) => names?.[id] ?? ACCENTS[id].name;
  return h2(
    "div",
    { style: { display: "flex", alignItems: "center", gap: 10, fontSize: 13, flexWrap: "wrap" } },
    h2("span", { style: { fontWeight: 500 } }, label),
    h2(
      "span",
      { role: "radiogroup", "aria-label": label, style: { display: "inline-flex", gap: 8 } },
      ...ACCENT_IDS.map((id) => h2("button", {
        key: id,
        type: "button",
        role: "radio",
        "aria-checked": accent === id,
        "aria-label": name(id),
        title: name(id),
        onClick: () => choose(id),
        style: {
          width: 18,
          height: 18,
          padding: 0,
          borderRadius: "50%",
          cursor: "pointer",
          background: ACCENTS[id].accent,
          border: "2px solid var(--dsw-alias-bg-base, #fff)",
          boxShadow: accent === id ? "0 0 0 2px var(--dsw-alias-label-primary, #1F1E1D)" : "0 0 0 1px var(--dsw-alias-border-l2, rgba(127,127,127,.35))"
        }
      }))
    ),
    h2("span", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary, #888)" } }, hint ? `${name(accent)} \xB7 ${hint}` : name(accent))
  );
}

// vendor/copylee-office/src/client/nav-icon.ts
function registerNavIcon() {
  return () => {
  };
}

// vendor/copylee-office/src/client/index.ts
var STATUS_ROUTE = "/api/research-workbench/office/status";
var APP_NAMES = { word: "Word", excel: "Excel", ppt: "PowerPoint" };
var WPS_NAMES = { word: "WPS \u6587\u5B57", excel: "WPS \u8868\u683C", ppt: "WPS \u6F14\u793A" };
var SUITES = [["auto", "\u81EA\u52A8"], ["office", "\u5FAE\u8F6F Office"], ["wps", "WPS Office"]];
var WIDTHS = [800, 1100, 1400, 1800];
var h = React2.createElement;
var S = {
  page: { display: "grid", gap: 20, maxWidth: 880, paddingBottom: 32, color: "var(--dsw-alias-label-primary, inherit)" },
  title: { margin: 0, fontSize: 20, fontWeight: 600 },
  subtitle: { margin: "6px 0 0", fontSize: 13, lineHeight: 1.6, color: "var(--dsw-alias-label-secondary, #666)" },
  card: { display: "grid", gap: 14, padding: 16, borderRadius: "var(--dsw-radius-lg, 12px)", border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,.25))" },
  cardTitle: { margin: 0, fontSize: 15, fontWeight: 600 },
  hint: { margin: 0, fontSize: 12, lineHeight: 1.55, color: "var(--dsw-alias-label-tertiary, #888)" },
  toggleRow: { display: "flex", gap: 12, alignItems: "flex-start", justifyContent: "space-between" },
  toggleText: { display: "grid", gap: 4, fontSize: 13, fontWeight: 500 },
  error: { fontSize: 12, color: "var(--dsw-alias-state-error-primary, #d33)" },
  ok: { fontSize: 12, color: "var(--dsw-alias-state-success-primary, #2a2)" },
  statusLine: { display: "flex", gap: 8, alignItems: "baseline", fontSize: 13 },
  dot: { width: 8, height: 8, borderRadius: 4, flex: "0 0 auto", alignSelf: "center" },
  chips: { display: "flex", gap: 8, flexWrap: "wrap" },
  secondary: { padding: "6px 12px", fontSize: 12, borderRadius: "var(--dsw-radius-md, 8px)", border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,.3))", background: "transparent", color: "inherit", cursor: "pointer" }
};
function Switch({ checked, disabled, label, onChange }) {
  return h("button", {
    type: "button",
    role: "switch",
    "aria-checked": checked,
    "aria-label": label,
    disabled,
    onClick: () => onChange(!checked),
    style: {
      flex: "0 0 auto",
      width: 40,
      height: 22,
      borderRadius: 11,
      border: "none",
      padding: 2,
      cursor: disabled ? "default" : "pointer",
      background: checked ? ACCENT : "var(--dsw-alias-border-l3, rgba(127,127,127,.35))",
      opacity: disabled ? 0.5 : 1,
      transition: "background .15s"
    }
  }, h("span", { style: { display: "block", width: 18, height: 18, borderRadius: 9, background: checked ? ACCENT_INK : "#fff", transform: checked ? "translateX(18px)" : "none", transition: "transform .15s" } }));
}
function OfficeSection({ ctx }) {
  const [loaded, setLoaded] = React2.useState(false);
  const [writable, setWritable] = React2.useState(false);
  const [view, setView] = React2.useState(void 0);
  const [settings, setSettings] = React2.useState(DEFAULTS);
  const [message, setMessage] = React2.useState(null);
  const [status, setStatus] = React2.useState(null);
  const [checking, setChecking] = React2.useState(false);
  const load = React2.useCallback(async () => {
    try {
      const result = await ctx.remote.settings.describe();
      if (!result.ok) throw new Error(result.error.message);
      const found = result.value.namespaces.find((item) => item.ns === ENTRY_ID);
      setWritable(result.value.writable);
      setView(found);
      setSettings(resolveConfig(found?.value));
    } catch (error) {
      setMessage({ kind: "error", text: `\u8BFB\u53D6\u8BBE\u7F6E\u5931\u8D25\uFF1A${error.message}` });
    } finally {
      setLoaded(true);
    }
  }, [ctx]);
  const refreshStatus = React2.useCallback(async () => {
    setChecking(true);
    try {
      const response = await fetch(STATUS_ROUTE, { method: "POST", credentials: "same-origin" });
      setStatus(await response.json());
    } catch {
      setStatus({ ok: false, error: "\u65E0\u6CD5\u8FDE\u63A5\u5230\u63D2\u4EF6" });
    } finally {
      setChecking(false);
    }
  }, []);
  React2.useEffect(() => {
    void load();
    void refreshStatus();
    return ctx.remote.$on?.("settings/document-updated", (ns) => {
      if (ns === ENTRY_ID) void load();
    }) ?? void 0;
  }, [ctx, load, refreshStatus]);
  const disabled = !writable || view === void 0;
  const change = async (key, value) => {
    if (view === void 0) return;
    setSettings((previous) => ({ ...previous, [key]: value }));
    try {
      const result = await ctx.remote.settings.mutate(ENTRY_ID, [{ op: "set", path: [key], value }], view.revision);
      if (!result.ok) throw new Error(result.error.message);
      setMessage({ kind: "ok", text: "\u5DF2\u4FDD\u5B58\uFF0C\u4E0B\u4E00\u6B21\u8C03\u7528\u5373\u751F\u6548" });
    } catch (error) {
      setMessage({ kind: "error", text: `\u4FDD\u5B58\u5931\u8D25\uFF1A${error.message}` });
    }
    await load();
  };
  if (!loaded) return h("div", { style: S.page }, "\u52A0\u8F7D\u4E2D\u2026");
  return h(
    "div",
    { style: S.page },
    h(
      "div",
      null,
      h("h2", { style: S.title }, "Office / WPS"),
      h("p", { style: S.subtitle }, "AI \u76F4\u63A5\u5728\u4F60\u7535\u8111\u4E0A\u6253\u5F00\u7684 Word\u3001Excel\u3001PowerPoint \u91CC\u6539\u6587\u6863\uFF1A\u6539\u52A8\u5B9E\u65F6\u51FA\u73B0\u5728\u7A97\u53E3\u4E2D\uFF0C\u4F60\u53EF\u4EE5\u540C\u65F6\u7F16\u8F91\uFF1B\u7A97\u53E3\u4E0D\u5FC5\u5728\u524D\u53F0\u3002\u53EA\u6709\u8C03\u7528\u4FDD\u5B58\u65F6\u624D\u5199\u5165\u6587\u4EF6\u3002")
    ),
    view === void 0 ? h("div", { style: S.error }, "\u6CA1\u6709\u627E\u5230\u672C\u63D2\u4EF6\u7684\u8BBE\u7F6E\u9879\uFF08\u63D2\u4EF6\u53EF\u80FD\u672A\u542F\u7528\uFF09\u3002") : null,
    view !== void 0 && !writable ? h("div", { style: S.error }, "\u5F53\u524D\u8BBE\u7F6E\u4E3A\u53EA\u8BFB\u3002") : null,
    h(
      "section",
      { style: S.card },
      h(
        "div",
        { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        h("h3", { style: S.cardTitle }, "\u5E94\u7528\u72B6\u6001"),
        h("button", { type: "button", style: S.secondary, disabled: checking, onClick: () => {
          void refreshStatus();
        } }, checking ? "\u68C0\u67E5\u4E2D\u2026" : "\u91CD\u65B0\u68C0\u67E5")
      ),
      status === null ? h("p", { style: S.hint }, "\u68C0\u67E5\u4E2D\u2026") : !status.ok ? h("div", { style: S.error }, `\u63A7\u5236\u7EC4\u4EF6\u4E0D\u53EF\u7528\uFF1A${status.error ?? ""}`) : (status.apps ?? []).map((app) => h(
        "div",
        { key: `${app.suite ?? "office"}-${app.app}`, style: S.statusLine },
        h("span", { style: { ...S.dot, background: !app.installed ? "#999" : app.running ? "#2a2" : ACCENT } }),
        h("span", { style: { minWidth: 86, fontWeight: 500 } }, (app.suite === "wps" ? WPS_NAMES : APP_NAMES)[app.app]),
        h(
          "span",
          { style: { ...S.hint, fontSize: 13 } },
          !app.installed ? "\u672A\u5B89\u88C5" : !app.running ? "\u5DF2\u5B89\u88C5\uFF0C\u672A\u8FD0\u884C\uFF08\u9700\u8981\u65F6\u81EA\u52A8\u542F\u52A8\uFF09" : app.documents.length === 0 ? "\u8FD0\u884C\u4E2D\uFF0C\u6CA1\u6709\u6253\u5F00\u7684\u6587\u6863" : `\u8FD0\u884C\u4E2D\uFF1A${app.documents.map((doc) => doc.name + (doc.saved ? "" : "\uFF08\u672A\u4FDD\u5B58\uFF09")).join("\u3001")}`
        )
      )),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u529E\u516C\u5957\u4EF6", h("span", { style: { ...S.hint, fontWeight: 400 } }, "\u65B0\u6253\u5F00\u7684\u6587\u4EF6\u7528\u54EA\u4E2A\u8F6F\u4EF6\u3002\u201C\u81EA\u52A8\u201D\uFF1A\u88C5\u4E86\u5FAE\u8F6F Office \u5C31\u7528\u5B83\uFF0C\u5426\u5219\u7528 WPS\u3002\u5DF2\u7ECF\u6253\u5F00\u7740\u7684\u6587\u6863\u59CB\u7EC8\u5728\u5B83\u6240\u5728\u7684\u8F6F\u4EF6\u91CC\u4FEE\u6539\u3002WPS \u6587\u5B57\u91CC\u7684\u516C\u5F0F\u662F\u53EF\u7F16\u8F91\u7684\u539F\u751F\u516C\u5F0F\uFF1BWPS \u6F14\u793A\u4E0D\u652F\u6301\u63D2\u5165\u516C\u5F0F\uFF0C\u90A3\u91CC\u7684\u516C\u5F0F\u662F\u53E0\u5728\u6587\u5B57\u4E0A\u7684\u77E2\u91CF\u56FE\u7247\uFF0C\u4E0D\u80FD\u7F16\u8F91\uFF0C\u79FB\u52A8\u6587\u672C\u6846\u540E\u9700\u8981\u8BA9 AI \u91CD\u5199\u8BE5\u6587\u672C\u3002\u5E7B\u706F\u7247\u91CC\u516C\u5F0F\u591A\u7684\u8BDD\uFF0C\u63A8\u8350\u7528 PowerPoint\u3002")),
        h("div", { style: { display: "flex", gap: 6, flexShrink: 0 } }, SUITES.map(([value, label]) => h("button", {
          key: value,
          type: "button",
          disabled,
          onClick: () => {
            void change("suite", value);
          },
          style: { ...S.secondary, ...settings.suite === value ? { background: ACCENT, color: "#fff", borderColor: ACCENT } : {} }
        }, label)))
      ),
      h("p", { style: S.hint }, "\u9700\u8981\u672C\u673A\u88C5\u6709\u5FAE\u8F6F Office \u6216 WPS Office\u3002Word \u91CC AI \u7684\u4E00\u6279\u4FEE\u6539\u53EF\u4EE5\u7528\u4E00\u6B21 Ctrl+Z \u64A4\u56DE\uFF1BExcel \u548C PowerPoint \u7684\u4FEE\u6539\u65E0\u6CD5\u7528 Ctrl+Z \u64A4\u56DE\u3002\u4F60\u6B63\u5728\u5355\u5143\u683C\u91CC\u8F93\u5165\u6216\u5F00\u7740\u5BF9\u8BDD\u6846\u65F6\uFF0CAI \u4F1A\u7B49\u4F60\u3002")
    ),
    h(
      "section",
      { style: S.card },
      h("h3", { style: S.cardTitle }, "\u884C\u4E3A"),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u9759\u9ED8\u6A21\u5F0F", h("span", { style: { ...S.hint, fontWeight: 400 } }, "\u5728\u540E\u53F0\u5B8C\u6210\uFF1A\u4E0D\u5F39\u51FA Word\u3001Excel\u3001PowerPoint \u7684\u7A97\u53E3\uFF0C\u4E0D\u663E\u793A\u8FF7\u4F60\u5361\u7247\uFF0C\u6587\u5B57\u4E00\u6B21\u5199\u5165\u3002AI \u7167\u5E38\u6E32\u67D3\u9875\u9762\u68C0\u67E5\u6210\u54C1\uFF1B\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u540E\u53F0\u6253\u5F00\u7684\u6587\u6863\u81EA\u52A8\u4FDD\u5B58\u5E76\u5173\u95ED\u3002\u4F60\u81EA\u5DF1\u5DF2\u7ECF\u6253\u5F00\u7740\u7684\u6587\u6863\u4ECD\u5728\u539F\u7A97\u53E3\u91CC\u4FEE\u6539\uFF0C\u53EA\u662F\u4E0D\u518D\u6EDA\u52A8\u548C\u5F39\u5361\u7247\u3002\u5F00\u542F\u540E\uFF0C\u4E0B\u9762\u7684\u201C\u8DDF\u968F\u201D\u201C\u9010\u5B57\u5199\u5165\u201D\u201C\u8FF7\u4F60\u5361\u7247\u201D\u4E0D\u518D\u8D77\u4F5C\u7528\u3002")),
        h(Switch, { checked: settings.silent, disabled, label: "\u9759\u9ED8\u6A21\u5F0F", onChange: (value) => {
          void change("silent", value);
        } })
      ),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u8DDF\u968F AI \u7684\u4FEE\u6539\u4F4D\u7F6E", h("span", { style: { ...S.hint, fontWeight: 400 } }, "AI \u6539\u5230\u54EA\u91CC\uFF0C\u7A97\u53E3\u5C31\u81EA\u52A8\u6EDA\u52A8\u5230\u54EA\u91CC\uFF08Word \u6EDA\u5230\u90A3\u4E00\u6BB5\uFF0CExcel \u6EDA\u5230\u90A3\u7247\u5355\u5143\u683C\uFF0CPowerPoint \u5207\u5230\u90A3\u4E00\u9875\uFF09\uFF0C\u4E0D\u7528\u81EA\u5DF1\u7FFB\u627E\u3002\u5173\u95ED\u5373\u9759\u9ED8\u6267\u884C\uFF1AAI \u7167\u5E38\u4FEE\u6539\uFF0C\u4F46\u4E0D\u52A8\u4F60\u7684\u89C6\u56FE\u3002\u60F3\u770B\u65F6\u70B9\u8FF7\u4F60\u5361\u7247\u4E0A\u7684\u201C\u67E5\u770B\u201D\uFF1A\u6587\u6863\u7A97\u53E3\u88AB\u5E26\u5230\u524D\u53F0\u5E76\u5F00\u59CB\u8DDF\u968F\uFF0C\u6309\u94AE\u53D8\u6210\u201C\u67E5\u770B\u4E2D\u201D\uFF1B\u4F60\u5207\u5230\u522B\u7684\u7A97\u53E3\u540E\u5B83\u81EA\u52A8\u7184\u706D\uFF0C\u518D\u70B9\u4E00\u6B21\u56DE\u6765\u3002")),
        h(Switch, { checked: settings.follow, disabled, label: "\u8DDF\u968F AI \u7684\u4FEE\u6539\u4F4D\u7F6E", onChange: (value) => {
          void change("follow", value);
        } })
      ),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u9010\u5B57\u5199\u5165", h("span", { style: { ...S.hint, fontWeight: 400 } }, "\u6587\u5B57\u50CF\u6253\u5B57\u4E00\u6837\u9010\u6B65\u51FA\u73B0\uFF0C\u800C\u4E0D\u662F\u6574\u5757\u8D34\u4E0A\u53BB\uFF1B\u8868\u683C\u9010\u884C\u586B\u5165\u3002\u6BCF\u6BB5\u7EA6\u591A\u82B1 0.3 \u79D2\uFF0C\u5173\u95ED\u540E\u5199\u5F97\u6700\u5FEB\u3002")),
        h(Switch, { checked: settings.typing, disabled, label: "\u9010\u5B57\u5199\u5165", onChange: (value) => {
          void change("typing", value);
        } })
      ),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u8FF7\u4F60\u5361\u7247", h("span", { style: { ...S.hint, fontWeight: 400 } }, "AI \u6BCF\u6B21\u52A8\u624B\u4FEE\u6539\u6587\u6863\u65F6\uFF0C\u5C4F\u5E55\u53F3\u4E0B\u89D2\u663E\u793A\u4E00\u5F20\u5C0F\u5361\u7247\uFF1A\u6B63\u5728\u6539\u54EA\u4E2A\u6587\u6863\u3001\u6539\u5230\u7B2C\u51E0\u9879\uFF0C\u4EE5\u53CA\u201C\u67E5\u770B\u201D\u201C\u5FEB\u901F\u201D\u4E24\u4E2A\u5F00\u5173\uFF08\u201C\u5FEB\u901F\u201D\u4EAE\u8D77\u65F6\u4E00\u6B21\u5199\u5165\uFF0C\u7184\u706D\u65F6\u9010\u5B57\u5199\u5165\uFF09\uFF0C\u70B9\u4E00\u4E0B\u7ACB\u5373\u751F\u6548\uFF08\u8FDE\u6B63\u5728\u8FDB\u884C\u7684\u8FD9\u4E00\u6279\u4E5F\u4F1A\u8DDF\u7740\u53D8\uFF09\u3002\u5361\u7247\u53EF\u62D6\u52A8\uFF0C\u4E0D\u62A2\u7126\u70B9\uFF1BAI \u8FD9\u4E00\u8F6E\u7ED3\u675F\u65F6\u6D88\u5931\u3002\u5728\u5361\u7247\u4E0A\u5207\u6362\u8FC7\u7684\u5F00\u5173\uFF0C\u672C\u6B21\u8FD0\u884C\u671F\u95F4\u4EE5\u5361\u7247\u4E3A\u51C6\u3002")),
        h(Switch, { checked: settings.card, disabled, label: "\u8FF7\u4F60\u5361\u7247", onChange: (value) => {
          void change("card", value);
        } })
      ),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u4EA4\u4ED8\u524D\u6574\u4F53\u89C6\u89C9\u68C0\u67E5", h("span", { style: { ...S.hint, fontWeight: 400 } }, "AI \u4FDD\u5B58\u65F6\uFF0C\u5982\u679C\u5B83\u6539\u5B8C\u4E4B\u540E\u8FD8\u6CA1\u770B\u8FC7\u6210\u54C1\uFF0C\u5C31\u81EA\u52A8\u628A\u6574\u4EFD\u6587\u6863\u62FC\u6210\u5E26\u9875\u7801\u7684\u603B\u89C8\u56FE\uFF08\u4E00\u5F20\u56FE\u6700\u591A 6 \u9875\uFF09\u4EA4\u7ED9\u5B83\u8FC7\u4E00\u904D\uFF0C\u53D1\u73B0\u95EE\u9898\u5148\u4FEE\u518D\u4EA4\u4ED8\u3002\u4F1A\u591A\u7528\u4E00\u4E9B token\u3002")),
        h(Switch, { checked: settings.finalCheck, disabled, label: "\u4EA4\u4ED8\u524D\u6574\u4F53\u89C6\u89C9\u68C0\u67E5", onChange: (value) => {
          void change("finalCheck", value);
        } })
      ),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u4F18\u5148\u5728\u771F\u5B9E Office \u91CC\u64CD\u4F5C", h("span", { style: { ...S.hint, fontWeight: 400 } }, "DSH \u81EA\u5E26\u7684 office-docx / office-pptx \u6280\u80FD\u662F\u7528\u811A\u672C\u751F\u6210\u6587\u4EF6\uFF0C\u4F60\u770B\u4E0D\u5230\u8FC7\u7A0B\uFF0C\u516C\u5F0F\u548C\u6392\u7248\u4E5F\u7531\u811A\u672C\u51B3\u5B9A\u3002\u5F00\u542F\u540E\uFF0CAI \u7B2C\u4E00\u6B21\u60F3\u52A0\u8F7D\u8FD9\u4E9B\u6280\u80FD\u65F6\u4F1A\u88AB\u5F15\u56DE\u672C\u63D2\u4EF6\uFF08\u5BF9\u5E94\u7684 Office \u5E94\u7528\u5DF2\u5B89\u88C5\u65F6\u624D\u62E6\uFF09\uFF1B\u5B83\u786E\u6709\u9700\u8981\u800C\u518D\u6B21\u8BF7\u6C42\u65F6\u653E\u884C\u3002\u8868\u683C\u4E0D\u5728\u6B64\u5217\uFF1A\u6570\u636E\u5206\u6790\u9ED8\u8BA4\u7528\u4EE3\u7801\u548C\u81EA\u5E26\u7684 office-xlsx \u6280\u80FD\uFF0C\u4F60\u6307\u660E\u8981\u5728 Excel \u6216 WPS \u8868\u683C\u91CC\u505A\u65F6\uFF0CAI \u624D\u5728\u7A97\u53E3\u91CC\u64CD\u4F5C\u3002")),
        h(Switch, { checked: settings.preferLive, disabled, label: "\u4F18\u5148\u5728\u771F\u5B9E Office \u91CC\u64CD\u4F5C", onChange: (value) => {
          void change("preferLive", value);
        } })
      ),
      h(
        "div",
        { style: S.toggleRow },
        h("div", { style: S.toggleText }, "\u6253\u5F00\u6587\u6863\u65F6\u663E\u793A\u5230\u524D\u53F0", h("span", { style: { ...S.hint, fontWeight: 400 } }, "\u5173\u95ED\u540E\u6587\u6863\u4ECD\u4F1A\u6253\u5F00\uFF0C\u53EA\u662F\u4E0D\u62A2\u4F60\u5F53\u524D\u7684\u7A97\u53E3\u3002")),
        h(Switch, { checked: settings.showOnOpen, disabled, label: "\u6253\u5F00\u6587\u6863\u65F6\u663E\u793A\u5230\u524D\u53F0", onChange: (value) => {
          void change("showOnOpen", value);
        } })
      ),
      h(
        "div",
        { style: { display: "grid", gap: 8 } },
        h("div", { style: S.toggleText }, "\u6838\u5BF9\u6392\u7248\u7684\u56FE\u7247\u5BBD\u5EA6", h("span", { style: { ...S.hint, fontWeight: 400 } }, "AI \u6539\u5B8C\u540E\u4F1A\u628A\u9875\u9762 / \u5E7B\u706F\u7247\u6E32\u67D3\u6210\u56FE\u7247\u68C0\u67E5\u6392\u7248\u3002\u8D8A\u5927\u8D8A\u6E05\u6670\uFF0C\u4E5F\u8D8A\u8D39 token\u3002")),
        h("div", { style: S.chips }, WIDTHS.map((width) => h("button", {
          key: width,
          type: "button",
          disabled,
          onClick: () => {
            void change("renderWidth", width);
          },
          style: { ...S.secondary, ...settings.renderWidth === width ? { background: ACCENT, borderColor: ACCENT, color: ACCENT_INK } : {} }
        }, `${width} \u50CF\u7D20${width === DEFAULTS.renderWidth ? "\uFF08\u9ED8\u8BA4\uFF09" : ""}`)))
      ),
      message === null ? null : h("span", { style: message.kind === "ok" ? S.ok : S.error }, message.text)
    ),
    h(AccentPicker, null)
  );
}
var inject = ["slots", "remote", "remote.settings"];
function apply(ctx) {
  ctx.effect(() => installAccent(), "office: accent colour");
  ctx.effect(() => registerNavIcon("Office / WPS"), "office: settings nav icon");
  ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: ENTRY_ID,
    order: 62,
    label: () => "Office / WPS"
  }, () => h(OfficeSection, { ctx })));
}

return module.exports; })(require);
/* NATIVE_OFFICE_END */
      let fileClient = null;
      /* FILE_WORKSPACE_BEGIN */
fileClient = (function(require) { var module = { exports: {} }; var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/file-client.jsx
var file_client_exports = {};
__export(file_client_exports, {
  BoundConversation: () => BoundConversation,
  FileWorkspace: () => FileWorkspace,
  HandoffNotice: () => HandoffNotice,
  MaterialPicker: () => MaterialPicker,
  appendMaterialReferences: () => appendMaterialReferences,
  createHandoffMaterials: () => createHandoffMaterials,
  createMaterialSources: () => createMaterialSources,
  createRuntime: () => createRuntime,
  css: () => css,
  materialSourceLocation: () => materialSourceLocation,
  teamGitMaterialLink: () => teamGitMaterialLink,
  useMaterialHandoff: () => useMaterialHandoff
});
module.exports = __toCommonJS(file_client_exports);
var React2 = __toESM(require("react"), 1);

// node_modules/@tabler/icons-react/dist/esm/createReactComponent.mjs
var import_react = require("react");

// node_modules/@tabler/icons-react/dist/esm/defaultAttributes.mjs
var defaultAttributes = {
  outline: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  },
  filled: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    stroke: "none"
  }
};

// node_modules/@tabler/icons-react/dist/esm/createReactComponent.mjs
var createReactComponent = (type, iconName, iconNamePascal, iconNode) => {
  const Component = (0, import_react.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      stroke = 2,
      title,
      className,
      children,
      ...rest
    }, ref) => (0, import_react.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes[type],
        width: size,
        height: size,
        className: [`tabler-icon`, `tabler-icon-${iconName}`, className].filter(Boolean).join(" "),
        ...type === "filled" ? {
          fill: color
        } : {
          strokeWidth: stroke,
          stroke: color
        },
        ...rest
      },
      [
        title && (0, import_react.createElement)("title", { key: "svg-title" }, title),
        ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    )
  );
  Component.displayName = `${iconNamePascal}`;
  return Component;
};

// node_modules/@tabler/icons-react/dist/esm/icons/IconArrowLeft.mjs
var __iconNode = [["path", { "d": "M5 12l14 0", "key": "svg-0" }], ["path", { "d": "M5 12l6 6", "key": "svg-1" }], ["path", { "d": "M5 12l6 -6", "key": "svg-2" }]];
var IconArrowLeft = createReactComponent("outline", "arrow-left", "ArrowLeft", __iconNode);

// node_modules/@tabler/icons-react/dist/esm/icons/IconChevronLeft.mjs
var __iconNode2 = [["path", { "d": "M15 6l-6 6l6 6", "key": "svg-0" }]];
var IconChevronLeft = createReactComponent("outline", "chevron-left", "ChevronLeft", __iconNode2);

// node_modules/@tabler/icons-react/dist/esm/icons/IconChevronRight.mjs
var __iconNode3 = [["path", { "d": "M9 6l6 6l-6 6", "key": "svg-0" }]];
var IconChevronRight = createReactComponent("outline", "chevron-right", "ChevronRight", __iconNode3);

// node_modules/@tabler/icons-react/dist/esm/icons/IconDownload.mjs
var __iconNode4 = [["path", { "d": "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2", "key": "svg-0" }], ["path", { "d": "M7 11l5 5l5 -5", "key": "svg-1" }], ["path", { "d": "M12 4l0 12", "key": "svg-2" }]];
var IconDownload = createReactComponent("outline", "download", "Download", __iconNode4);

// node_modules/@tabler/icons-react/dist/esm/icons/IconExternalLink.mjs
var __iconNode5 = [["path", { "d": "M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6", "key": "svg-0" }], ["path", { "d": "M11 13l9 -9", "key": "svg-1" }], ["path", { "d": "M15 4h5v5", "key": "svg-2" }]];
var IconExternalLink = createReactComponent("outline", "external-link", "ExternalLink", __iconNode5);

// node_modules/@tabler/icons-react/dist/esm/icons/IconFileText.mjs
var __iconNode6 = [["path", { "d": "M14 3v4a1 1 0 0 0 1 1h4", "key": "svg-0" }], ["path", { "d": "M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2", "key": "svg-1" }], ["path", { "d": "M9 9l1 0", "key": "svg-2" }], ["path", { "d": "M9 13l6 0", "key": "svg-3" }], ["path", { "d": "M9 17l6 0", "key": "svg-4" }]];
var IconFileText = createReactComponent("outline", "file-text", "FileText", __iconNode6);

// node_modules/@tabler/icons-react/dist/esm/icons/IconHistory.mjs
var __iconNode7 = [["path", { "d": "M12 8l0 4l2 2", "key": "svg-0" }], ["path", { "d": "M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5", "key": "svg-1" }]];
var IconHistory = createReactComponent("outline", "history", "History", __iconNode7);

// node_modules/@tabler/icons-react/dist/esm/icons/IconPlus.mjs
var __iconNode8 = [["path", { "d": "M12 5l0 14", "key": "svg-0" }], ["path", { "d": "M5 12l14 0", "key": "svg-1" }]];
var IconPlus = createReactComponent("outline", "plus", "Plus", __iconNode8);

// node_modules/@tabler/icons-react/dist/esm/icons/IconPresentation.mjs
var __iconNode9 = [["path", { "d": "M3 4l18 0", "key": "svg-0" }], ["path", { "d": "M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-10", "key": "svg-1" }], ["path", { "d": "M12 16l0 4", "key": "svg-2" }], ["path", { "d": "M9 20l6 0", "key": "svg-3" }], ["path", { "d": "M8 12l3 -3l2 2l3 -3", "key": "svg-4" }]];
var IconPresentation = createReactComponent("outline", "presentation", "Presentation", __iconNode9);

// node_modules/@tabler/icons-react/dist/esm/icons/IconRefresh.mjs
var __iconNode10 = [["path", { "d": "M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4", "key": "svg-0" }], ["path", { "d": "M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4", "key": "svg-1" }]];
var IconRefresh = createReactComponent("outline", "refresh", "Refresh", __iconNode10);

// node_modules/@tabler/icons-react/dist/esm/icons/IconUpload.mjs
var __iconNode11 = [["path", { "d": "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2", "key": "svg-0" }], ["path", { "d": "M7 9l5 -5l5 5", "key": "svg-1" }], ["path", { "d": "M12 4l0 12", "key": "svg-2" }]];
var IconUpload = createReactComponent("outline", "upload", "Upload", __iconNode11);

// node_modules/@tabler/icons-react/dist/esm/icons/IconX.mjs
var __iconNode12 = [["path", { "d": "M18 6l-12 12", "key": "svg-0" }], ["path", { "d": "M6 6l12 12", "key": "svg-1" }]];
var IconX = createReactComponent("outline", "x", "X", __iconNode12);

// src/file-client.css
var file_client_default = ".drw-file-workspace{--rf-bg:var(--dsw-alias-bg-base,#fff);--rf-layer:var(--dsw-alias-bg-layer-1,#f7f8fa);--rf-text:var(--dsw-alias-label-primary,#202733);--rf-muted:var(--dsw-alias-label-secondary,#707986);--rf-line:var(--dsw-alias-border-l3,#e1e5ea);container-type:inline-size;position:relative;width:100%;height:100%;display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--rf-bg);color:var(--rf-text);font:14px/1.6 system-ui,'Microsoft YaHei',sans-serif}\n.drw-file-workspace *{box-sizing:border-box}.drw-file-workspace button,.drw-file-workspace textarea,.drw-file-workspace select{font:inherit;color:inherit}.drw-file-workspace button{display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;border:1px solid var(--rf-line);border-radius:8px;background:var(--rf-bg);padding:7px 12px}.drw-file-workspace button:disabled{opacity:.45;cursor:default}.drw-file-workspace button:focus-visible,.drw-file-workspace a:focus-visible,.drw-file-workspace select:focus-visible{outline:2px solid #526de5;outline-offset:3px}.drw-file-workspace svg{flex-shrink:0}.drw-file-workspace button:hover:not(:disabled){background:var(--rf-layer)}.drw-file-workspace h1,.drw-file-workspace h2,.drw-file-workspace h3,.drw-file-workspace p{margin:0}.drw-file-workspace a{color:inherit;text-decoration:none}\n.drw-file-page-header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:19px 28px;border-bottom:1px solid var(--rf-line);flex-shrink:0}.drw-file-page-header h1{font-size:22px;font-weight:650;line-height:1.4}.drw-file-page-header>div{display:flex;gap:9px}.drw-file-page-header button{border:0;color:var(--rf-muted);font-size:13px}.drw-file-banner{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:9px 25px;background:var(--rf-layer);flex-shrink:0;overflow-wrap:anywhere}.drw-file-banner button{border:0;padding:3px}.drw-file-banner.is-error{color:#b42318;background:#fef3f2}\n.drw-file-entry{width:100%;max-width:970px;margin:0 auto;padding:40px 46px;overflow:auto;min-height:0}.drw-file-entry h2{font-size:32px;font-weight:650;line-height:1.35;letter-spacing:-.6px}.drw-file-intro{font-size:16px!important;color:var(--rf-muted);margin:12px 0 26px!important}.drw-file-workspace .drw-file-drop{width:100%;min-height:174px;display:flex;flex-direction:column;gap:4px;border:1.5px dashed #b8c2d1;border-radius:12px;background:var(--rf-bg);padding:23px}.drw-file-drop svg{color:#526de5;margin-bottom:7px}.drw-file-drop strong{font-size:20px;font-weight:600}.drw-file-drop span{color:var(--rf-muted);font-size:13px}.drw-file-drop small{color:var(--rf-muted);font-size:12px}.drw-file-workspace .drw-file-drop.is-dragging{background:#526de50b;border-color:#526de5}\n.drw-file-entry-composer{margin-top:24px;border:1px solid #ccd2dc;border-radius:13px;overflow:hidden;background:var(--rf-bg)}.drw-file-entry-composer:focus-within{border-color:#526de5;box-shadow:0 0 0 2px #526de518}.drw-file-entry-composer textarea{resize:none;width:100%;height:88px;border:0;outline:0;background:transparent;padding:16px 18px;font-size:14px;line-height:1.7}.drw-file-entry-composer textarea::placeholder{color:var(--rf-muted)}.drw-file-entry-composer>div{display:flex;align-items:center;gap:12px;padding:5px 14px 12px;font-size:12px;color:var(--rf-muted)}.drw-file-workspace .drw-file-icon-button{padding:3px;border:0;background:none}.drw-file-composer-suite{border-left:1px solid var(--rf-line);padding-left:14px}.drw-file-workspace .drw-file-send{margin-left:auto;border:0;background:#202733;color:white;padding:7px;border-radius:8px}.drw-file-preserved{font-size:12px;color:var(--rf-muted);margin:10px 3px 0!important}.drw-file-recent{margin-top:32px}.drw-file-recent h3{font-size:14px;font-weight:600;margin-bottom:10px}.drw-file-workspace .drw-file-recent>button{display:flex;width:100%;padding:13px 3px;gap:13px;border:0;border-bottom:1px solid var(--rf-line);border-radius:0;text-align:left;justify-content:flex-start}.drw-file-recent>button>svg:first-child{color:#526de5}.drw-file-recent strong{font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.drw-file-recent span{margin-left:auto;font-size:12px;color:var(--rf-muted);white-space:nowrap}.drw-file-muted{color:var(--rf-muted);font-size:13px}\n.drw-file-working{display:flex;flex:1;flex-direction:column;min-height:0;min-width:0;position:relative}.drw-file-toolbar{padding:16px 23px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;flex-shrink:0}.drw-file-identity{display:flex;align-items:center;gap:12px;min-width:0;flex:1}.drw-file-identity>svg{color:#526de5}.drw-file-identity>div{display:flex;flex-direction:column;min-width:0}.drw-file-identity strong{font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.drw-file-identity span{display:block;max-width:100%;font-size:11px;color:var(--rf-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.drw-file-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.drw-file-actions button{font-size:12px;padding:7px 10px}.drw-file-workspace .drw-file-primary{background:#202733;color:#fff;border-color:#202733}.drw-file-workspace .drw-file-primary:hover:not(:disabled){background:#303b4c}\n.drw-file-columns{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,1fr);flex:1;min-width:0;min-height:0;border-top:1px solid var(--rf-line)}.drw-file-preview{display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--rf-layer);border-right:1px solid var(--rf-line)}.drw-file-preview-canvas{display:flex;align-items:flex-start;justify-content:center;overflow:auto;flex:1;min-height:0;padding:22px 12px}.drw-file-preview-canvas img{max-width:none;flex-shrink:0;object-fit:contain;height:auto;box-shadow:0 1px 5px #20273316;background:#fff}.drw-file-preview-empty{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;align-self:center;width:100%;padding:30px;text-align:center;color:var(--rf-muted)}.drw-file-preview-empty strong{font-size:16px;color:var(--rf-text)}.drw-file-preview-empty p{font-size:12px;overflow-wrap:anywhere;max-width:310px}.drw-file-preview footer{display:flex;align-items:center;justify-content:space-between;gap:5px;padding:8px 10px;border-top:1px solid var(--rf-line);font-size:11px;flex-shrink:0;min-height:46px}.drw-file-preview footer button{border:0;font-size:11px;padding:4px 6px;background:transparent}.drw-file-preview footer>div{display:flex;align-items:center;gap:5px;white-space:nowrap}.drw-file-preview footer select{border:1px solid var(--rf-line);background:var(--rf-bg);padding:3px;border-radius:6px;font-size:11px}.drw-file-preview-error{font-size:12px;color:#b42318;padding:8px;overflow-wrap:anywhere}\n.drw-file-conversation{display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--rf-bg)}.drw-file-conversation>header{padding:16px 19px 12px;border-bottom:1px solid var(--rf-line);flex-shrink:0}.drw-file-conversation h2{font-size:17px;font-weight:600}.drw-file-conversation header p{font-size:11px;color:var(--rf-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:3px}.drw-file-native-chat{display:flex;flex:1;min-height:0;min-width:0;flex-direction:column;overflow:hidden}.drw-file-native-chat [data-conversation-content]{flex:1;height:100%;min-height:0;min-width:0}.drw-file-chat-empty{margin:auto;padding:26px;color:var(--rf-muted);text-align:center;overflow-wrap:anywhere;font-size:13px}.drw-file-chat-empty button{margin-top:15px}.drw-file-status{display:flex;gap:16px;align-items:center;padding:7px 18px;border-top:1px solid var(--rf-line);font-size:11px;color:var(--rf-muted);flex-shrink:0;min-width:0}.drw-file-status>span{margin-right:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.drw-file-status>button{padding:2px 4px;border:0;font-size:11px;flex-shrink:0}.drw-file-status>a{flex-shrink:0}.drw-file-history{position:absolute;right:15px;bottom:45px;max-width:min(520px,calc(100% - 30px));width:500px;max-height:65%;overflow:auto;border:1px solid var(--rf-line);border-radius:10px;background:var(--rf-bg);box-shadow:0 5px 25px #0002;padding:15px;z-index:5}.drw-file-history header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.drw-file-history header button{padding:4px;border:0}.drw-file-history p{font-size:12px;border-top:1px solid var(--rf-line);padding:8px 0;overflow-wrap:anywhere}.drw-file-history p.is-error{color:#b42318}.drw-file-history time{color:var(--rf-muted);margin-right:12px;font-size:11px}\n.drw-file-native-chat [data-composer-seat]{margin-top:auto;padding-bottom:12px}\n.drw-file-workspace .drw-file-start{margin-left:auto}\n.drw-file-entry{padding-top:30px}\n.drw-file-entry h2{font-size:18px;font-weight:650;line-height:1.4;letter-spacing:0}\n.drw-file-start-card{min-width:0}\n.drw-file-group{padding:20px 22px;border:1px solid var(--rf-line);border-radius:12px;background:var(--rf-layer)}\n.drw-file-group h2{font-size:22px}\n.drw-file-document-start,.drw-file-choices,.drw-file-section-heading,.drw-file-alternatives{display:flex;align-items:center;flex-wrap:wrap;gap:8px}\n.drw-file-document-start{align-items:flex-start;flex-direction:column}\n.drw-file-choices{padding-top:4px}\n.drw-file-section-heading{justify-content:space-between}\n.drw-file-alternatives{margin-top:14px}\n.drw-file-workspace .drw-file-drop{min-height:0;flex-direction:row;justify-content:flex-start;gap:8px;padding:10px 13px}\n.drw-file-drop svg{margin-bottom:0}\n.drw-file-drop strong{font-size:14px;font-weight:550}\n.drw-file-drop span{margin-left:auto;font-size:12px;white-space:nowrap}\n.drw-file-entry-composer{margin-top:14px}\n.drw-file-entry-composer textarea{display:block;height:64px}\n.drw-file-entry .drw-file-recent h2{font-size:15px;margin-bottom:10px}\n.drw-file-recent:focus-visible{outline:2px solid #526de5;outline-offset:5px}\n.drw-file-recent button span{overflow:hidden;text-overflow:ellipsis}\n.drw-file-archive{margin-top:20px;color:var(--rf-muted);font-size:13px}\n.drw-file-archive summary{cursor:pointer}\n.drw-file-archive ul{margin-top:8px;padding-inline-start:20px}\n.drw-file-archive li{padding:4px 0;overflow-wrap:anywhere}\n.drw-file-archive a{margin-inline-start:12px;text-decoration:underline}\n@container(max-width:800px){.drw-file-entry{padding:30px}.drw-file-page-header{padding:16px 20px}.drw-file-toolbar{padding:13px 16px;gap:10px}.drw-file-identity{flex-basis:100%}.drw-file-actions{width:100%}.drw-file-actions button:first-child{margin-right:auto}.drw-file-columns{grid-template-columns:minmax(0,1fr) minmax(320px,1fr)}}\n@container(max-width:610px){.drw-file-entry{padding:24px 18px}.drw-file-entry h2{font-size:26px}.drw-file-intro{font-size:14px!important}.drw-file-columns{display:flex;flex-direction:column;overflow:auto}.drw-file-preview{height:340px;flex-shrink:0;border-right:0;border-bottom:1px solid var(--rf-line)}.drw-file-conversation{height:530px;flex-shrink:0}.drw-file-status{gap:8px;padding:7px 10px}.drw-file-status>span{display:none}.drw-file-recent span{display:none}.drw-file-toolbar{gap:8px}.drw-file-actions{gap:5px}.drw-file-actions button{font-size:11px;padding:6px}.drw-file-page-header{padding:12px 16px}.drw-file-page-header h1{font-size:19px}.drw-file-page-header button{font-size:11px;padding:5px}.drw-file-history{position:fixed;bottom:40px}}\n.drw-file-editor-references{flex-shrink:0;max-height:min(45%,340px);overflow:auto;padding:8px 18px;border-bottom:1px solid var(--rf-line);display:grid;gap:6px;align-items:start}\n.drw-file-editor-references>.drw-material-picker,.drw-file-editor-references>button{justify-self:start}\n.drw-file-conversation .drw-file-editor-references details{border:0;padding:2px 0;max-height:none}\n.drw-file-editor-references ul{list-style:none;padding:0;margin:5px 0}\n.drw-file-editor-references details ul{padding:0}\n.drw-file-editor-references details li{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:5px 0}\n.drw-file-citations li label{display:flex;align-items:center;gap:6px;text-wrap:wrap}\n.drw-file-citations li small{flex-basis:100%}\n.drw-file-editor-references .drw-file-citations li{display:block}\n.drw-file-citations li input{margin:0}\n.drw-file-reference-source{display:block;color:var(--dsw-alias-label-secondary,#667085);font-size:11px;overflow-wrap:anywhere}\n.drw-file-reference-source a{text-decoration:underline}\n.drw-handoff-notice{margin:0 0 18px;padding:12px 14px;background:var(--dsw-alias-bg-layer-2,#f5f7fa);border:1px solid var(--dsw-alias-border-l3,#e1e5ea);border-radius:8px;font-size:13px}\n.drw-paper>.drw-handoff-notice{margin:8px 24px;flex-shrink:0}\n.drw-handoff-notice>div{display:flex;align-items:center;justify-content:space-between}\n.drw-handoff-notice ul{margin:4px 0 0;padding-inline-start:18px;display:flex;flex-wrap:wrap;gap:1px 20px;overflow-wrap:anywhere}\n";

// src/material-picker.css
var material_picker_default = '.drw-material-picker {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.drw-material-picker button,\n.drw-material-picker input,\n.drw-material-picker select {\n  font: inherit;\n}\n.drw-material-selected,\n.drw-material-results,\n.drw-material-warnings {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.drw-material-selected {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n.drw-material-selected li {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  min-width: 0;\n  max-width: 100%;\n  padding: 1px 4px 1px 8px;\n  border-radius: 7px;\n  background: var(--dsw-alias-bg-layer-1, #f7f8fa);\n  font-size: 12px;\n}\n.drw-material-selected li span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.drw-material-selected li button {\n  padding: 0 5px;\n  border: 0;\n  background: transparent;\n}\n.drw-material-library {\n  display: grid;\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n  border: 1px solid var(--dsw-alias-border-l3, #e1e5ea);\n  border-radius: 8px;\n  padding: 10px;\n}\n.drw-material-filters {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n.drw-material-filters input,\n.drw-material-filters select {\n  border: 1px solid var(--dsw-alias-border-l3, #e1e5ea);\n  background: var(--dsw-alias-bg-base, #fff);\n  color: inherit;\n  border-radius: 6px;\n  padding: 5px 7px;\n  min-width: 0;\n}\n.drw-material-filters input {\n  flex: 1;\n}\n.drw-material-results {\n  max-height: 226px;\n  overflow: auto;\n}\n.drw-material-library .drw-material-results button {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 1px 8px;\n  width: 100%;\n  border-color: transparent;\n  padding: 6px 8px;\n  text-align: left;\n}\n.drw-material-library .drw-material-results button[aria-pressed="true"] {\n  border-color: #7289d3;\n  background: var(--dsw-alias-bg-layer-1, #f7f8fa);\n}\n.drw-material-results strong,\n.drw-material-results span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.drw-material-results span {\n  grid-column: 1 / -1;\n}\n.drw-material-library p,\n.drw-material-results span,\n.drw-material-results small,\n.drw-material-warnings {\n  color: var(--dsw-alias-label-secondary, #707986);\n  font-size: 12px;\n}\n.drw-material-warnings {\n  overflow-wrap: anywhere;\n}\n.drw-material-source-help {\n  color: var(--dsw-alias-label-secondary, #707986);\n  font-size: 12px;\n}\n.drw-material-source-help summary {\n  cursor: pointer;\n}\n\n.drw-file-materials {\n  display: grid;\n  gap: 9px;\n  margin: 14px 0;\n}\n.drw-file-conversation details {\n  padding: 6px 19px;\n  border-bottom: 1px solid var(--rf-line);\n  max-height: 130px;\n  overflow: auto;\n  font-size: 12px;\n}\n.drw-file-conversation summary {\n  cursor: pointer;\n}\n.drw-file-conversation details ul {\n  padding-left: 16px;\n  margin: 3px 0;\n  overflow-wrap: anywhere;\n}\n';

// src/material-picker.jsx
var React = __toESM(require("react"), 1);
var PAPER_MATERIALS = "/research-workbench/paper-materials";
var PDF_ASSETS = "/research-workbench/literature/assets/";
var ONE_MIB = 1024 * 1024;
var MAX_REFERENCE_BYTES = 25 * ONE_MIB;
var MAX_TOTAL_BYTES = 80 * ONE_MIB;
var MAX_EXTRACTED_TEXT = 128 * 1024;
var MATERIAL_SOURCE_LABELS = {
  team: "\u56E2\u961F\u8D44\u6599",
  personal: "\u4E2A\u4EBA\u8D44\u6599",
  literature: "\u6587\u732E\u5DE5\u4F5C\u53F0",
  paper: "\u8BBA\u6587\u8349\u7A3F",
  local: "\u672C\u5730\u6587\u4EF6"
};
var EXTENT = { file: "\u539F\u6587\u4EF6", text: "\u6B63\u6587", metadata: "\u5143\u6570\u636E" };
var REPRESENTATION = { fulltext: "\u5168\u6587 PDF", metadata: "\u9898\u5F55\u4E0E\u5143\u6570\u636E", notes: "\u7B14\u8BB0", text: "\u6B63\u6587", original: "\u539F\u6587\u4EF6" };
var TEAM_GIT_READ_HELP = "\u56E2\u961F Git \u5355\u4EFD\u76F4\u8BFB\u4E0A\u9650\u4E3A 20 MiB\uFF0CGit LFS \u539F\u4EF6\u9700\u901A\u8FC7\u5176\u4ED6\u5DF2\u6388\u6743\u6765\u6E90\u9009\u7528\u3002";
function materialSourceLocation(item) {
  const origin = item.provenance;
  if (origin?.kind === "team-git") return origin.repository + " / " + origin.path;
  return item.sourcePath || origin?.path || (/^(?:[a-z]:[\\/]|[\\/])/i.test(item.path || "") ? "" : item.path) || "";
}
function teamGitMaterialLink(item) {
  const origin = item.provenance;
  if (origin?.kind !== "team-git" || !/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/i.test(origin.revision)) return "";
  const repository = /^(?:https:\/\/)?github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i.exec(origin.repository);
  const segments = origin.path?.split("/") || [];
  if (!repository || [repository[1], repository[2], ...segments].some((part) => !part || part === "." || part === ".." || /[\\\x00-\x1f\x7f]/.test(part))) return "";
  return "https://github.com/" + repository[1] + "/" + repository[2] + "/blob/" + origin.revision + "/" + segments.map(encodeURIComponent).join("/");
}
function materialSelectionKey(item) {
  const origin = item.provenance;
  if (!origin) return item.source + ":" + item.id;
  return JSON.stringify([origin.kind, origin.repository, origin.path, origin.id, representationOf(item)]);
}
function representationOf(item, filename) {
  if (item.availability === "metadata") return "metadata";
  if (item.availability === "file" && /\.pdf$/i.test(filename || item.provenance?.path || item.name)) return "fulltext";
  return item.representation || (item.availability === "text" ? "text" : "original");
}
function materialReferenceInfo(item, filename) {
  const representation = representationOf(item, filename);
  const provenance = item.provenance || (item.source === "personal" && item.path ? { kind: "personal", path: item.path.replace(/\\/g, "/") } : void 0);
  return {
    source: item.source,
    availability: item.availability,
    representation,
    provenance,
    label: (item.title || item.name)?.slice(0, 280),
    sourcePath: materialSourceLocation(item).slice(0, 1200)
  };
}
async function localPaperResponse(route, signal) {
  const response = await fetch(PAPER_MATERIALS + route, { credentials: "same-origin", signal });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw Error(data?.error || `\u65E0\u6CD5\u8BFB\u53D6\u8BBA\u6587\u8D44\u6599\uFF08HTTP ${response.status}\uFF09`);
  }
  return response;
}
function createMaterialSources(kind, extensions = [], allowedSources = []) {
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  const sources = [];
  const filterList = (data) => ({
    ...data,
    items: data.items.filter((item) => (!allowedSources.length || allowedSources.includes(item.source)) && (!extensions.length || extensions.some((extension) => item.name.toLowerCase().endsWith(extension))))
  });
  if (host && (!allowedSources.length || allowedSources.includes("team") || allowedSources.includes("personal"))) sources.push({
    label: "\u8D44\u6599\u5E93",
    host,
    kind,
    list: async () => {
      let data;
      try {
        data = await host.list({ kind, ...extensions.length ? { extensions } : {} });
      } catch (error) {
        if (kind !== "reference" || !extensions.length || !error?.message?.includes("\u6A21\u677F\u683C\u5F0F\u65E0\u6548")) throw error;
        data = await host.list({ kind });
      }
      const warnings = data.warnings || [];
      return filterList({
        ...data,
        warnings: warnings.filter((message) => message !== TEAM_GIT_READ_HELP),
        teamGitReadHelp: warnings.includes(TEAM_GIT_READ_HELP) ? TEAM_GIT_READ_HELP : ""
      });
    },
    read: (id) => host.read({ kind, id })
  });
  if (kind === "reference" && (!allowedSources.length || allowedSources.includes("literature") || allowedSources.includes("paper"))) sources.push({
    label: "\u6587\u732E\u4E0E\u8BBA\u6587",
    list: async (signal) => filterList(await (await localPaperResponse("", signal)).json()),
    read: async (id, signal) => {
      const response = await localPaperResponse("/read?id=" + encodeURIComponent(id), signal);
      const encodedName = /filename\*=UTF-8''([^;]+)/i.exec(response.headers.get("content-disposition") || "")?.[1];
      if (!encodedName) throw Error("\u8D44\u6599\u670D\u52A1\u672A\u8FD4\u56DE\u6709\u6548\u6587\u4EF6\u540D");
      return { name: decodeURIComponent(encodedName), bytes: await response.arrayBuffer() };
    }
  });
  return sources;
}
function TeamGitReadHelp({ message }) {
  return message ? /* @__PURE__ */ React.createElement("details", { className: "drw-material-source-help" }, /* @__PURE__ */ React.createElement("summary", null, "\u56E2\u961F Git \u539F\u4EF6\u8BFB\u53D6\u8BF4\u660E"), /* @__PURE__ */ React.createElement("p", null, message)) : null;
}
function createHandoffMaterials(pending) {
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  if (!host?.readUseIn || !pending?.id || !Array.isArray(pending.items)) return [];
  const sourceAdapter = {
    host,
    kind: "reference",
    handoffId: pending.id,
    async read(id) {
      const [reference] = await host.readUseIn({ id: pending.id, selectionIds: [id] });
      return reference;
    }
  };
  return pending.items.map((item) => ({ ...item, sourceAdapter }));
}
function MaterialPicker({ id, label, sources, selected, onChange, multiple = false, disabled = false, max = 10, empty = "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u8D44\u6599\u3002" }) {
  const [expanded, setExpanded] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [source, setSource] = React.useState("");
  const [result, setResult] = React.useState(null);
  const pending = React.useRef(null);
  React.useEffect(() => () => pending.current?.abort(), []);
  function load() {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setResult(null);
    Promise.allSettled(sources.map(async (adapter) => {
      const data = await adapter.list(controller.signal);
      return { ...data, items: data.items.map((item) => ({ ...item, sourceAdapter: adapter })) };
    })).then((results) => {
      if (controller.signal.aborted) return;
      const items2 = [], warnings = [];
      let teamGitReadHelp = "";
      for (const [index, entry] of results.entries()) {
        if (entry.status === "rejected") warnings.push(sources[index].label + "\uFF1A" + entry.reason.message);
        else {
          items2.push(...entry.value.items);
          warnings.push(...entry.value.warnings || []);
          teamGitReadHelp ||= entry.value.teamGitReadHelp || "";
        }
      }
      setResult({ items: [...new Map(items2.map((item) => [materialSelectionKey(item), item])).values()], warnings, teamGitReadHelp });
    });
  }
  function togglePicker() {
    if (expanded) pending.current?.abort();
    else load();
    setExpanded(!expanded);
  }
  const items = result?.items || [];
  const sourceOptions = [...new Set(items.map((item) => item.source))];
  const needle = query.trim().toLocaleLowerCase();
  const visible = items.filter((item) => (!source || item.source === source) && (!needle || [item.name, item.title, materialSourceLocation(item), item.description].some((value) => value?.toLocaleLowerCase().includes(needle))));
  const selectedKeys = new Set(selected.map(materialSelectionKey));
  function toggle(item) {
    const key = materialSelectionKey(item);
    if (selectedKeys.has(key)) onChange(selected.filter((value) => materialSelectionKey(value) !== key));
    else if (!multiple) {
      onChange([item]);
      setExpanded(false);
    } else if (selected.length < max) onChange([...selected, item]);
  }
  return /* @__PURE__ */ React.createElement("div", { className: "drw-material-picker" }, /* @__PURE__ */ React.createElement("button", { type: "button", "aria-expanded": expanded, "aria-controls": id, disabled: disabled || !sources.length, onClick: togglePicker }, label), selected.length ? /* @__PURE__ */ React.createElement("ul", { className: "drw-material-selected", "aria-label": "\u5DF2\u9009\u8D44\u6599" }, selected.map((item) => /* @__PURE__ */ React.createElement("li", { key: materialSelectionKey(item) }, /* @__PURE__ */ React.createElement("span", { title: materialSourceLocation(item) || item.name }, item.title || item.name), /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": "\u79FB\u9664 " + item.name, disabled, onClick: () => toggle(item) }, "\xD7")))) : null, expanded ? /* @__PURE__ */ React.createElement("div", { id, className: "drw-material-library", "aria-label": label, "aria-busy": !result || void 0 }, /* @__PURE__ */ React.createElement("div", { className: "drw-material-filters" }, /* @__PURE__ */ React.createElement("input", { type: "search", "aria-label": "\u641C\u7D22\u8D44\u6599", placeholder: "\u641C\u7D22\u8D44\u6599", value: query, onChange: (event) => setQuery(event.target.value) }), sourceOptions.length > 1 || source ? /* @__PURE__ */ React.createElement("select", { "aria-label": "\u8D44\u6599\u6765\u6E90", value: source, onChange: (event) => setSource(event.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\u5168\u90E8\u6765\u6E90"), sourceOptions.map((value) => /* @__PURE__ */ React.createElement("option", { key: value, value }, MATERIAL_SOURCE_LABELS[value] || value))) : null, /* @__PURE__ */ React.createElement("button", { type: "button", disabled: !result || disabled, onClick: load }, "\u5237\u65B0")), result?.warnings.length ? /* @__PURE__ */ React.createElement("ul", { className: "drw-material-warnings", role: "status" }, result.warnings.map((message, index) => /* @__PURE__ */ React.createElement("li", { key: index }, message))) : null, !result ? /* @__PURE__ */ React.createElement("p", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u8D44\u6599\u2026") : !visible.length ? /* @__PURE__ */ React.createElement("p", null, query || source ? "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u8D44\u6599\u3002" : empty) : /* @__PURE__ */ React.createElement("ul", { className: "drw-material-results" }, visible.map((item) => {
    const key = materialSelectionKey(item), checked = selectedKeys.has(key), location = materialSourceLocation(item);
    return /* @__PURE__ */ React.createElement("li", { key }, /* @__PURE__ */ React.createElement("button", { type: "button", "aria-pressed": checked, disabled: disabled || multiple && !checked && selected.length >= max, onClick: () => toggle(item) }, /* @__PURE__ */ React.createElement("strong", null, item.title || item.name), /* @__PURE__ */ React.createElement("small", null, MATERIAL_SOURCE_LABELS[item.source] || item.source, " \xB7 ", REPRESENTATION[representationOf(item)] || EXTENT[item.availability] || "\u539F\u6587\u4EF6"), location ? /* @__PURE__ */ React.createElement("span", { title: location }, location) : null, item.description ? /* @__PURE__ */ React.createElement("span", { title: item.description }, item.description) : null));
  })), visible.some((item) => item.provenance?.kind === "team-git") ? /* @__PURE__ */ React.createElement(TeamGitReadHelp, { message: result?.teamGitReadHelp }) : null, multiple && selected.length >= max ? /* @__PURE__ */ React.createElement("p", { role: "status" }, "\u6700\u591A\u9009\u62E9 ", max, " \u4EFD\u53C2\u8003\u8D44\u6599\u3002") : null) : null);
}
async function loadHostMaterials(selected, signal) {
  const entries = selected.filter((item) => item.sourceAdapter.host);
  const result = /* @__PURE__ */ new Map();
  if (!entries.length) return result;
  signal?.throwIfAborted();
  const { host } = entries[0].sourceAdapter;
  const handoff = entries.filter((item) => item.sourceAdapter.handoffId);
  const handoffId = handoff[0]?.sourceAdapter.handoffId;
  if (handoff.some((item) => item.sourceAdapter.handoffId !== handoffId)) throw Error("\u8BF7\u91CD\u65B0\u9009\u62E9\u540C\u4E00\u6279\u5E26\u5165\u8D44\u6599");
  if (entries.length === 1 && !handoffId && !host.readMany) {
    const item = entries[0];
    result.set(item, await item.sourceAdapter.read(item.id, signal));
    signal?.throwIfAborted();
    return result;
  }
  if (!handoffId && !host.readMany) throw Error("\u5F53\u524D\u684C\u9762\u8D44\u6599\u670D\u52A1\u65E0\u6CD5\u4E00\u6B21\u8BFB\u53D6\u591A\u4EFD\u8D44\u6599");
  const selections = entries.filter((item) => !item.sourceAdapter.handoffId).map((item) => ({ kind: item.sourceAdapter.kind, id: item.id }));
  const data = handoffId ? await host.readUseIn({ id: handoffId, selectionIds: handoff.map((item) => item.id), selections }) : await host.readMany({ selections });
  signal?.throwIfAborted();
  for (const item of entries) {
    const value = data.find((record) => record.kind === item.sourceAdapter.kind && record.id === item.id);
    if (!value) throw Error("\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u8D44\u6599\uFF1A" + item.name);
    result.set(item, value);
  }
  return result;
}
function readSelectedMaterial(item, signal, hostMaterials) {
  return hostMaterials?.get(item) || item.sourceAdapter.read(item.id, signal);
}
async function extractPdfText(bytes, signal) {
  if (signal?.aborted) return "";
  let task;
  const stop = () => {
    if (task) void task.destroy().catch(() => {
    });
  };
  try {
    const moduleUrl = PDF_ASSETS + "pdf.min.mjs", pdf = await import(moduleUrl);
    if (signal?.aborted) return "";
    pdf.GlobalWorkerOptions.workerSrc = PDF_ASSETS + "pdf.worker.min.mjs";
    task = pdf.getDocument({
      data: new Uint8Array(bytes.slice(0)),
      isEvalSupported: false,
      enableXfa: false,
      standardFontDataUrl: PDF_ASSETS + "standard_fonts/",
      wasmUrl: PDF_ASSETS + "wasm/"
    });
    signal?.addEventListener("abort", stop, { once: true });
    const document2 = await task.promise;
    let text = "", count = 0;
    for (let page = 1; page <= Math.min(document2.numPages, 100); page++) {
      const content = await (await document2.getPage(page)).getTextContent();
      const value = content.items.map((item) => item.str ? item.str + (item.hasEOL ? "\n" : " ") : "").join("").trim();
      if (value) text += "\n\n[\u7B2C " + page + " \u9875]\n" + value.slice(0, MAX_EXTRACTED_TEXT - text.length);
      count = page;
      if (text.length >= MAX_EXTRACTED_TEXT) break;
    }
    if (!text) return "";
    const limited = count < document2.numPages || text.length >= MAX_EXTRACTED_TEXT;
    return text.trim().slice(0, MAX_EXTRACTED_TEXT / 2) + (limited || text.trim().length > MAX_EXTRACTED_TEXT / 2 ? "\n\n[\u63D0\u53D6\u5185\u5BB9\u8FBE\u5230\u957F\u5EA6\u6216\u9875\u6570\u4E0A\u9650]" : "");
  } catch {
    return "";
  } finally {
    signal?.removeEventListener("abort", stop);
    if (task && !signal?.aborted) await task.destroy().catch(() => {
    });
  }
}
async function appendMaterialReferences(form, selected, signal, hostMaterials) {
  hostMaterials ??= await loadHostMaterials(selected, signal);
  let total = 0;
  for (const item of selected) {
    signal?.throwIfAborted();
    try {
      const { name, bytes } = await readSelectedMaterial(item, signal, hostMaterials);
      signal?.throwIfAborted();
      total += bytes.byteLength;
      if (!bytes.byteLength || bytes.byteLength > MAX_REFERENCE_BYTES || total > MAX_TOTAL_BYTES) {
        throw Error("\u53C2\u8003\u8D44\u6599\u5355\u4EFD\u6700\u5927 25 MiB\uFF0C\u5408\u8BA1\u6700\u5927 80 MiB");
      }
      const text = /\.pdf$/i.test(name) ? await extractPdfText(bytes, signal) : "";
      signal?.throwIfAborted();
      form.append("references", new Blob([bytes]), name);
      form.append("referenceInfo", JSON.stringify(materialReferenceInfo(item, name)));
      form.append("referenceText", text);
    } catch (error) {
      throw Error(item.name + "\uFF1A" + error.message, { cause: error });
    }
  }
}

// src/file-client.jsx
var css = file_client_default + material_picker_default;
var API = "/research-workbench/files";
var ACCEPT = { proposal: ".docx,.dotx", slides: ".pptx,.potx", ip: ".docx,.dotx" };
var TYPES = { proposal: "DOCX\u3001DOTX", slides: "PPTX\u3001POTX", ip: "DOCX\u3001DOTX" };
var DOCUMENT_TYPES = [
  { purpose: "project-proposal", kind: "proposal", label: "\u9879\u76EE\u7533\u62A5\u4E66" },
  { purpose: "patent-disclosure", kind: "ip", label: "\u4E13\u5229\u6280\u672F\u4EA4\u5E95\u4E66" },
  { purpose: "software-copyright", kind: "ip", label: "\u8F6F\u4EF6\u8457\u4F5C\u6743\u6750\u6599" }
];
var PURPOSE_LABELS = Object.fromEntries([
  ...DOCUMENT_TYPES.map(({ purpose, label }) => [purpose, label]),
  ["group-meeting", "\u7EC4\u4F1A\u6C47\u62A5"],
  ["competition-document", "\u53C2\u8D5B\u6587\u6863"],
  ["competition-slides", "\u53C2\u8D5B PPT"]
]);
var KIND_LABELS = { proposal: "\u9879\u76EE\u4E66", ip: "\u4E13\u5229\u4E0E\u8F6F\u8457", slides: "PPT" };
var DOCUMENT_KINDS = ["proposal", "ip"];
var TEAM_TEMPLATES = ["team"];
var REPRESENTATION_LABELS = { fulltext: "\u5168\u6587 PDF", metadata: "\u9898\u5F55", notes: "\u7B14\u8BB0", text: "\u6B63\u6587", original: "\u539F\u6587\u4EF6" };
var STORE = "research-workbench.files.v1.";
function stored(key, fallback = "") {
  try {
    return localStorage.getItem(STORE + key) || fallback;
  } catch {
    return fallback;
  }
}
function remember(key, value) {
  try {
    if (value) localStorage.setItem(STORE + key, value);
    else localStorage.removeItem(STORE + key);
  } catch {
  }
}
async function request(route, options = {}) {
  const response = await fetch(API + route, { credentials: "same-origin", ...options, headers: { ...typeof options.body === "string" ? { "content-type": "application/json" } : {}, "x-research-workbench-files": "1", ...options.headers } });
  let data;
  try {
    data = await response.json();
  } catch {
    throw Error(`\u6587\u4EF6\u670D\u52A1\u4E0D\u53EF\u7528\uFF08HTTP ${response.status}\uFF09`);
  }
  if (!response.ok || !data?.ok) throw Object.assign(Error(data?.error || "\u6587\u4EF6\u64CD\u4F5C\u5931\u8D25"), { code: data?.code });
  return data;
}
var post = (route, data = {}) => request(route, { method: "POST", body: JSON.stringify(data) });
var fileRoute = (item) => "/" + encodeURIComponent(item.id);
var readableDate = (value) => value ? new Date(value).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
function createRuntime(ctx) {
  const pending = /* @__PURE__ */ new Map();
  return {
    async ensureSession(item) {
      if (item.sessionId) return item;
      let created = pending.get(item.id);
      if (!created) {
        created = ctx.sessions.create({ cwd: item.directory });
        pending.set(item.id, created);
        created.catch(() => {
          pending.delete(item.id);
        });
      }
      const sessionId = await created;
      const result = await post(fileRoute(item) + "/session", { sessionId, revision: item.revision });
      pending.delete(item.id);
      return result.item;
    },
    async retain(item, signal) {
      const reference = ctx.sessions.retain(item.sessionId, { source: "research-workbench-file", signal });
      try {
        await reference.ready;
        return reference;
      } catch (error) {
        reference.release();
        throw error;
      }
    },
    seed(reference, draft) {
      if (!draft.trim()) return true;
      const scope = ctx.sessions.scope(reference.sessionId), conversation = scope.get("conversation");
      const input = conversation.input.for(scope);
      const saved = input.draftSnapshot.text;
      if (saved.trim()) return saved === draft;
      input.actions.setDraft(draft);
      input.actions.persistDraft();
      return true;
    }
  };
}
function BoundConversation(props) {
  const session = props.useSession((value) => value);
  const input = props.useInput((value) => value);
  props.useUpdateGuard("file-session-" + props.sessionId, !!(typeof input?.draft === "string" ? input.draft : input?.draft?.text), !!session?.running);
  return /* @__PURE__ */ React2.createElement("div", { className: "drw-file-native-chat" }, props.renderFactorySlot("conversation.content", { variant: "embedded", phase: "active", hero: false }));
}
function useMaterialHandoff(target) {
  const [pending, setPending] = React2.useState(null);
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  React2.useEffect(() => {
    if (!target || !host?.pendingUseIn) return;
    let active = true, request2 = 0;
    async function refresh() {
      const current = ++request2;
      try {
        const intent = await host.pendingUseIn();
        if (active && current === request2) setPending(intent?.target === target ? intent : null);
      } catch {
        if (active && current === request2) setPending(null);
      }
    }
    void refresh();
    window.addEventListener("deepchat-workbench-use-in", refresh);
    return () => {
      active = false;
      window.removeEventListener("deepchat-workbench-use-in", refresh);
    };
  }, [host, target]);
  async function clear(id) {
    await host.clearUseIn({ id });
    setPending((item) => item?.id === id ? null : item);
  }
  return { pending, clear };
}
function HandoffNotice({ pending, busy, onCancel, children }) {
  return /* @__PURE__ */ React2.createElement("section", { className: "drw-handoff-notice", "aria-label": "\u6765\u81EA\u8D44\u6599\u5E93\u7684\u9009\u62E9" }, /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("strong", null, "\u5DF2\u9009 ", pending.items.length, " \u4EFD\u8D44\u6599"), /* @__PURE__ */ React2.createElement("button", { type: "button", disabled: busy, onClick: onCancel }, "\u53D6\u6D88\u5E26\u5165")), children, /* @__PURE__ */ React2.createElement("ul", null, pending.items.map((item) => /* @__PURE__ */ React2.createElement("li", { key: materialSelectionKey(item), title: materialSourceLocation(item) }, item.title || item.name))));
}
function ReferenceSource({ item }) {
  const path = materialSourceLocation(item), link = teamGitMaterialLink(item);
  const representation = REPRESENTATION_LABELS[item.representation] || (item.availability === "metadata" ? "\u9898\u5F55" : item.availability === "text" ? "\u6B63\u6587" : "\u539F\u6587\u4EF6");
  return /* @__PURE__ */ React2.createElement("small", { className: "drw-file-reference-source" }, MATERIAL_SOURCE_LABELS[item.source] || item.source, " \xB7 ", representation, path ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, " \xB7 ", link ? /* @__PURE__ */ React2.createElement("a", { href: link, target: "_blank", rel: "noopener noreferrer" }, path) : path) : null);
}
function SlideCitations({ item, onUpdate, disabled, useUpdateGuard }) {
  const page = item.preview.page || 1;
  const references = item.references || [];
  const saved = item.slideCitations?.[page] || [];
  const [draft, setDraft] = React2.useState(null), [busy, setBusy] = React2.useState(false), [status, setStatus] = React2.useState("");
  const chosen = (draft || saved).filter((id) => references.some((reference) => reference.id === id));
  useUpdateGuard("citations-" + item.id + "-" + page, !!draft, busy);
  async function save() {
    setBusy(true);
    setStatus("");
    try {
      const { item: updated } = await post(fileRoute(item) + "/citations", { revision: item.revision, slide: page, referenceIds: chosen });
      onUpdate(updated);
      setDraft(null);
      setStatus("\u5DF2\u4FDD\u5B58\u672C\u9875\u5F15\u7528");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }
  return references.length ? /* @__PURE__ */ React2.createElement("details", { className: "drw-file-citations" }, /* @__PURE__ */ React2.createElement("summary", null, "\u7B2C ", page, " \u9875\u5F15\u7528\uFF08", saved.length, "\uFF09"), /* @__PURE__ */ React2.createElement("ul", null, references.map((reference) => /* @__PURE__ */ React2.createElement("li", { key: reference.id }, /* @__PURE__ */ React2.createElement("label", null, /* @__PURE__ */ React2.createElement(
    "input",
    {
      type: "checkbox",
      checked: chosen.includes(reference.id),
      disabled: disabled || busy,
      onChange: (event) => setDraft(event.target.checked ? [...chosen, reference.id] : chosen.filter((id) => id !== reference.id))
    }
  ), /* @__PURE__ */ React2.createElement("span", null, reference.label || reference.name)), /* @__PURE__ */ React2.createElement(ReferenceSource, { item: reference })))), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void save(), disabled: disabled || busy || !draft }, "\u4FDD\u5B58\u672C\u9875\u5F15\u7528"), status ? /* @__PURE__ */ React2.createElement("p", { role: "status" }, status) : null) : null;
}
function FileReferences({ item, onUpdate, useUpdateGuard, disabled }) {
  const [sources] = React2.useState(() => createMaterialSources("reference"));
  const [selected, setSelected] = React2.useState([]), [busy, setBusy] = React2.useState(false);
  const [error, setError] = React2.useState(""), [notice, setNotice] = React2.useState("");
  const active = React2.useRef(null);
  const references = item.references || [];
  useUpdateGuard("file-references-" + item.id, !!selected.length, busy);
  React2.useEffect(() => () => active.current?.abort(), []);
  async function change(referenceId) {
    if (active.current) return;
    const operation = new AbortController();
    active.current = operation;
    setBusy(true);
    setNotice("");
    setError("");
    const referenceRevision = item.referenceRevision || 0;
    const route = fileRoute(item) + "/references";
    try {
      let result;
      if (referenceId) {
        result = await request(route + "/remove", { method: "POST", signal: operation.signal, body: JSON.stringify({ referenceId, referenceRevision }) });
      } else {
        const form = new FormData();
        form.set("referenceRevision", String(referenceRevision));
        await appendMaterialReferences(form, selected, operation.signal);
        result = await request(route, { method: "POST", signal: operation.signal, body: form });
      }
      if (operation.signal.aborted) return;
      onUpdate(result.item);
      if (!referenceId) setSelected([]);
      setNotice(referenceId ? "\u5DF2\u79FB\u9664\u53C2\u8003\u8D44\u6599" : "\u5DF2\u6DFB\u52A0\u53C2\u8003\u8D44\u6599");
    } catch (failure) {
      if (operation.signal.aborted) return;
      setError(failure.message);
      if (failure.code === "CONFLICT") {
        try {
          onUpdate((await request(fileRoute(item), { signal: operation.signal })).item);
        } catch {
        }
      }
    } finally {
      if (active.current === operation) active.current = null;
      if (!operation.signal.aborted) setBusy(false);
    }
  }
  return /* @__PURE__ */ React2.createElement("section", { className: "drw-file-editor-references", "aria-label": "\u5DE5\u4F5C\u526F\u672C\u53C2\u8003\u8D44\u6599" }, /* @__PURE__ */ React2.createElement(
    MaterialPicker,
    {
      id: "drw-office-references-" + item.id,
      label: "\u6DFB\u52A0\u53C2\u8003\u8D44\u6599",
      sources,
      selected,
      onChange: setSelected,
      multiple: true,
      disabled: disabled || busy || references.length >= 10,
      max: 10 - references.length
    }
  ), selected.length ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void change(), disabled: disabled || busy }, "\u52A0\u5165\u5DE5\u4F5C\u526F\u672C") : null, references.length ? /* @__PURE__ */ React2.createElement("details", null, /* @__PURE__ */ React2.createElement("summary", null, "\u672C\u6B21\u53C2\u8003\u8D44\u6599\uFF08", references.length, "\uFF09"), /* @__PURE__ */ React2.createElement("ul", null, references.map((record) => /* @__PURE__ */ React2.createElement("li", { key: record.id }, /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("strong", null, record.label || record.name), /* @__PURE__ */ React2.createElement(ReferenceSource, { item: record })), /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u79FB\u9664 " + (record.label || record.name), disabled: disabled || busy, onClick: () => void change(record.id) }, "\u79FB\u9664"))))) : null, error ? /* @__PURE__ */ React2.createElement("p", { role: "alert" }, error) : null, notice ? /* @__PURE__ */ React2.createElement("p", { role: "status" }, notice) : null, item.app === "ppt" ? /* @__PURE__ */ React2.createElement(SlideCitations, { key: item.preview.page || 1, item, onUpdate, disabled: disabled || busy, useUpdateGuard }) : null);
}
function FileWorkspace(props) {
  const { panel, runtime, SessionProvider } = props;
  const documents = panel.kind === "documents";
  const presentations = panel.purpose === "group-meeting";
  const competition = panel.purpose?.startsWith("competition-");
  const legacy = !documents && !panel.purpose;
  const [purpose, setPurpose] = React2.useState(panel.purpose || null);
  const [choosing, setChoosing] = React2.useState(false);
  const [allRecent, setAllRecent] = React2.useState(false);
  const [items, setItems] = React2.useState([]), [selected, setSelected] = React2.useState(null);
  const documentType = DOCUMENT_TYPES.find((type) => type.purpose === purpose);
  const kind = documentType?.kind || panel.kind;
  const groupMeeting = purpose === "group-meeting";
  const draftKey = (purpose || kind) + ".draft";
  const [draft, setDraft] = React2.useState(() => documents ? "" : stored(draftKey));
  const [busy, setBusy] = React2.useState(false), [error, setError] = React2.useState(""), [notice, setNotice] = React2.useState("");
  const [reference, setReference] = React2.useState(null), [chatError, setChatError] = React2.useState("");
  const [chatAttempt, setChatAttempt] = React2.useState(0);
  const [history, setHistory] = React2.useState(false), [zoom, setZoom] = React2.useState(90), [loading, setLoading] = React2.useState(true), [drag, setDrag] = React2.useState(false);
  const [localFile, setLocalFile] = React2.useState(null);
  const [templates, setTemplates] = React2.useState([]), [materials, setMaterials] = React2.useState([]);
  const handoff = useMaterialHandoff(documents ? "existing-document" : presentations ? "group-meeting" : null);
  const templateExtensions = ACCEPT[kind] || ACCEPT.proposal;
  const templateSources = React2.useMemo(() => createMaterialSources("template", templateExtensions.split(","), groupMeeting ? TEAM_TEMPLATES : []), [templateExtensions, groupMeeting]);
  const [referenceSources] = React2.useState(() => createMaterialSources("reference"));
  const uploadRef = React2.useRef(null), recentRef = React2.useRef(null), mounted = React2.useRef(true), generation = React2.useRef(0), selectedRef = React2.useRef(null), autoRevision = React2.useRef("");
  const importing = React2.useRef(null);
  const pendingDraft = React2.useRef(null);
  const appliedHandoff = React2.useRef(null);
  selectedRef.current = selected;
  props.useUpdateGuard("file-page-" + props.conversationKey, !selected && !!(draft.trim() || localFile || templates.length || materials.length), busy);
  React2.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      generation.current++;
      importing.current?.abort();
    };
  }, []);
  React2.useEffect(() => {
    if (!handoff.pending || busy || appliedHandoff.current === handoff.pending.id) return;
    appliedHandoff.current = handoff.pending.id;
    if (selected) home();
    if (presentations && !groupMeeting) choosePurpose("group-meeting", "slides");
    if (presentations) {
      const incoming = createHandoffMaterials(handoff.pending);
      const incomingKeys = new Set(incoming.map(materialSelectionKey));
      setMaterials((current) => [...incoming, ...current.filter((item) => !item.sourceAdapter.handoffId && !incomingKeys.has(materialSelectionKey(item)))].slice(0, 10));
    }
  }, [handoff.pending?.id, busy]);
  function update(item) {
    if (!mounted.current) return;
    setSelected((current) => current?.id === item.id && current.revision <= item.revision ? item : current);
    setItems((current) => current.some((existing) => existing.id === item.id && existing.revision > item.revision) ? current : [item, ...current.filter((value) => value.id !== item.id)].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
  }
  async function show(item, seed = null) {
    const operation = ++generation.current;
    setError("");
    setNotice("");
    setHistory(false);
    setSelected(item);
    setBusy(true);
    pendingDraft.current = seed;
    setChatAttempt((value) => value + 1);
    if (legacy) remember(item.kind + ".selected", item.id);
    try {
      const bound = await runtime.ensureSession(item);
      if (!mounted.current || generation.current !== operation) return;
      update(bound);
      if (bound.preview.status === "empty") await refresh(bound, 1);
    } catch (failure) {
      if (mounted.current && generation.current === operation) setError(failure.message);
    } finally {
      if (mounted.current && generation.current === operation) setBusy(false);
    }
  }
  React2.useEffect(() => {
    let active = true;
    const kinds = documents ? DOCUMENT_KINDS : [panel.kind];
    Promise.allSettled(kinds.map((value) => request("?kind=" + value))).then((results) => {
      if (!active) return;
      const available = results.flatMap((result) => result.status === "fulfilled" ? result.value.items : []);
      const problem = results.find((result) => result.status === "rejected");
      if (problem) setError(problem.reason.message);
      setItems((current) => [...new Map([...available, ...current].map((item2) => [item2.id, item2])).values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      setLoading(false);
      if (!legacy) return;
      const id = stored(panel.kind + ".selected"), item = available.find((value) => value.id === id);
      if (item) void show(item, { text: stored(panel.kind + ".draft"), key: panel.kind + ".draft" });
    });
    return () => {
      active = false;
    };
  }, [panel.kind, documents, legacy]);
  React2.useEffect(() => {
    setReference(null);
    setChatError("");
    if (!selected?.sessionId) return;
    const controller = new AbortController();
    let held;
    const seed = pendingDraft.current;
    runtime.retain(selected, controller.signal).then((value) => {
      if (controller.signal.aborted) {
        value.release();
        return;
      }
      held = value;
      if (seed && pendingDraft.current === seed) {
        if (runtime.seed(value, seed.text)) {
          setDraft("");
          remember(seed.key, "");
        }
        pendingDraft.current = null;
      }
      setReference(value);
    }).catch((failure) => {
      if (!controller.signal.aborted) setChatError(failure.message);
    });
    return () => {
      controller.abort();
      held?.release();
    };
  }, [selected?.id, selected?.sessionId, chatAttempt]);
  React2.useEffect(() => {
    if (!selected?.id) return;
    let active = true, timer;
    const poll = async () => {
      try {
        const data = await request("/" + selected.id);
        if (active) {
          update(data.item);
          const saved = data.item.events.filter((event) => event.type === "saved").at(-1)?.at;
          const key = saved ? data.item.id + saved : "";
          if (key && key !== autoRevision.current && data.item.preview.status !== "running") {
            autoRevision.current = key;
            await refresh(data.item, data.item.preview.page || 1);
          }
        }
      } catch (failure) {
        if (active) setError(failure.message);
      }
      if (active) timer = setTimeout(poll, 2e3);
    };
    timer = setTimeout(poll, 1200);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [selected?.id]);
  function validOffice(file, fileKind) {
    const extension = "." + file.name.split(".").at(-1).toLowerCase();
    if (!ACCEPT[fileKind].split(",").includes(extension)) {
      setError("\u8BF7\u4E0A\u4F20 " + TYPES[fileKind] + "\uFF1B\u65E7\u7248\u6587\u4EF6\u8BF7\u5148\u5728 WPS \u4E2D\u53E6\u5B58\u4E3A\u65B0\u7248\u683C\u5F0F");
      return false;
    }
    if (!file.size || file.size > 80 * 1024 * 1024) {
      setError("\u8BF7\u9009\u62E9\u975E\u7A7A\u6587\u4EF6\uFF0C\u5355\u4E2A\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 80 MiB");
      return false;
    }
    return true;
  }
  function choosePurpose(next, nextKind) {
    setPurpose(next);
    setChoosing(false);
    setTemplates([]);
    setMaterials([]);
    setLocalFile(null);
    setDraft(stored((next || nextKind) + ".draft"));
    setError("");
    setNotice("");
  }
  function chooseLocal(file) {
    const fileKind = selected?.kind || kind;
    if (!file || busy || !validOffice(file, fileKind)) return;
    if (!selected) {
      if (groupMeeting) choosePurpose(null, "slides");
      setError("");
      setLocalFile(file);
      setTemplates([]);
    } else void upload(file, null, [], {
      kind: fileKind,
      purpose: selected.purpose === "group-meeting" ? null : selected.purpose
    });
  }
  async function upload(file, template, references = [], options = { kind, purpose, seed: { text: draft, key: draftKey } }) {
    if (busy || importing.current || !file && !template) return;
    const controller = new AbortController();
    importing.current = controller;
    const operation = ++generation.current;
    setBusy(true);
    setError("");
    setNotice("\u6B63\u5728\u4E0A\u4F20\u5E76\u4FDD\u7559\u539F\u4EF6\u2026");
    try {
      let data;
      if (template || references.length || options.purpose) {
        setNotice("\u6B63\u5728\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\u548C\u53C2\u8003\u8D44\u6599\u2026");
        const hostMaterials = await loadHostMaterials(template ? [template, ...references] : references, controller.signal);
        const form = new FormData();
        if (template) {
          const result = await readSelectedMaterial(template, controller.signal, hostMaterials);
          controller.signal.throwIfAborted();
          file = new File([result.bytes], result.name);
          if (!validOffice(file, options.kind)) return;
          form.set("templateSource", template.source);
          form.set("templateInfo", JSON.stringify(materialReferenceInfo(template, result.name)));
        }
        form.set("file", file);
        if (options.purpose) form.set("purpose", options.purpose);
        await appendMaterialReferences(form, references, controller.signal, hostMaterials);
        data = await request("/start?kind=" + options.kind, { method: "POST", body: form, signal: controller.signal });
      } else {
        data = await request("/upload?kind=" + options.kind + "&name=" + encodeURIComponent(file.name), { method: "POST", body: file, signal: controller.signal, headers: { "content-type": "application/octet-stream" } });
      }
      if (mounted.current && operation === generation.current) {
        if (groupMeeting && handoff.pending) await clearHandoff(handoff.pending.id);
        setLocalFile(null);
        setTemplates([]);
        setMaterials([]);
        await show(data.item, options.seed);
      }
    } catch (failure) {
      if (mounted.current && operation === generation.current) setError(failure.message);
    } finally {
      if (importing.current === controller) importing.current = null;
      if (mounted.current && operation === generation.current) {
        setNotice("");
        setBusy(false);
      }
    }
  }
  async function clearHandoff(id) {
    try {
      await handoff.clear(id);
      return true;
    } catch (failure) {
      if (mounted.current) setError(failure.message);
      return false;
    }
  }
  async function cancelHandoff() {
    if (!handoff.pending) return;
    if (await clearHandoff(handoff.pending.id)) setMaterials((current) => current.filter((item) => !item.sourceAdapter.handoffId));
  }
  async function openRecent(item) {
    const pending = documents && handoff.pending;
    if (!pending) return show(item, legacy ? { text: draft, key: draftKey } : null);
    if (busy || importing.current) return;
    const operation = new AbortController();
    importing.current = operation;
    setBusy(true);
    setError("");
    try {
      const route = fileRoute(item), form = new FormData();
      const [current] = await Promise.all([
        request(route, { signal: operation.signal }),
        appendMaterialReferences(form, createHandoffMaterials(pending), operation.signal)
      ]);
      form.set("referenceRevision", String(current.item.referenceRevision || 0));
      const result = await request(route + "/references", { method: "POST", signal: operation.signal, body: form });
      if (operation.signal.aborted) return;
      await clearHandoff(pending.id);
      if (!operation.signal.aborted) await show(result.item);
    } catch (failure) {
      if (!operation.signal.aborted) setError(failure.message);
    } finally {
      if (importing.current === operation) importing.current = null;
      if (!operation.signal.aborted) setBusy(false);
    }
  }
  async function refresh(item = selectedRef.current, page = item?.preview.page || 1) {
    if (!item) return;
    try {
      const data = await post(fileRoute(item) + "/preview", { page });
      update(data.item);
    } catch (failure) {
      if (mounted.current) setError(failure.message);
    }
  }
  async function action(name) {
    const item = selectedRef.current;
    if (!item || busy) return;
    setBusy(true);
    setError("");
    try {
      const data = await post(fileRoute(item) + "/" + name);
      update(data.item);
      if (name === "save") {
        const response = await fetch(API + fileRoute(item) + "/download", { credentials: "same-origin" });
        if (!response.ok) throw Error("\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");
        const url = URL.createObjectURL(await response.blob()), anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = item.name;
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 3e4);
        setNotice("\u5DE5\u4F5C\u526F\u672C\u5DF2\u4FDD\u5B58\u5E76\u5F00\u59CB\u4E0B\u8F7D");
      }
    } catch (failure) {
      if (mounted.current) setError(failure.message);
    } finally {
      if (mounted.current) setBusy(false);
    }
  }
  function home() {
    generation.current++;
    if (legacy) remember(panel.kind + ".selected", "");
    setSelected(null);
    setReference(null);
    choosePurpose(panel.purpose || null, panel.kind);
  }
  function dropped(event) {
    event.preventDefault();
    setDrag(false);
    if (event.dataTransfer.files.length !== 1) {
      setError("\u6BCF\u6B21\u5148\u9009\u62E9\u4E00\u4EFD\u8981\u4FEE\u6539\u7684\u6587\u4EF6");
      return;
    }
    chooseLocal(event.dataTransfer.files[0]);
  }
  const FileIcon = (selected?.kind || kind) === "slides" ? IconPresentation : IconFileText;
  const preview = selected?.preview;
  const recent = competition ? items.filter((item) => item.purpose === panel.purpose) : items;
  const showForm = !documents || !!documentType;
  const recentTitle = documents ? "\u6700\u8FD1\u6587\u6863" : panel.kind === "slides" ? "\u6700\u8FD1 PPT" : "\u6700\u8FD1\u6587\u6863";
  const templateLabel = groupMeeting ? "\u9009\u62E9\u56E2\u961F PPT \u6BCD\u7248" : kind === "slides" ? "\u4ECE\u8D44\u6599\u5E93\u9009\u62E9 PPT \u6A21\u677F" : "\u4ECE\u8D44\u6599\u5E93\u9009\u62E9 Word \u6A21\u677F";
  function showRecent() {
    setAllRecent(true);
    recentRef.current?.scrollIntoView({ block: "nearest" });
    recentRef.current?.focus({ preventScroll: true });
  }
  return /* @__PURE__ */ React2.createElement("section", { className: "drw-file-workspace", "aria-label": panel.title + "\u6587\u4EF6\u5DE5\u4F5C\u533A" }, /* @__PURE__ */ React2.createElement("input", { ref: uploadRef, type: "file", accept: ACCEPT[selected?.kind] || templateExtensions, hidden: true, "aria-label": "\u4E0A\u4F20\u6587\u4EF6\u6216\u6A21\u677F", onChange: (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    chooseLocal(file);
  } }), /* @__PURE__ */ React2.createElement("header", { className: "drw-file-page-header" }, /* @__PURE__ */ React2.createElement("h1", null, panel.title), /* @__PURE__ */ React2.createElement("div", null, selected ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: home, disabled: busy }, /* @__PURE__ */ React2.createElement(IconArrowLeft, { size: 17 }), "\u8FD4\u56DE\u6587\u4EF6") : props.onBack ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: props.onBack, disabled: busy }, /* @__PURE__ */ React2.createElement(IconArrowLeft, { size: 17 }), props.backLabel) : null, /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: props.onReturnChat }, "\u8FD4\u56DE\u804A\u5929"))), error ? /* @__PURE__ */ React2.createElement("div", { role: "alert", className: "drw-file-banner is-error" }, error, /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u5173\u95ED\u9519\u8BEF\u63D0\u793A", onClick: () => setError("") }, /* @__PURE__ */ React2.createElement(IconX, { size: 17 }))) : null, notice ? /* @__PURE__ */ React2.createElement("div", { role: "status", className: "drw-file-banner" }, notice) : null, selected?.readOnly ? /* @__PURE__ */ React2.createElement("div", { role: "alert", className: "drw-file-banner is-error" }, /* @__PURE__ */ React2.createElement("span", null, "\u5DE5\u4F5C\u526F\u672C\u53EA\u8BFB\u6216\u88AB\u5176\u4ED6 Office / WPS \u7A97\u53E3\u5360\u7528\u3002\u5173\u95ED\u5360\u7528\u7A97\u53E3\u540E\u5237\u65B0\u9884\u89C8\uFF0C\u6216\u4E0B\u8F7D\u526F\u672C\u91CD\u65B0\u4E0A\u4F20\u3002"), /* @__PURE__ */ React2.createElement("a", { href: API + fileRoute(selected) + "/download", download: selected.name }, "\u4E0B\u8F7D\u5DF2\u4FDD\u5B58\u526F\u672C")) : null, !selected ? /* @__PURE__ */ React2.createElement("main", { className: "drw-file-entry" }, handoff.pending ? /* @__PURE__ */ React2.createElement(HandoffNotice, { pending: presentations ? { ...handoff.pending, items: materials.filter((item) => item.sourceAdapter.handoffId === handoff.pending.id) } : handoff.pending, busy, onCancel: () => void cancelHandoff() }, documents ? /* @__PURE__ */ React2.createElement("p", null, "\u4ECE\u4E0B\u9762\u6253\u5F00\u4E00\u4E2A\u5DF2\u6709\u6587\u6863\uFF0C\u5C06\u6240\u9009\u8D44\u6599\u52A0\u5165\u8BE5\u6587\u6863\u3002") : null) : null, documents && !documentType ? /* @__PURE__ */ React2.createElement("section", { className: "drw-file-document-start", "aria-label": "\u65B0\u5EFA\u6587\u6863" }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "drw-file-primary", "aria-expanded": choosing, "aria-controls": "drw-document-types", onClick: () => setChoosing((value) => !value), disabled: !!handoff.pending }, /* @__PURE__ */ React2.createElement(IconPlus, { size: 18 }), "\u65B0\u5EFA\u6587\u6863"), choosing ? /* @__PURE__ */ React2.createElement("div", { className: "drw-file-choices", id: "drw-document-types", role: "group", "aria-label": "\u6587\u6863\u7C7B\u578B" }, DOCUMENT_TYPES.map((type) => /* @__PURE__ */ React2.createElement("button", { type: "button", key: type.purpose, onClick: () => choosePurpose(type.purpose, type.kind) }, type.label))) : null) : null, showForm ? /* @__PURE__ */ React2.createElement("section", { className: "drw-file-start-card" + (groupMeeting ? " drw-file-group" : "") }, groupMeeting ? /* @__PURE__ */ React2.createElement("h2", null, "\u7EC4\u4F1A\u6C47\u62A5") : documentType ? /* @__PURE__ */ React2.createElement("div", { className: "drw-file-section-heading" }, /* @__PURE__ */ React2.createElement("h2", null, documentType.label), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => {
    choosePurpose(null, panel.kind);
    setChoosing(true);
  }, disabled: busy }, "\u66F4\u6362\u6587\u6863\u7C7B\u578B")) : presentations ? /* @__PURE__ */ React2.createElement("h2", null, "\u4ECE PPT \u6587\u4EF6\u5F00\u59CB") : null, /* @__PURE__ */ React2.createElement("div", { className: "drw-file-materials" }, templateSources.length ? /* @__PURE__ */ React2.createElement(MaterialPicker, { key: draftKey + ".template", id: "drw-" + kind + "-templates", label: templateLabel, sources: templateSources, selected: templates, onChange: (value) => {
    setTemplates(value);
    if (value.length) setLocalFile(null);
  }, disabled: busy, empty: groupMeeting ? "\u5F53\u524D\u53EF\u8BBF\u95EE\u7684\u56E2\u961F\u8D44\u6599\u4E2D\u6CA1\u6709 PPT \u6BCD\u7248\u3002" : void 0 }) : groupMeeting ? /* @__PURE__ */ React2.createElement("p", { className: "drw-file-muted" }, "\u5F53\u524D\u684C\u9762\u8D44\u6599\u5E93\u4E0D\u53EF\u7528\u3002") : null, /* @__PURE__ */ React2.createElement(MaterialPicker, { key: draftKey + ".references", id: "drw-" + kind + "-references", label: "\u6DFB\u52A0\u53C2\u8003\u8D44\u6599", sources: referenceSources, selected: materials, onChange: setMaterials, disabled: busy, multiple: true })), !groupMeeting ? /* @__PURE__ */ React2.createElement("button", { type: "button", className: "drw-file-drop" + (drag ? " is-dragging" : ""), disabled: busy, onClick: () => uploadRef.current?.click(), onDragOver: (event) => {
    event.preventDefault();
    setDrag(true);
  }, onDragLeave: () => setDrag(false), onDrop: dropped }, /* @__PURE__ */ React2.createElement(IconUpload, { size: 19, stroke: 1.6 }), /* @__PURE__ */ React2.createElement("strong", null, "\u4E0A\u4F20\u6587\u4EF6\u6216\u6A21\u677F"), /* @__PURE__ */ React2.createElement("span", null, TYPES[kind])) : null, localFile ? /* @__PURE__ */ React2.createElement("ul", { className: "drw-material-selected", "aria-label": "\u5DF2\u9009\u672C\u5730\u6587\u4EF6" }, /* @__PURE__ */ React2.createElement("li", null, /* @__PURE__ */ React2.createElement("span", null, localFile.name), /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u79FB\u9664 " + localFile.name, disabled: busy, onClick: () => setLocalFile(null) }, "\xD7"))) : null, /* @__PURE__ */ React2.createElement("div", { className: "drw-file-entry-composer" }, /* @__PURE__ */ React2.createElement("textarea", { "aria-label": groupMeeting ? "\u8865\u5145\u7EC4\u4F1A\u8981\u6C42" : "\u63CF\u8FF0\u6587\u4EF6\u4FEE\u6539\u8981\u6C42", maxLength: 12e3, placeholder: groupMeeting ? "\u8865\u5145\u7EC4\u4F1A\u8981\u6C42\uFF08\u53EF\u9009\uFF09" : "\u63CF\u8FF0\u9700\u8981\u4FEE\u6539\u6216\u8865\u5145\u7684\u5185\u5BB9\uFF08\u53EF\u9009\uFF09", value: draft, onChange: (event) => {
    setDraft(event.target.value);
    remember(draftKey, event.target.value);
  } }), /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("button", { className: "drw-file-primary drw-file-start", type: "button", disabled: busy || !localFile && !templates.length, onClick: () => void upload(localFile, templates[0], materials) }, groupMeeting ? "\u521B\u5EFA\u7EC4\u4F1A PPT" : "\u6253\u5F00\u5DE5\u4F5C\u526F\u672C")))) : null, presentations ? /* @__PURE__ */ React2.createElement("nav", { className: "drw-file-alternatives", "aria-label": "\u5176\u4ED6 PPT \u64CD\u4F5C" }, groupMeeting ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => choosePurpose(null, "slides"), disabled: busy || !!handoff.pending }, "\u9009\u7528\u5176\u4ED6 PPT \u6A21\u677F"), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => uploadRef.current?.click(), disabled: busy || !!handoff.pending }, "\u672C\u5730\u4E0A\u4F20")) : /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => choosePurpose("group-meeting", "slides"), disabled: busy }, "\u8FD4\u56DE\u7EC4\u4F1A\u6C47\u62A5"), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: showRecent, disabled: busy }, "\u6253\u5F00\u5DF2\u6709\u6587\u4EF6")) : null, /* @__PURE__ */ React2.createElement("section", { className: "drw-file-recent", "aria-label": recentTitle, ref: recentRef, tabIndex: -1 }, /* @__PURE__ */ React2.createElement("h2", null, recentTitle), loading ? /* @__PURE__ */ React2.createElement("p", { role: "status", className: "drw-file-muted" }, "\u6B63\u5728\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\u2026") : !recent.length ? /* @__PURE__ */ React2.createElement("p", { className: "drw-file-muted" }, documents ? "\u6682\u65E0\u6700\u8FD1\u6587\u6863\u3002\u53EF\u65B0\u5EFA\u6587\u6863\u3002" : panel.kind === "slides" ? "\u6682\u65E0\u6700\u8FD1 PPT\u3002" : "\u6682\u65E0\u6700\u8FD1\u6587\u6863\u3002") : (allRecent ? recent : recent.slice(0, 8)).map((item) => /* @__PURE__ */ React2.createElement("button", { type: "button", key: item.id, disabled: busy || presentations && !!handoff.pending, onClick: () => void openRecent(item) }, /* @__PURE__ */ React2.createElement(FileIcon, { size: 21 }), /* @__PURE__ */ React2.createElement("strong", null, item.name), /* @__PURE__ */ React2.createElement("span", null, PURPOSE_LABELS[item.purpose] || KIND_LABELS[item.kind], " \xB7 ", readableDate(item.updatedAt)))), recent.length > 8 ? /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-expanded": allRecent, onClick: () => setAllRecent((value) => !value) }, allRecent ? "\u6536\u8D77\u6587\u4EF6" : "\u67E5\u770B\u5168\u90E8\u6587\u4EF6") : null), props.children) : /* @__PURE__ */ React2.createElement("main", { className: "drw-file-working" }, /* @__PURE__ */ React2.createElement("div", { className: "drw-file-toolbar" }, /* @__PURE__ */ React2.createElement("div", { className: "drw-file-identity" }, /* @__PURE__ */ React2.createElement(FileIcon, { size: 30 }), /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("strong", null, selected.name), /* @__PURE__ */ React2.createElement("span", { title: selected.path }, "\u5DE5\u4F5C\u526F\u672C \xB7 ", selected.path))), /* @__PURE__ */ React2.createElement("div", { className: "drw-file-actions" }, /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => uploadRef.current?.click(), disabled: busy }, "\u4E0A\u4F20\u53E6\u4E00\u4EFD"), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void action("open"), disabled: busy || !selected.officeAvailable }, /* @__PURE__ */ React2.createElement(IconExternalLink, { size: 17 }), "\u5728 WPS / Office \u4E2D\u6253\u5F00"), /* @__PURE__ */ React2.createElement("button", { className: "drw-file-primary", type: "button", onClick: () => void action("save"), disabled: busy || !selected.officeAvailable }, /* @__PURE__ */ React2.createElement(IconDownload, { size: 17 }), "\u4FDD\u5B58\u5E76\u4E0B\u8F7D"))), /* @__PURE__ */ React2.createElement("div", { className: "drw-file-columns" }, /* @__PURE__ */ React2.createElement("section", { className: "drw-file-preview", "aria-label": "\u6587\u6863\u9884\u89C8" }, /* @__PURE__ */ React2.createElement("div", { className: "drw-file-preview-canvas" }, preview?.revision > 0 ? /* @__PURE__ */ React2.createElement("img", { key: selected.id, src: API + fileRoute(selected) + "/image?v=" + preview.revision, alt: selected.name + "\u7B2C" + preview.page + "\u9875\u9884\u89C8", style: { width: zoom + "%" } }) : /* @__PURE__ */ React2.createElement("div", { className: "drw-file-preview-empty" }, /* @__PURE__ */ React2.createElement(FileIcon, { size: 42, stroke: 1.4 }), /* @__PURE__ */ React2.createElement("strong", null, preview?.status === "running" ? "\u6B63\u5728\u751F\u6210\u9875\u9762\u9884\u89C8\u2026" : "\u8FD8\u6CA1\u6709\u9875\u9762\u9884\u89C8"), /* @__PURE__ */ React2.createElement("p", null, preview?.error || "\u9884\u89C8\u4F7F\u7528\u672C\u673A Office / WPS \u7684\u5B9E\u9645\u6392\u7248\u3002"), preview?.status !== "running" ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void refresh() }, "\u751F\u6210\u9884\u89C8") : null)), preview?.error && preview.revision > 0 ? /* @__PURE__ */ React2.createElement("p", { role: "alert", className: "drw-file-preview-error" }, preview.error) : null, /* @__PURE__ */ React2.createElement("footer", null, /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void refresh(), disabled: preview?.status === "running" }, /* @__PURE__ */ React2.createElement(IconRefresh, { size: 17 }), preview?.status === "running" ? "\u9884\u89C8\u751F\u6210\u4E2D\u2026" : "\u5237\u65B0\u9884\u89C8"), /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u4E0A\u4E00\u9875", disabled: (preview?.page || 1) <= 1 || preview?.status === "running", onClick: () => void refresh(selected, preview.page - 1) }, /* @__PURE__ */ React2.createElement(IconChevronLeft, { size: 17 })), /* @__PURE__ */ React2.createElement("span", null, "\u7B2C ", preview?.page || 1, preview?.total ? " / " + preview.total : "", " \u9875"), /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u4E0B\u4E00\u9875", disabled: preview?.status === "running" || !!preview?.total && preview.page >= preview.total, onClick: () => void refresh(selected, (preview?.page || 1) + 1) }, /* @__PURE__ */ React2.createElement(IconChevronRight, { size: 17 }))), /* @__PURE__ */ React2.createElement("select", { "aria-label": "\u9884\u89C8\u7F29\u653E", value: zoom, onChange: (event) => setZoom(Number(event.target.value)) }, /* @__PURE__ */ React2.createElement("option", { value: 70 }, "70%"), /* @__PURE__ */ React2.createElement("option", { value: 90 }, "90%"), /* @__PURE__ */ React2.createElement("option", { value: 100 }, "100%")))), /* @__PURE__ */ React2.createElement("section", { className: "drw-file-conversation", "aria-label": "\u4E0E AI \u4E00\u8D77\u4FEE\u6539", inert: busy || void 0, "aria-busy": busy || void 0 }, /* @__PURE__ */ React2.createElement("header", null, /* @__PURE__ */ React2.createElement("h2", null, "\u4E0E AI \u4E00\u8D77\u4FEE\u6539"), selected.templateSource ? /* @__PURE__ */ React2.createElement("p", null, MATERIAL_SOURCE_LABELS[selected.templateSource], "\u6A21\u677F \xB7 ", selected.templateMaterial?.label || selected.originalName) : null, selected.templateMaterial ? /* @__PURE__ */ React2.createElement(ReferenceSource, { item: selected.templateMaterial }) : null), /* @__PURE__ */ React2.createElement(FileReferences, { key: selected.id, item: selected, onUpdate: update, useUpdateGuard: props.useUpdateGuard, disabled: busy }), chatError ? /* @__PURE__ */ React2.createElement("div", { role: "alert", className: "drw-file-chat-empty" }, /* @__PURE__ */ React2.createElement("p", null, "\u65E0\u6CD5\u6253\u5F00\u4FEE\u6539\u4F1A\u8BDD\uFF1A", chatError), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void show(selected, pendingDraft.current) }, "\u91CD\u8BD5\u4F1A\u8BDD")) : reference && SessionProvider ? /* @__PURE__ */ React2.createElement(SessionProvider, { session: reference }, props.renderSlot(props.conversationKey, {})) : /* @__PURE__ */ React2.createElement("div", { className: "drw-file-chat-empty" }, /* @__PURE__ */ React2.createElement("p", null, error ? "\u6587\u4EF6\u5DF2\u7ECF\u4FDD\u5B58\uFF1B\u4FEE\u590D\u4E0A\u8FF0\u95EE\u9898\u540E\u53EF\u7EE7\u7EED\u3002" : "\u6B63\u5728\u8FDE\u63A5 DSH \u4FEE\u6539\u4F1A\u8BDD\u2026"), error ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void show(selected, pendingDraft.current) }, "\u91CD\u8BD5\u8FDE\u63A5") : null))), /* @__PURE__ */ React2.createElement("div", { className: "drw-file-status" }, /* @__PURE__ */ React2.createElement("span", null, selected.events.filter((event) => ["saved", "edited", "uploaded"].includes(event.type)).at(-1)?.message), /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-expanded": history, onClick: () => setHistory((value) => !value) }, /* @__PURE__ */ React2.createElement(IconHistory, { size: 16 }), "\u6587\u4EF6\u8BB0\u5F55"), /* @__PURE__ */ React2.createElement("a", { href: API + fileRoute(selected) + "/original", download: selected.originalName }, "\u4E0B\u8F7D\u4E0A\u4F20\u539F\u4EF6")), history ? /* @__PURE__ */ React2.createElement("section", { className: "drw-file-history", "aria-label": "\u6587\u4EF6\u8BB0\u5F55" }, /* @__PURE__ */ React2.createElement("header", null, /* @__PURE__ */ React2.createElement("strong", null, "\u6587\u4EF6\u8BB0\u5F55"), /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u5173\u95ED\u6587\u4EF6\u8BB0\u5F55", onClick: () => setHistory(false) }, /* @__PURE__ */ React2.createElement(IconX, { size: 17 }))), [...selected.events].reverse().map((event, index) => /* @__PURE__ */ React2.createElement("p", { key: index, className: event.type === "error" ? "is-error" : "" }, /* @__PURE__ */ React2.createElement("time", null, readableDate(event.at)), event.message))) : null));
}
/*! Bundled license information:

@tabler/icons-react/dist/esm/defaultAttributes.mjs:
@tabler/icons-react/dist/esm/createReactComponent.mjs:
@tabler/icons-react/dist/esm/icons/IconArrowLeft.mjs:
@tabler/icons-react/dist/esm/icons/IconChevronLeft.mjs:
@tabler/icons-react/dist/esm/icons/IconChevronRight.mjs:
@tabler/icons-react/dist/esm/icons/IconDownload.mjs:
@tabler/icons-react/dist/esm/icons/IconExternalLink.mjs:
@tabler/icons-react/dist/esm/icons/IconFileText.mjs:
@tabler/icons-react/dist/esm/icons/IconHistory.mjs:
@tabler/icons-react/dist/esm/icons/IconPlus.mjs:
@tabler/icons-react/dist/esm/icons/IconPresentation.mjs:
@tabler/icons-react/dist/esm/icons/IconRefresh.mjs:
@tabler/icons-react/dist/esm/icons/IconUpload.mjs:
@tabler/icons-react/dist/esm/icons/IconX.mjs:
@tabler/icons-react/dist/esm/tabler-icons-react.mjs:
  (**
   * @license @tabler/icons-react v3.50.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

return module.exports; })(require);
/* FILE_WORKSPACE_END */
      let researchClient = null;
      /* RESEARCH_EXTENSION_BEGIN */
researchClient = (function(require) { var module = { exports: {} }; var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/research-client.jsx
var research_client_exports = {};
__export(research_client_exports, {
  CompetitionIcon: () => IconTrophy,
  CompetitionPage: () => CompetitionPage,
  LiteratureIcon: () => IconBooks,
  LiteraturePage: () => LiteraturePage,
  ServerIcon: () => IconServer,
  ServersPage: () => ServersPage,
  css: () => css
});
module.exports = __toCommonJS(research_client_exports);
var React3 = __toESM(require("react"), 1);

// node_modules/@tabler/icons-react/dist/esm/createReactComponent.mjs
var import_react = require("react");

// node_modules/@tabler/icons-react/dist/esm/defaultAttributes.mjs
var defaultAttributes = {
  outline: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  },
  filled: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    stroke: "none"
  }
};

// node_modules/@tabler/icons-react/dist/esm/createReactComponent.mjs
var createReactComponent = (type, iconName, iconNamePascal, iconNode) => {
  const Component = (0, import_react.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      stroke = 2,
      title,
      className,
      children,
      ...rest
    }, ref) => (0, import_react.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes[type],
        width: size,
        height: size,
        className: [`tabler-icon`, `tabler-icon-${iconName}`, className].filter(Boolean).join(" "),
        ...type === "filled" ? {
          fill: color
        } : {
          strokeWidth: stroke,
          stroke: color
        },
        ...rest
      },
      [
        title && (0, import_react.createElement)("title", { key: "svg-title" }, title),
        ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    )
  );
  Component.displayName = `${iconNamePascal}`;
  return Component;
};

// node_modules/@tabler/icons-react/dist/esm/icons/IconBooks.mjs
var __iconNode = [["path", { "d": "M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14", "key": "svg-0" }], ["path", { "d": "M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14", "key": "svg-1" }], ["path", { "d": "M5 8h4", "key": "svg-2" }], ["path", { "d": "M9 16h4", "key": "svg-3" }], ["path", { "d": "M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041", "key": "svg-4" }], ["path", { "d": "M14 9l4 -1", "key": "svg-5" }], ["path", { "d": "M16 16l3.923 -.98", "key": "svg-6" }]];
var IconBooks = createReactComponent("outline", "books", "Books", __iconNode);

// node_modules/@tabler/icons-react/dist/esm/icons/IconChevronLeft.mjs
var __iconNode2 = [["path", { "d": "M15 6l-6 6l6 6", "key": "svg-0" }]];
var IconChevronLeft = createReactComponent("outline", "chevron-left", "ChevronLeft", __iconNode2);

// node_modules/@tabler/icons-react/dist/esm/icons/IconChevronRight.mjs
var __iconNode3 = [["path", { "d": "M9 6l6 6l-6 6", "key": "svg-0" }]];
var IconChevronRight = createReactComponent("outline", "chevron-right", "ChevronRight", __iconNode3);

// node_modules/@tabler/icons-react/dist/esm/icons/IconDownload.mjs
var __iconNode4 = [["path", { "d": "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2", "key": "svg-0" }], ["path", { "d": "M7 11l5 5l5 -5", "key": "svg-1" }], ["path", { "d": "M12 4l0 12", "key": "svg-2" }]];
var IconDownload = createReactComponent("outline", "download", "Download", __iconNode4);

// node_modules/@tabler/icons-react/dist/esm/icons/IconExternalLink.mjs
var __iconNode5 = [["path", { "d": "M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6", "key": "svg-0" }], ["path", { "d": "M11 13l9 -9", "key": "svg-1" }], ["path", { "d": "M15 4h5v5", "key": "svg-2" }]];
var IconExternalLink = createReactComponent("outline", "external-link", "ExternalLink", __iconNode5);

// node_modules/@tabler/icons-react/dist/esm/icons/IconPlus.mjs
var __iconNode6 = [["path", { "d": "M12 5l0 14", "key": "svg-0" }], ["path", { "d": "M5 12l14 0", "key": "svg-1" }]];
var IconPlus = createReactComponent("outline", "plus", "Plus", __iconNode6);

// node_modules/@tabler/icons-react/dist/esm/icons/IconRefresh.mjs
var __iconNode7 = [["path", { "d": "M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4", "key": "svg-0" }], ["path", { "d": "M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4", "key": "svg-1" }]];
var IconRefresh = createReactComponent("outline", "refresh", "Refresh", __iconNode7);

// node_modules/@tabler/icons-react/dist/esm/icons/IconSearch.mjs
var __iconNode8 = [["path", { "d": "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", "key": "svg-0" }], ["path", { "d": "M21 21l-6 -6", "key": "svg-1" }]];
var IconSearch = createReactComponent("outline", "search", "Search", __iconNode8);

// node_modules/@tabler/icons-react/dist/esm/icons/IconServer.mjs
var __iconNode9 = [["path", { "d": "M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2", "key": "svg-0" }], ["path", { "d": "M3 15a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -2", "key": "svg-1" }], ["path", { "d": "M7 8l0 .01", "key": "svg-2" }], ["path", { "d": "M7 16l0 .01", "key": "svg-3" }]];
var IconServer = createReactComponent("outline", "server", "Server", __iconNode9);

// node_modules/@tabler/icons-react/dist/esm/icons/IconShieldCheck.mjs
var __iconNode10 = [["path", { "d": "M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06", "key": "svg-0" }], ["path", { "d": "M15 19l2 2l4 -4", "key": "svg-1" }]];
var IconShieldCheck = createReactComponent("outline", "shield-check", "ShieldCheck", __iconNode10);

// node_modules/@tabler/icons-react/dist/esm/icons/IconStar.mjs
var __iconNode11 = [["path", { "d": "M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245", "key": "svg-0" }]];
var IconStar = createReactComponent("outline", "star", "Star", __iconNode11);

// node_modules/@tabler/icons-react/dist/esm/icons/IconTerminal2.mjs
var __iconNode12 = [["path", { "d": "M8 9l3 3l-3 3", "key": "svg-0" }], ["path", { "d": "M13 15l3 0", "key": "svg-1" }], ["path", { "d": "M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -12", "key": "svg-2" }]];
var IconTerminal2 = createReactComponent("outline", "terminal-2", "Terminal2", __iconNode12);

// node_modules/@tabler/icons-react/dist/esm/icons/IconTrophy.mjs
var __iconNode13 = [["path", { "d": "M8 21l8 0", "key": "svg-0" }], ["path", { "d": "M12 17l0 4", "key": "svg-1" }], ["path", { "d": "M7 4l10 0", "key": "svg-2" }], ["path", { "d": "M17 4v8a5 5 0 0 1 -10 0v-8", "key": "svg-3" }], ["path", { "d": "M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "key": "svg-4" }], ["path", { "d": "M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "key": "svg-5" }]];
var IconTrophy = createReactComponent("outline", "trophy", "Trophy", __iconNode13);

// node_modules/@tabler/icons-react/dist/esm/icons/IconX.mjs
var __iconNode14 = [["path", { "d": "M18 6l-12 12", "key": "svg-0" }], ["path", { "d": "M6 6l12 12", "key": "svg-1" }]];
var IconX = createReactComponent("outline", "x", "X", __iconNode14);

// src/research-client.css
var research_client_default = '.drw-extension-page{height:100%;overflow:auto;padding:30px 32px 40px;color:var(--dsw-alias-label-primary,#202733);background:var(--dsw-alias-bg-layer-1,#fff);font:14px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;container-type:inline-size}.drw-extension-page *{box-sizing:border-box}.drw-extension-page h1,.drw-extension-page h2,.drw-extension-page h3,.drw-extension-page p{margin:0}.drw-extension-page h1{font-size:26px;line-height:1.3}.drw-extension-page h2{font-size:18px}.drw-extension-page h3{font-size:15px}.drw-extension-page button,.drw-extension-page input,.drw-extension-page select,.drw-extension-page textarea{font:inherit;color:inherit}.drw-extension-page button{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--dsw-alias-border-l3,#dce0e6);background:var(--dsw-alias-bg-layer-1,#fff);border-radius:8px;padding:7px 12px;min-height:35px;cursor:pointer}.drw-extension-page button:disabled{opacity:.5;cursor:not-allowed}.drw-extension-page button:focus-visible,.drw-extension-page input:focus-visible,.drw-extension-page select:focus-visible,.drw-extension-page textarea:focus-visible,.drw-extension-page a:focus-visible{outline:2px solid #526de5;outline-offset:3px}.drw-extension-page .drw-extension-primary{color:#fff;background:#202733;border-color:#202733}.drw-extension-page label{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--dsw-alias-label-secondary,#667085)}.drw-extension-page input,.drw-extension-page textarea,.drw-extension-page select{border:1px solid var(--dsw-alias-border-l3,#dce0e6);border-radius:7px;padding:8px 10px;background:var(--dsw-alias-bg-layer-1,#fff);width:100%;min-width:0;color:var(--dsw-alias-label-primary,#202733)}.drw-extension-page textarea{resize:vertical}.drw-extension-page a{color:#4364bd;text-decoration:none;display:inline-flex;align-items:center;gap:4px}.drw-extension-page a:hover{text-decoration:underline}.drw-extension-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:26px}.drw-extension-heading p{color:var(--dsw-alias-label-secondary,#667085);margin-top:8px;max-width:650px}.drw-extension-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.drw-extension-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid var(--dsw-alias-border-l3,#e4e7ec);border-radius:10px;margin-bottom:24px}.drw-extension-stats>div{padding:16px 20px;display:flex;flex-direction:column}.drw-extension-stats strong{font-size:25px;font-weight:600}.drw-extension-stats span{color:var(--dsw-alias-label-secondary,#667085);font-size:12px}.drw-extension-filters{display:grid;grid-template-columns:2fr repeat(3,minmax(0,1fr));gap:12px}.drw-extension-checks{display:flex;gap:22px;flex-wrap:wrap;margin:14px 0}.drw-extension-checks label{flex-direction:row;align-items:center}.drw-extension-checks input{width:auto}.drw-extension-source{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--dsw-alias-label-secondary,#667085);font-size:11px;margin:20px 0 12px}.drw-extension-warning{border:1px solid #e5cf96;background:var(--dsw-alias-bg-layer-2,#fffbf1);padding:12px 15px;margin:14px 0;border-radius:8px;overflow-wrap:anywhere}.drw-extension-empty{text-align:center;padding:58px 20px;color:var(--dsw-alias-label-secondary,#667085)}.drw-extension-empty h2{margin:16px 0 7px}.drw-extension-empty button{margin-top:18px}.drw-extension-footnote{border-top:1px solid var(--dsw-alias-border-l3,#e4e7ec);padding-top:18px;margin-top:24px;color:var(--dsw-alias-label-secondary,#667085);font-size:11px}.drw-extension-note{color:var(--dsw-alias-label-secondary,#667085);font-size:12px;line-height:1.7}.drw-competition-list{border-top:1px solid var(--dsw-alias-border-l3,#e4e7ec)}.drw-competition-row{display:grid;grid-template-columns:28px minmax(0,1fr) 220px;gap:14px;padding:20px 0;border-bottom:1px solid var(--dsw-alias-border-l3,#e4e7ec)}.drw-extension-page .drw-extension-star{padding:3px;border:0;min-height:0;height:30px;color:var(--dsw-alias-label-secondary,#8a94a3)}.drw-extension-page .drw-extension-star.active{color:#c68a1f}.drw-competition-main{min-width:0}.drw-competition-main h2{font-size:15px;line-height:1.5;overflow-wrap:anywhere}.drw-competition-main p{font-size:12px;color:var(--dsw-alias-label-secondary,#667085);margin:6px 0}.drw-competition-main a{font-size:12px;margin-top:6px}.drw-extension-tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}.drw-extension-tags span{background:var(--dsw-alias-bg-layer-2,#f3f5f8);border-radius:4px;padding:2px 7px;font-size:10px;color:var(--dsw-alias-label-secondary,#667085)}.drw-competition-dates{display:flex;gap:18px;justify-content:flex-end;flex-wrap:wrap}.drw-competition-dates>div{display:flex;flex-direction:column;gap:4px;align-items:flex-end}.drw-competition-dates span,.drw-competition-dates small{font-size:11px;color:var(--dsw-alias-label-secondary,#667085)}.drw-competition-dates strong{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}\n.drw-server-layout{display:grid;grid-template-columns:235px minmax(0,1fr);gap:24px;border-top:1px solid var(--dsw-alias-border-l3,#e4e7ec);padding-top:22px}.drw-server-list{display:flex;flex-direction:column;gap:9px;min-width:0}.drw-extension-page .drw-server-list>button{width:100%;justify-content:flex-start;text-align:left;gap:12px;padding:12px}.drw-server-list>button.selected{background:var(--dsw-alias-bg-layer-2,#f3f5f8);border-color:#a6b8ed}.drw-server-list>button>span{display:flex;flex-direction:column;min-width:0}.drw-server-list small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;color:var(--dsw-alias-label-secondary,#667085)}.drw-server-main{min-width:0}.drw-server-detail-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;flex-wrap:wrap}.drw-server-detail-heading p,.drw-server-detail-heading small{font-size:12px;color:var(--dsw-alias-label-secondary,#667085);overflow-wrap:anywhere}.drw-server-connection-status{padding:12px 0;font-size:12px;overflow-wrap:anywhere}.drw-server-trust{display:flex;gap:12px;background:var(--dsw-alias-bg-layer-2,#f5f7fb);border:1px solid #b7c7ee;padding:16px;border-radius:9px;margin-bottom:18px}.drw-server-trust>svg{flex-shrink:0}.drw-server-trust p{font-size:12px;color:var(--dsw-alias-label-secondary,#667085);margin:7px 0}.drw-server-trust code{display:block;overflow-wrap:anywhere;word-break:break-all;font-size:12px;margin-bottom:12px}.drw-server-form{padding:22px;border:1px solid var(--dsw-alias-border-l3,#dce0e6);border-radius:10px;margin:0 0 24px}.drw-server-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0}.drw-server-form>.drw-extension-actions{margin-top:16px}.drw-gpu-table{overflow:auto;border:1px solid var(--dsw-alias-border-l3,#e4e7ec);border-radius:8px;margin:10px 0 22px}.drw-gpu-table table{width:100%;border-collapse:collapse;font-size:12px;white-space:nowrap}.drw-gpu-table th,.drw-gpu-table td{padding:10px;text-align:left;border-bottom:1px solid var(--dsw-alias-border-l3,#e4e7ec)}.drw-gpu-table th{background:var(--dsw-alias-bg-layer-2,#f5f7fa);font-weight:500}.drw-server-job-form{display:flex;flex-direction:column;gap:12px;margin:22px 0}.drw-server-job-form h3{display:flex;align-items:center;gap:8px}.drw-server-job-form p,.drw-server-job-form small{font-size:11px;color:var(--dsw-alias-label-secondary,#667085)}.drw-server-job-form textarea,.drw-server-command{font-family:ui-monospace,Consolas,monospace}.drw-server-job-form .drw-extension-actions{justify-content:space-between;align-items:flex-end}.drw-server-job-form input[type=number]{width:130px}.drw-server-jobs{border-top:1px solid var(--dsw-alias-border-l3,#e4e7ec);padding-top:18px}.drw-server-jobs h3{margin-bottom:12px}.drw-extension-page .drw-server-jobs>button{display:grid;grid-template-columns:minmax(0,1fr) auto;width:100%;text-align:left;justify-content:initial;margin-top:8px;padding:10px 12px}.drw-server-jobs>button.selected{border-color:#a6b8ed;background:var(--dsw-alias-bg-layer-2,#f3f5f8)}.drw-server-jobs strong{font-size:12px;overflow-wrap:anywhere}.drw-server-jobs small{grid-column:1/-1;font-size:11px;color:var(--dsw-alias-label-secondary,#667085)}.drw-server-jobs span{font-size:11px}.drw-server-log{margin-top:26px;border:1px solid var(--dsw-alias-border-l3,#dce0e6);border-radius:10px;padding:20px}.drw-server-log>header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}.drw-server-log p{font-size:12px;margin:12px 0}.drw-server-log pre{font:12px/1.7 ui-monospace,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;background:var(--dsw-alias-bg-layer-2,#f5f7fa);padding:14px;border-radius:7px;max-height:360px;overflow:auto}.drw-server-log small{color:var(--dsw-alias-label-secondary,#667085);font-size:11px}\n@container(max-width:850px){.drw-extension-heading{flex-direction:column}.drw-extension-filters{grid-template-columns:repeat(2,minmax(0,1fr))}.drw-extension-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.drw-server-layout{grid-template-columns:190px minmax(0,1fr);gap:18px}.drw-competition-row{grid-template-columns:28px minmax(0,1fr)}.drw-competition-dates{grid-column:2;justify-content:flex-start}.drw-competition-dates>div{align-items:flex-start}}\n@container(max-width:580px){.drw-server-layout{grid-template-columns:minmax(0,1fr)}.drw-server-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}.drw-server-fields{grid-template-columns:minmax(0,1fr)}.drw-extension-stats>div{padding:12px}.drw-extension-heading h1{font-size:23px}.drw-extension-source{font-size:10px}.drw-extension-actions{gap:6px}}\n.drw-competition-materials{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:12px 14px;margin-bottom:20px;background:var(--dsw-alias-bg-layer-2,#f5f7fa);border:1px solid var(--dsw-alias-border-l3,#e4e7ec);border-radius:9px}\n.drw-competition-materials h2{font-size:14px;margin-right:5px}\n.drw-extension-page .drw-paper-nav button{border-color:transparent;background:transparent}\n.drw-extension-page .drw-paper-nav button:hover,.drw-extension-page .drw-paper-nav button[aria-current="page"]{background:var(--dsw-alias-bg-layer-2,#eef1f8)}\n.drw-extension-page .drw-paper-nav button[aria-current="page"]{border-color:var(--dsw-alias-border-l3,#dce0e6)}\n';

// src/literature-client.jsx
var React2 = __toESM(require("react"), 1);

// src/literature-client.css
var literature_client_default = ".drw-literature-tabs{display:flex;gap:24px;border-bottom:1px solid var(--dsw-alias-border-l3,#e4e7ec);margin-bottom:22px}.drw-extension-page .drw-literature-tabs button{border:0;border-radius:0;background:transparent;padding:10px 0 14px;color:var(--dsw-alias-label-secondary,#667085)}.drw-extension-page .drw-literature-tabs button[aria-selected=true]{color:var(--dsw-alias-label-primary,#202733);border-bottom:2px solid currentColor;font-weight:600}.drw-literature-tabs span{background:var(--dsw-alias-bg-layer-2,#eef1f6);padding:1px 7px;border-radius:12px;font-size:11px}.drw-literature-search{display:grid;grid-template-columns:minmax(0,1fr) 140px auto;gap:12px;align-items:end}.drw-literature-filter{max-width:550px}.drw-literature-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:22px 0 12px;color:var(--dsw-alias-label-secondary,#667085);font-size:12px}.drw-literature-toolbar>div{display:flex;align-items:center;gap:16px}.drw-literature-toolbar label{flex-direction:row;align-items:center;white-space:nowrap}.drw-literature-toolbar input{width:auto}.drw-literature-list{border-top:1px solid var(--dsw-alias-border-l3,#e4e7ec)}.drw-literature-card{display:grid;grid-template-columns:18px minmax(0,1fr);gap:14px;border-bottom:1px solid var(--dsw-alias-border-l3,#e4e7ec);padding:22px 0}.drw-literature-card>input{width:15px;height:15px;margin-top:4px;cursor:pointer}.drw-literature-meta{display:flex;gap:12px;flex-wrap:wrap;color:var(--dsw-alias-label-secondary,#667085);font-size:11px}.drw-literature-card h2{font-size:17px;line-height:1.5;margin:7px 0;overflow-wrap:anywhere}.drw-literature-authors{font-size:12px;color:var(--dsw-alias-label-secondary,#667085);line-height:1.6}.drw-literature-abstract{margin:10px 0 16px;font-size:12px}.drw-literature-abstract summary{cursor:pointer;color:var(--dsw-alias-label-secondary,#667085)}.drw-literature-abstract p{margin:10px 0;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere}.drw-literature-card-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.drw-literature-card-actions a{margin-left:6px;font-size:12px}.drw-literature-pagination{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:24px;font-size:12px}.drw-literature-notice{font-size:12px;color:var(--dsw-alias-label-secondary,#667085);margin-top:15px}.drw-literature-overlay{position:fixed;inset:0;z-index:1000;background:#11182766;display:flex;align-items:center;justify-content:center;padding:24px}.drw-literature-reader{display:flex;flex-direction:column;width:min(1200px,100%);height:100%;background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dsw-alias-border-l3,#dce0e6);border-radius:12px;overflow:auto;box-shadow:0 20px 80px #0003}.drw-literature-reader>header{padding:15px 20px;display:flex;justify-content:space-between;gap:20px;align-items:flex-start}.drw-literature-reader h2{font-size:16px;line-height:1.4}.drw-literature-reader header p{font-size:11px;margin-top:5px;color:var(--dsw-alias-label-secondary,#667085)}.drw-literature-reader>nav{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:10px 20px;background:var(--dsw-alias-bg-layer-1,#fff);border-block:1px solid var(--dsw-alias-border-l3,#e4e7ec);font-size:12px}.drw-literature-reader nav>div{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.drw-literature-reader nav label{flex-direction:row;align-items:center}.drw-literature-reader nav select{width:90px}.drw-literature-status{font-size:12px;padding:12px 20px}.drw-literature-canvas{min-height:100px;flex:1;background:#e8ebef;overflow:auto;display:grid;justify-items:center;align-items:start;padding:20px}.drw-literature-canvas canvas{box-shadow:0 2px 12px #0002;background:white;max-width:none}.drw-literature-text{padding:14px 20px;font-size:12px;flex-shrink:0}.drw-literature-text summary{cursor:pointer}.drw-literature-text p{white-space:pre-wrap;line-height:1.7;margin-top:14px;max-height:240px;overflow:auto;user-select:text}.drw-literature-reader>.drw-extension-warning{margin:10px 20px}\n@container(max-width:580px){.drw-literature-search{grid-template-columns:minmax(0,1fr) 110px}.drw-literature-search>button{grid-column:1/-1}.drw-literature-card{gap:9px}.drw-literature-card h2{font-size:15px}.drw-literature-toolbar{font-size:11px}.drw-literature-overlay{padding:6px}.drw-literature-reader>header,.drw-literature-reader>nav{padding:12px}.drw-literature-canvas{padding:8px}}\n.drw-literature-note form{display:grid;justify-items:start;gap:8px;margin-top:10px}.drw-literature-note label{width:100%}.drw-literature-note p{margin:0}\n.drw-literature-team-search{display:flex;align-items:flex-end;gap:8px;margin:15px 0}\n.drw-literature-team-search label{flex:1;min-width:0}\n.drw-literature-team .drw-literature-team-card{display:block;padding-inline-start:14px}\n.drw-literature-team .drw-literature-team-path{margin:3px 0;color:var(--dsw-alias-label-secondary,#667085);overflow-wrap:anywhere;font-size:12px}\n.drw-literature-recommendation-controls{display:flex;align-items:flex-start;gap:12px;margin-bottom:14px}\n.drw-literature-recommendation-controls>div{min-width:0;color:var(--dsw-alias-label-secondary,#667085);overflow-wrap:anywhere}\n.drw-literature-recommendation-controls time{font-size:12px}\n.drw-literature-recommendation-controls>button{flex-shrink:0;margin-inline-start:auto}\n.drw-literature-recommendation-card{grid-template-columns:minmax(0,1fr)}\n.drw-literature-recommendation-card .drw-literature-meta{align-items:center}\n.drw-literature-recommendation-source{border-radius:5px;background:var(--dsw-alias-bg-layer-2,#eef1f6);padding:1px 7px}\n.drw-literature-recommendation-card .drw-literature-recommendation-reason{margin-top:8px;color:var(--dsw-alias-label-secondary,#667085);font-size:12px;overflow-wrap:anywhere}\n@container(max-width:580px){\n  .drw-literature-tabs{column-gap:14px;row-gap:0;flex-wrap:wrap}\n  .drw-literature-tabs button{white-space:nowrap}\n}\n";

// src/literature-recommendations.js
var sources = /* @__PURE__ */ new Set(["personal", "team", "none", "unavailable"]);
var refreshFailureReasons = /* @__PURE__ */ new Set(["model_unavailable", "search_unavailable", "refresh_unsupported", "refresh_busy"]);
var arxivId = /^(?:\d{4}\.\d{4,5}|[a-z][a-z.-]*\/\d{7})(?:v[1-9]\d{0,3})?$/i;
var invalid = () => new Error("Invalid literature recommendation data");
function boundedText(value, limit) {
  if (typeof value !== "string") throw invalid();
  return value.slice(0, limit * 2).replace(/[\x00-\x1f\x7f\s]+/g, " ").trim().slice(0, limit);
}
function textList(values, count, limit) {
  if (!Array.isArray(values)) throw invalid();
  return values.slice(0, count).map((value) => boundedText(value, limit)).filter(Boolean);
}
function timestamp(value) {
  if (typeof value !== "string" || value.length > 40 || !/^\d{4}-\d{2}-\d{2}T/.test(value) || !Number.isFinite(Date.parse(value))) {
    throw invalid();
  }
  return value;
}
function normalizePaper(paper) {
  if (!paper || typeof paper.id !== "string" || paper.id.length > 64) throw invalid();
  const id = paper.id.trim().toLowerCase();
  if (!arxivId.test(id)) throw invalid();
  const title = boundedText(paper.title, 3e3);
  const authors = textList(paper.authors, 100, 300);
  if (!title) throw invalid();
  const reason = boundedText(paper.reason ?? "", 1e3);
  return {
    id,
    key: id.replace(/v\d+$/, ""),
    title,
    authors,
    summary: boundedText(paper.summary ?? "", 24e3),
    published: paper.published == null ? null : timestamp(paper.published),
    updated: paper.updated == null ? null : timestamp(paper.updated),
    categories: textList(paper.categories ?? [], 30, 80),
    primaryClass: boundedText(paper.primaryClass ?? "", 80),
    doi: boundedText(paper.doi ?? "", 300),
    url: `https://arxiv.org/abs/${id}`,
    pdfUrl: `https://arxiv.org/pdf/${id}`,
    ...reason && { reason }
  };
}
var recommendationProvider = () => globalThis.window?.__DSH_WORKBENCH_LITERATURE__;
var hasRecommendationProvider = () => typeof recommendationProvider()?.listRecommendations === "function";
var canRefreshRecommendations = () => recommendationProvider()?.canRefresh === true;
async function loadRecommendations({ refresh = false, signal } = {}) {
  signal?.throwIfAborted();
  const bridge = recommendationProvider();
  if (typeof bridge?.listRecommendations !== "function") return { source: "none", directions: [], items: [] };
  const response = await bridge.listRecommendations({ refresh: refresh === true });
  signal?.throwIfAborted();
  if (!response || !sources.has(response.source) || !Array.isArray(response.items)) throw invalid();
  const { source, stale, updatedAt, reason } = response;
  if (stale !== void 0 && typeof stale !== "boolean") throw invalid();
  if ((source === "none" || source === "unavailable") && response.items.length) throw invalid();
  const items = [];
  const keys = /* @__PURE__ */ new Set();
  for (const entry of response.items.slice(0, 50)) {
    const paper = normalizePaper(entry);
    if (keys.has(paper.key)) continue;
    keys.add(paper.key);
    items.push(paper);
  }
  return {
    source,
    directions: textList(response.directions, 12, 200),
    items,
    ...stale !== void 0 && { stale },
    ...updatedAt !== void 0 && { updatedAt: timestamp(updatedAt) },
    ...refreshFailureReasons.has(reason) && { reason }
  };
}

// src/material-picker.jsx
var React = __toESM(require("react"), 1);
var PAPER_MATERIALS = "/research-workbench/paper-materials";
var ONE_MIB = 1024 * 1024;
var MAX_REFERENCE_BYTES = 25 * ONE_MIB;
var MAX_TOTAL_BYTES = 80 * ONE_MIB;
var MAX_EXTRACTED_TEXT = 128 * 1024;
var TEAM_GIT_READ_HELP = "\u56E2\u961F Git \u5355\u4EFD\u76F4\u8BFB\u4E0A\u9650\u4E3A 20 MiB\uFF0CGit LFS \u539F\u4EF6\u9700\u901A\u8FC7\u5176\u4ED6\u5DF2\u6388\u6743\u6765\u6E90\u9009\u7528\u3002";
function materialSourceLocation(item) {
  const origin = item.provenance;
  if (origin?.kind === "team-git") return origin.repository + " / " + origin.path;
  return item.sourcePath || origin?.path || (/^(?:[a-z]:[\\/]|[\\/])/i.test(item.path || "") ? "" : item.path) || "";
}
function teamGitMaterialLink(item) {
  const origin = item.provenance;
  if (origin?.kind !== "team-git" || !/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/i.test(origin.revision)) return "";
  const repository = /^(?:https:\/\/)?github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i.exec(origin.repository);
  const segments = origin.path?.split("/") || [];
  if (!repository || [repository[1], repository[2], ...segments].some((part) => !part || part === "." || part === ".." || /[\\\x00-\x1f\x7f]/.test(part))) return "";
  return "https://github.com/" + repository[1] + "/" + repository[2] + "/blob/" + origin.revision + "/" + segments.map(encodeURIComponent).join("/");
}
function materialSelectionKey(item) {
  const origin = item.provenance;
  if (!origin) return item.source + ":" + item.id;
  return JSON.stringify([origin.kind, origin.repository, origin.path, origin.id, representationOf(item)]);
}
function representationOf(item, filename) {
  if (item.availability === "metadata") return "metadata";
  if (item.availability === "file" && /\.pdf$/i.test(filename || item.provenance?.path || item.name)) return "fulltext";
  return item.representation || (item.availability === "text" ? "text" : "original");
}
async function localPaperResponse(route, signal) {
  const response = await fetch(PAPER_MATERIALS + route, { credentials: "same-origin", signal });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw Error(data?.error || `\u65E0\u6CD5\u8BFB\u53D6\u8BBA\u6587\u8D44\u6599\uFF08HTTP ${response.status}\uFF09`);
  }
  return response;
}
function createMaterialSources(kind, extensions = [], allowedSources = []) {
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  const sources2 = [];
  const filterList = (data) => ({
    ...data,
    items: data.items.filter((item) => (!allowedSources.length || allowedSources.includes(item.source)) && (!extensions.length || extensions.some((extension) => item.name.toLowerCase().endsWith(extension))))
  });
  if (host && (!allowedSources.length || allowedSources.includes("team") || allowedSources.includes("personal"))) sources2.push({
    label: "\u8D44\u6599\u5E93",
    host,
    kind,
    list: async () => {
      let data;
      try {
        data = await host.list({ kind, ...extensions.length ? { extensions } : {} });
      } catch (error) {
        if (kind !== "reference" || !extensions.length || !error?.message?.includes("\u6A21\u677F\u683C\u5F0F\u65E0\u6548")) throw error;
        data = await host.list({ kind });
      }
      const warnings = data.warnings || [];
      return filterList({
        ...data,
        warnings: warnings.filter((message) => message !== TEAM_GIT_READ_HELP),
        teamGitReadHelp: warnings.includes(TEAM_GIT_READ_HELP) ? TEAM_GIT_READ_HELP : ""
      });
    },
    read: (id) => host.read({ kind, id })
  });
  if (kind === "reference" && (!allowedSources.length || allowedSources.includes("literature") || allowedSources.includes("paper"))) sources2.push({
    label: "\u6587\u732E\u4E0E\u8BBA\u6587",
    list: async (signal) => filterList(await (await localPaperResponse("", signal)).json()),
    read: async (id, signal) => {
      const response = await localPaperResponse("/read?id=" + encodeURIComponent(id), signal);
      const encodedName = /filename\*=UTF-8''([^;]+)/i.exec(response.headers.get("content-disposition") || "")?.[1];
      if (!encodedName) throw Error("\u8D44\u6599\u670D\u52A1\u672A\u8FD4\u56DE\u6709\u6548\u6587\u4EF6\u540D");
      return { name: decodeURIComponent(encodedName), bytes: await response.arrayBuffer() };
    }
  });
  return sources2;
}
function createTeamLiteratureSource() {
  const [adapter] = createMaterialSources("reference", [".pdf"], ["team"]);
  if (!adapter) return null;
  return {
    ...adapter,
    async list(signal) {
      const data = await adapter.list(signal);
      signal?.throwIfAborted();
      const items = /* @__PURE__ */ new Map();
      for (const item of data.items) {
        if (item.provenance?.kind !== "team-git" || !/\.pdf$/i.test(item.provenance.path) || item.availability !== "file") continue;
        const entry = { ...item, representation: "fulltext", sourceAdapter: adapter };
        items.set(materialSelectionKey(entry), entry);
      }
      return { ...data, items: [...items.values()] };
    }
  };
}
function TeamGitReadHelp({ message }) {
  return message ? /* @__PURE__ */ React.createElement("details", { className: "drw-material-source-help" }, /* @__PURE__ */ React.createElement("summary", null, "\u56E2\u961F Git \u539F\u4EF6\u8BFB\u53D6\u8BF4\u660E"), /* @__PURE__ */ React.createElement("p", null, message)) : null;
}

// src/literature-client.jsx
var BASE = "/research-workbench/literature";
async function api(route, body, signal) {
  const response = await fetch(BASE + route, { credentials: "same-origin", signal, ...body === void 0 ? {} : { method: "POST", headers: { "content-type": "application/json", "x-research-workbench-literature": "1" }, body: JSON.stringify(body) } });
  const value = await response.json();
  if (!response.ok || !value.ok) throw Error(value.error || "\u6587\u732E\u670D\u52A1\u6682\u4E0D\u53EF\u7528");
  return value;
}
var date = (value) => value ? value.slice(0, 10) : "\u65E5\u671F\u672A\u63D0\u4F9B";
var queryPath = (query, start, sort) => "/search?" + new URLSearchParams({ q: query, start: String(start), sort });
var LITERATURE_TABS = [
  ["recommendations", "\u52A9\u7406\u63A8\u8350"],
  ["search", "\u641C\u7D22\u6587\u732E"],
  ["favorites", "\u6211\u7684\u6536\u85CF"],
  ["team", "\u56E2\u961F\u8BBA\u6587"]
];
var RECOMMENDATION_LABELS = { personal: "\u4E2A\u4EBA\u52A9\u7406\u63A8\u8350", team: "\u56E2\u961F\u63A8\u8350" };
var RECOMMENDATION_FAILURES = {
  model_unavailable: "\u8BBA\u6587\u63A8\u8350\u6682\u65F6\u65E0\u6CD5\u5206\u6790\u7814\u7A76\u65B9\u5411\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  search_unavailable: "arXiv \u641C\u7D22\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
  refresh_unsupported: "\u5F53\u524D\u670D\u52A1\u6682\u4E0D\u652F\u6301\u641C\u7D22\u65B0\u63A8\u8350\u3002",
  refresh_busy: "\u5DF2\u6709\u63A8\u8350\u641C\u7D22\u5728\u8FDB\u884C\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"
};
function useRecommendationFeed(active) {
  const [data, setData] = React2.useState(null);
  const [loading, setLoading] = React2.useState("read");
  const [failure, setFailure] = React2.useState("");
  const pending = React2.useRef(null);
  const cancel = React2.useCallback(() => {
    pending.current?.controller.abort();
    pending.current = null;
  }, []);
  const load = React2.useCallback(async (refresh = false) => {
    if (pending.current?.refresh) return;
    cancel();
    const controller = new AbortController();
    pending.current = { controller, refresh };
    setLoading(refresh ? "refresh" : "read");
    setFailure("");
    const fallback = refresh ? "\u5237\u65B0\u63A8\u8350\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002" : "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u52A9\u7406\u63A8\u8350\uFF0C\u8BF7\u91CD\u8BD5\u3002";
    try {
      const next = await loadRecommendations({ refresh, signal: controller.signal });
      if (controller.signal.aborted) return;
      setData(next);
      if (next.source === "unavailable") setFailure(RECOMMENDATION_FAILURES[next.reason] || fallback);
    } catch {
      if (!controller.signal.aborted) setFailure(fallback);
    } finally {
      if (!controller.signal.aborted) {
        pending.current = null;
        setLoading(null);
      }
    }
  }, [cancel]);
  React2.useEffect(() => cancel, [cancel]);
  React2.useEffect(() => {
    const reset = () => {
      cancel();
      setData(null);
      setFailure("");
      if (active) void load();
      else setLoading(null);
    };
    window.addEventListener("dsh-workbench-literature-reset", reset);
    if (active) void load();
    return () => window.removeEventListener("dsh-workbench-literature-reset", reset);
  }, [active, cancel, load]);
  return { data, loading, failure, load };
}
function RecommendationControls({ feed, resolving, onSearch }) {
  const { data, loading, failure, load } = feed;
  const hasProvider = hasRecommendationProvider();
  const canRefresh = canRefreshRecommendations();
  const hasPapers = !!data?.items.length;
  const staleMessage = data?.stale && !loading ? RECOMMENDATION_FAILURES[data.reason] || "\u63A8\u8350\u5C1A\u672A\u66F4\u65B0\u3002" : "";
  const warning = failure || staleMessage;
  let emptyMessage = "\u8FD8\u6CA1\u6709\u6536\u5230\u52A9\u7406\u63A8\u8350\u7684\u8BBA\u6587\u3002";
  if (hasProvider && data?.source === "none") {
    emptyMessage = "\u6682\u65E0\u53EF\u7528\u7684\u7814\u7A76\u65B9\u5411\u3002\u8BF7\u5728 DeepChat \u7684\u300C\u6211\u7684 \u2192 \u4E2A\u4EBA\u8D44\u6599 \u2192 \u6211\u7684\u7814\u7A76\u65B9\u5411\u300D\u4E2D\u8BBE\u7F6E\u65B9\u5411\uFF0C\u518D\u5237\u65B0\u63A8\u8350\u3002";
  } else if (data?.updatedAt) {
    emptyMessage = data.stale ? "\u4E0A\u6B21\u641C\u7D22\u672A\u627E\u5230\u4E0E\u7814\u7A76\u65B9\u5411\u5339\u914D\u7684\u8BBA\u6587\u3002" : "\u672C\u6B21\u641C\u7D22\u672A\u627E\u5230\u4E0E\u7814\u7A76\u65B9\u5411\u5339\u914D\u7684\u8BBA\u6587\u3002";
  } else if (canRefresh && data?.directions.length) {
    emptyMessage = "\u70B9\u51FB\u300C\u5237\u65B0\u63A8\u8350\u300D\uFF0C\u6309\u7814\u7A76\u65B9\u5411\u641C\u7D22\u8BBA\u6587\u3002";
  }
  return /* @__PURE__ */ React2.createElement(React2.Fragment, null, hasProvider ? /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-recommendation-controls" }, /* @__PURE__ */ React2.createElement("div", null, data?.directions.length ? /* @__PURE__ */ React2.createElement("p", null, data.directions.join(" \xB7 ")) : null, data?.updatedAt ? /* @__PURE__ */ React2.createElement("time", { dateTime: data.updatedAt }, date(data.updatedAt), " \u66F4\u65B0") : null), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void load(true), disabled: loading || resolving }, /* @__PURE__ */ React2.createElement(IconRefresh, { size: 16, "aria-hidden": "true" }), "\u5237\u65B0\u63A8\u8350")) : null, loading ? /* @__PURE__ */ React2.createElement("p", { role: "status", className: "drw-literature-notice" }, loading === "refresh" && canRefresh ? "\u6B63\u5728\u6309\u7814\u7A76\u65B9\u5411\u641C\u7D22\u8BBA\u6587\u2026" : "\u6B63\u5728\u8BFB\u53D6\u52A9\u7406\u63A8\u8350\u2026") : null, resolving ? /* @__PURE__ */ React2.createElement("p", { role: "status", className: "drw-literature-notice" }, "\u6B63\u5728\u6838\u5BF9 arXiv \u6587\u732E\u2026") : null, warning ? /* @__PURE__ */ React2.createElement("p", { role: hasPapers ? "status" : "alert", className: "drw-extension-warning" }, warning, hasPapers ? " \u5F53\u524D\u663E\u793A\u4E0A\u6B21\u4FDD\u5B58\u7684\u63A8\u8350\u3002" : "") : null, !loading && !hasPapers ? /* @__PURE__ */ React2.createElement("div", { className: "drw-extension-empty" }, !failure ? /* @__PURE__ */ React2.createElement("p", null, emptyMessage) : null, /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: onSearch }, /* @__PURE__ */ React2.createElement(IconSearch, { size: 16, "aria-hidden": "true" }), "\u641C\u7D22\u6587\u732E")) : null);
}
function PaperCard({ paper, sourceLabel, checked, onSelect, saved, saving, disabled, onOpen, onFavorite, onBibtex }) {
  return /* @__PURE__ */ React2.createElement("article", { className: "drw-literature-card" + (onSelect ? "" : " drw-literature-recommendation-card") }, onSelect ? /* @__PURE__ */ React2.createElement("input", { type: "checkbox", "aria-label": "\u9009\u62E9 " + paper.title, checked, onChange: (event) => onSelect(event.target.checked) }) : null, /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-meta" }, /* @__PURE__ */ React2.createElement("span", null, "arXiv:", paper.id), /* @__PURE__ */ React2.createElement("span", null, date(paper.published)), paper.primaryClass ? /* @__PURE__ */ React2.createElement("span", null, paper.primaryClass) : null, sourceLabel ? /* @__PURE__ */ React2.createElement("span", { className: "drw-literature-recommendation-source" }, sourceLabel) : null), /* @__PURE__ */ React2.createElement("h2", null, paper.title), /* @__PURE__ */ React2.createElement("p", { className: "drw-literature-authors" }, paper.authors.slice(0, 12).join(", "), paper.authors.length > 12 ? " \u7B49 " + paper.authors.length + " \u4F4D\u4F5C\u8005" : ""), sourceLabel && paper.reason ? /* @__PURE__ */ React2.createElement("p", { className: "drw-literature-recommendation-reason" }, paper.reason) : null, /* @__PURE__ */ React2.createElement("details", { className: "drw-literature-abstract" }, /* @__PURE__ */ React2.createElement("summary", null, "\u6458\u8981"), /* @__PURE__ */ React2.createElement("p", null, paper.summary || "\u6682\u65E0\u6458\u8981")), /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-card-actions" }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "drw-extension-primary", disabled, onClick: onOpen }, "\u9605\u8BFB PDF"), /* @__PURE__ */ React2.createElement("button", { type: "button", disabled: disabled || !!saving, "aria-label": (saved ? "\u53D6\u6D88\u6536\u85CF " : "\u6536\u85CF ") + paper.title, "aria-pressed": saved, onClick: onFavorite }, /* @__PURE__ */ React2.createElement(IconStar, { size: 16, fill: saved ? "currentColor" : "none" }), saving === paper.id ? "\u4FDD\u5B58\u4E2D\u2026" : saved ? "\u5DF2\u6536\u85CF" : "\u6536\u85CF"), /* @__PURE__ */ React2.createElement("button", { type: "button", disabled, onClick: onBibtex }, "BibTeX"), /* @__PURE__ */ React2.createElement("a", { href: paper.url, target: "_blank", rel: "noopener noreferrer" }, "arXiv \u539F\u6587"))));
}
function ReadingNote({ paper, dirtyRef, useUpdateGuard }) {
  const [saved, setSaved] = React2.useState(null);
  const [draft, setDraft] = React2.useState("");
  const [status, setStatus] = React2.useState("");
  const [error, setError] = React2.useState("");
  const [loading, setLoading] = React2.useState(true);
  const [saving, setSaving] = React2.useState(false);
  const [retry, setRetry] = React2.useState(0);
  dirtyRef.current = draft.trim() !== (saved?.content || "") || saving;
  useUpdateGuard?.("literature-note-" + paper.id, dirtyRef.current, saving);
  React2.useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    void api("/note?id=" + encodeURIComponent(paper.id)).then((data) => {
      if (active) {
        setSaved(data.note);
        setDraft(data.note?.content || "");
      }
    }).catch((e) => {
      if (active) setError(e.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
      dirtyRef.current = false;
    };
  }, [paper.id, retry]);
  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setStatus("");
    try {
      const result = await api("/note", { id: paper.id, content: draft, revision: saved?.revision ?? null });
      setSaved(result.note);
      setDraft(result.note?.content || "");
      setStatus(result.note ? "\u7B14\u8BB0\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u79D1\u7814\u5DE5\u4F5C\u53F0\u6DFB\u52A0\u4E3A\u53C2\u8003\u8D44\u6599\u3002" : "\u5DF2\u5220\u9664\u9605\u8BFB\u7B14\u8BB0\u3002");
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ React2.createElement("details", { className: "drw-literature-text drw-literature-note" }, /* @__PURE__ */ React2.createElement("summary", null, "\u9605\u8BFB\u7B14\u8BB0", saved ? " \xB7 \u5DF2\u4FDD\u5B58" : ""), /* @__PURE__ */ React2.createElement("form", { onSubmit: save }, /* @__PURE__ */ React2.createElement("label", null, "\u6211\u7684\u9605\u8BFB\u7B14\u8BB0", /* @__PURE__ */ React2.createElement("textarea", { value: draft, onChange: (event) => setDraft(event.target.value), disabled: loading || saving, rows: 4, maxLength: 16e3 })), /* @__PURE__ */ React2.createElement("button", { type: "submit", disabled: loading || saving || !dirtyRef.current }, saving ? "\u6B63\u5728\u4FDD\u5B58\u2026" : "\u4FDD\u5B58\u7B14\u8BB0"), loading ? /* @__PURE__ */ React2.createElement("p", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u7B14\u8BB0\u2026") : null, status ? /* @__PURE__ */ React2.createElement("p", { role: "status" }, status) : null, error ? /* @__PURE__ */ React2.createElement("p", { role: "alert" }, error, " ", /* @__PURE__ */ React2.createElement("button", { type: "button", disabled: loading || saving, onClick: () => {
    if (!dirtyRef.current || window.confirm("\u91CD\u65B0\u8BFB\u53D6\u4F1A\u4E22\u5F03\u672A\u4FDD\u5B58\u7B14\u8BB0\uFF0C\u7EE7\u7EED\uFF1F")) setRetry((value) => value + 1);
  } }, "\u91CD\u65B0\u8BFB\u53D6")) : null));
}
function PdfReader({ paper, onClose, useUpdateGuard, material }) {
  const [status, setStatus] = React2.useState("\u6B63\u5728\u83B7\u53D6 PDF\u2026"), [error, setError] = React2.useState(""), [doc, setDoc] = React2.useState(null), [page, setPage] = React2.useState(1), [zoom, setZoom] = React2.useState("fit"), [pageText, setPageText] = React2.useState(""), [readerWidth, setReaderWidth] = React2.useState(800);
  const canvas = React2.useRef(null), closeButton = React2.useRef(null), dialog = React2.useRef(null), noteDirty = React2.useRef(false);
  const close = React2.useCallback(() => {
    if (!noteDirty.current || window.confirm("\u9605\u8BFB\u7B14\u8BB0\u5DF2\u4FEE\u6539\uFF0C\u5173\u95ED\u5E76\u4E22\u5F03\u672C\u6B21\u66F4\u6539\uFF1F")) onClose();
  }, [onClose]);
  React2.useEffect(() => {
    const element = canvas.current.parentElement;
    const observer = new ResizeObserver(() => setReaderWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  React2.useEffect(() => {
    const previous = document.activeElement;
    closeButton.current?.focus();
    const key = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
      if (e.key === "Tab") {
        const elements = [...dialog.current.querySelectorAll("button:not(:disabled),a[href],select,summary,textarea:not(:disabled)")].filter((element) => element.getClientRects().length);
        const first = elements[0], last = elements.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    const el = dialog.current;
    el.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("keydown", key);
      previous?.focus?.();
    };
  }, [close]);
  React2.useEffect(() => {
    let stopped = false, timer, loadingTask;
    async function load() {
      try {
        if (!material) {
          let value = await api("/pdf", { id: paper.id });
          while (value.status === "loading") {
            await new Promise((resolve) => {
              timer = setTimeout(resolve, 1e3);
            });
            if (stopped) return;
            value = await api("/pdf-status?id=" + encodeURIComponent(paper.id));
          }
          if (stopped) return;
          if (value.status !== "ready") throw Error(value.error || "PDF \u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5173\u95ED\u540E\u91CD\u8BD5");
        }
        setStatus("\u6B63\u5728\u6253\u5F00 PDF\u2026");
        const moduleUrl = BASE + "/assets/pdf.min.mjs", pdfjs = await import(
          /* webpackIgnore: true */
          moduleUrl
        );
        if (stopped) return;
        pdfjs.GlobalWorkerOptions.workerSrc = BASE + "/assets/pdf.worker.min.mjs";
        const source = material ? { data: new Uint8Array(material.bytes.slice(0)) } : { url: BASE + "/pdf?id=" + encodeURIComponent(paper.id), withCredentials: true };
        loadingTask = pdfjs.getDocument({ ...source, isEvalSupported: false, enableXfa: false, standardFontDataUrl: BASE + "/assets/standard_fonts/", wasmUrl: BASE + "/assets/wasm/" });
        const document2 = await loadingTask.promise;
        if (stopped) {
          await document2.destroy();
          return;
        }
        setDoc(document2);
        setStatus("");
      } catch (e) {
        if (!stopped) {
          setError(e.message);
          setStatus("");
        }
      }
    }
    void load();
    return () => {
      stopped = true;
      clearTimeout(timer);
      void loadingTask?.destroy();
    };
  }, [paper.id, material]);
  React2.useEffect(() => {
    if (!doc) return;
    let stopped = false, render;
    setStatus("\u6B63\u5728\u6E32\u67D3\u7B2C " + page + " \u9875\u2026");
    setPageText("");
    void (async () => {
      try {
        const pdfPage = await doc.getPage(page);
        if (stopped) return;
        const scale = zoom === "fit" ? Math.min(1.5, Math.max(0.2, (readerWidth - 40) / pdfPage.getViewport({ scale: 1 }).width)) : 1.25 * Number(zoom);
        const viewport = pdfPage.getViewport({ scale });
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const target = canvas.current;
        target.width = Math.ceil(viewport.width * ratio);
        target.height = Math.ceil(viewport.height * ratio);
        target.style.width = viewport.width + "px";
        target.style.height = viewport.height + "px";
        render = pdfPage.render({ canvas: target, canvasContext: target.getContext("2d"), viewport, transform: ratio === 1 ? null : [ratio, 0, 0, ratio, 0, 0] });
        await render.promise;
        if (stopped) return;
        const content = await pdfPage.getTextContent();
        if (!stopped) {
          setPageText(content.items.map((x) => x.str + (x.hasEOL ? "\n" : " ")).join(""));
          setStatus("");
        }
      } catch (e) {
        if (!stopped && e.name !== "RenderingCancelledException") {
          setError("PDF \u6E32\u67D3\u5931\u8D25\uFF1A" + e.message);
          setStatus("");
        }
      }
    })();
    return () => {
      stopped = true;
      render?.cancel();
    };
  }, [doc, page, zoom, readerWidth]);
  function downloadMaterial() {
    const url = URL.createObjectURL(new Blob([material.bytes], { type: "application/pdf" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = material.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  return /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-overlay" }, /* @__PURE__ */ React2.createElement("section", { ref: dialog, className: "drw-literature-reader", role: "dialog", "aria-modal": "true", "aria-labelledby": "drw-pdf-title" }, /* @__PURE__ */ React2.createElement("header", null, /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("h2", { id: "drw-pdf-title" }, paper.title), /* @__PURE__ */ React2.createElement("p", null, material ? paper.location : "arXiv:" + paper.id)), /* @__PURE__ */ React2.createElement("button", { ref: closeButton, type: "button", "aria-label": "\u5173\u95ED PDF \u9605\u8BFB", onClick: close }, /* @__PURE__ */ React2.createElement(IconX, { size: 19 }))), /* @__PURE__ */ React2.createElement("nav", { "aria-label": "PDF \u9605\u8BFB\u5DE5\u5177" }, /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u4E0A\u4E00\u9875 PDF", disabled: !doc || page <= 1, onClick: () => setPage((x) => x - 1) }, /* @__PURE__ */ React2.createElement(IconChevronLeft, { size: 17 })), /* @__PURE__ */ React2.createElement("span", null, page, " / ", doc?.numPages || "\u2014"), /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": "\u4E0B\u4E00\u9875 PDF", disabled: !doc || page >= doc.numPages, onClick: () => setPage((x) => x + 1) }, /* @__PURE__ */ React2.createElement(IconChevronRight, { size: 17 })), /* @__PURE__ */ React2.createElement("label", null, "\u7F29\u653E", /* @__PURE__ */ React2.createElement("select", { value: zoom, onChange: (e) => setZoom(e.target.value) }, /* @__PURE__ */ React2.createElement("option", { value: "fit" }, "\u9002\u5408\u5BBD\u5EA6"), [0.5, 0.75, 1, 1.25, 1.5].map((x) => /* @__PURE__ */ React2.createElement("option", { key: x, value: x }, x * 100, "%"))))), /* @__PURE__ */ React2.createElement("div", null, paper.url ? /* @__PURE__ */ React2.createElement("a", { href: paper.url, target: "_blank", rel: "noopener noreferrer" }, material ? "\u67E5\u770B\u6765\u6E90" : "arXiv \u539F\u6587") : null, doc ? material ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: downloadMaterial }, "\u4E0B\u8F7D PDF") : /* @__PURE__ */ React2.createElement("a", { download: true, href: BASE + "/pdf?download=1&id=" + encodeURIComponent(paper.id) }, "\u4E0B\u8F7D PDF") : null)), error ? /* @__PURE__ */ React2.createElement("div", { role: "alert", className: "drw-extension-warning" }, error) : null, status ? /* @__PURE__ */ React2.createElement("p", { role: "status", className: "drw-literature-status" }, status) : null, /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-canvas" }, /* @__PURE__ */ React2.createElement("canvas", { ref: canvas, role: "img", "aria-label": "\u6587\u732E PDF \u7B2C " + page + " \u9875" })), pageText ? /* @__PURE__ */ React2.createElement("details", { className: "drw-literature-text" }, /* @__PURE__ */ React2.createElement("summary", null, "\u672C\u9875\u6587\u5B57\uFF08\u53EF\u590D\u5236\uFF09"), /* @__PURE__ */ React2.createElement("p", null, pageText)) : null, !material ? /* @__PURE__ */ React2.createElement(ReadingNote, { paper, dirtyRef: noteDirty, useUpdateGuard }) : null));
}
function useTeamPaperIndex() {
  const [source] = React2.useState(createTeamLiteratureSource);
  const [result, setResult] = React2.useState(null), [error, setError] = React2.useState("");
  const pending = React2.useRef(null);
  React2.useEffect(() => () => pending.current?.abort(), []);
  function load() {
    if (!source) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setResult(null);
    setError("");
    void source.list(controller.signal).then((data) => {
      if (!controller.signal.aborted) setResult(data);
    }).catch((failure) => {
      if (!controller.signal.aborted) {
        setResult({ items: [] });
        setError(failure.message);
      }
    });
  }
  return { available: !!source, result, error, load };
}
function TeamLiterature({ index, onOpen }) {
  const { available, result, load } = index;
  const [query, setQuery] = React2.useState("");
  const [readError, setReadError] = React2.useState(""), [opening, setOpening] = React2.useState(null);
  const reading = React2.useRef(null);
  React2.useEffect(() => () => reading.current?.abort(), []);
  async function open(item) {
    if (reading.current) return;
    const operation = new AbortController();
    reading.current = operation;
    setOpening(materialSelectionKey(item));
    setReadError("");
    try {
      const material = await item.sourceAdapter.read(item.id, operation.signal);
      if (operation.signal.aborted) return;
      if (!material?.bytes?.byteLength) throw Error("\u8D44\u6599\u5E93\u672A\u8FD4\u56DE PDF \u5185\u5BB9\u3002");
      onOpen({
        id: materialSelectionKey(item),
        title: item.title || item.name,
        location: materialSourceLocation(item),
        url: teamGitMaterialLink(item),
        material
      });
    } catch (failure) {
      if (!operation.signal.aborted) setReadError(failure.message);
    } finally {
      reading.current = null;
      if (!operation.signal.aborted) setOpening(null);
    }
  }
  const term = query.trim().toLocaleLowerCase();
  const error = readError || index.error;
  const visible = result?.items.filter((item) => !term || [item.title, item.name, materialSourceLocation(item)].some((value) => value?.toLocaleLowerCase().includes(term))) || [];
  return /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-team" }, /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-team-search" }, /* @__PURE__ */ React2.createElement("label", null, "\u641C\u7D22\u56E2\u961F\u8BBA\u6587", /* @__PURE__ */ React2.createElement("input", { type: "search", placeholder: "\u6807\u9898\u3001\u6587\u4EF6\u540D\u6216\u4ED3\u5E93\u8DEF\u5F84", value: query, onChange: (event) => setQuery(event.target.value) })), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => {
    setReadError("");
    load();
  }, disabled: !available || !result }, "\u5237\u65B0")), error ? /* @__PURE__ */ React2.createElement("p", { role: "alert", className: "drw-extension-warning" }, error) : null, result?.warnings?.map((warning) => /* @__PURE__ */ React2.createElement("p", { key: warning, role: "status", className: "drw-extension-warning" }, warning)), !available ? /* @__PURE__ */ React2.createElement("p", { className: "drw-extension-empty" }, "\u5F53\u524D\u684C\u9762\u8D44\u6599\u5E93\u4E0D\u53EF\u7528\u3002") : !result ? /* @__PURE__ */ React2.createElement("p", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u56E2\u961F\u8D44\u6599\u2026") : null, result && !visible.length && !error ? /* @__PURE__ */ React2.createElement("p", { className: "drw-extension-empty" }, term ? "\u6CA1\u6709\u5339\u914D\u7684\u56E2\u961F\u8BBA\u6587\u3002" : "\u6682\u65E0\u53EF\u8BBF\u95EE\u7684\u56E2\u961F\u8BBA\u6587\u3002") : null, /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-list" }, visible.map((item) => {
    const id = materialSelectionKey(item), origin = teamGitMaterialLink(item);
    return /* @__PURE__ */ React2.createElement("article", { key: id, className: "drw-literature-card drw-literature-team-card" }, /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-meta" }, /* @__PURE__ */ React2.createElement("span", null, "\u56E2\u961F Git"), /* @__PURE__ */ React2.createElement("span", null, "\u5168\u6587 PDF")), /* @__PURE__ */ React2.createElement("h2", null, item.title || item.name), /* @__PURE__ */ React2.createElement("p", { className: "drw-literature-team-path" }, materialSourceLocation(item)), /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-card-actions" }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "drw-extension-primary", disabled: !!opening, onClick: () => void open(item) }, opening === id ? "\u6B63\u5728\u6253\u5F00 PDF\u2026" : "\u9605\u8BFB PDF"), origin ? /* @__PURE__ */ React2.createElement("a", { href: origin, target: "_blank", rel: "noopener noreferrer" }, "\u67E5\u770B\u6765\u6E90") : null));
  })), visible.length ? /* @__PURE__ */ React2.createElement(TeamGitReadHelp, { message: result.teamGitReadHelp }) : null);
}
function LiteraturePage(props) {
  const [tab, setTab] = React2.useState("recommendations"), [query, setQuery] = React2.useState(""), [sort, setSort] = React2.useState("relevance"), [result, setResult] = React2.useState(null), [favorites, setFavorites] = React2.useState([]), [busy, setBusy] = React2.useState(false), [saving, setSaving] = React2.useState(""), [error, setError] = React2.useState(""), [searchError, setSearchError] = React2.useState(""), [notice, setNotice] = React2.useState(""), [reader, setReader] = React2.useState(null), [selected, setSelected] = React2.useState([]), [filter, setFilter] = React2.useState("");
  const [favoritesError, setFavoritesError] = React2.useState("");
  const [resolving, setResolving] = React2.useState(false);
  const mounted = React2.useRef(true), epoch = React2.useRef(0), mutation = React2.useRef(false), searchRestored = React2.useRef(false);
  const recommendationAction = React2.useRef(null);
  const tabButtons = React2.useRef({});
  const feed = useRecommendationFeed(tab === "recommendations");
  const team = useTeamPaperIndex();
  const closeReader = React2.useCallback(() => setReader(null), []);
  props.useUpdateGuard?.("research-literature", false, busy || !!saving || resolving || feed.loading === "refresh");
  async function search(value = query, start = 0, order = sort) {
    const run = ++epoch.current;
    setBusy(true);
    setSearchError("");
    setError("");
    setNotice("");
    setSelected([]);
    try {
      const data = await api(queryPath(value, start, order));
      if (mounted.current && run === epoch.current) {
        setResult(data);
        try {
          sessionStorage.setItem("dsh-rwb-literature-search", JSON.stringify({ query: value, sort: order, start }));
        } catch {
        }
      }
    } catch (e) {
      if (mounted.current && run === epoch.current) setSearchError(e.message);
    } finally {
      if (mounted.current && run === epoch.current) setBusy(false);
    }
  }
  React2.useEffect(() => {
    mounted.current = true;
    void api("/favorites").then((data) => {
      if (!mounted.current) return;
      setFavorites(data.papers);
    }).catch((e) => {
      if (mounted.current) setFavoritesError(e.message);
    });
    return () => {
      mounted.current = false;
      ++epoch.current;
      recommendationAction.current?.abort();
    };
  }, []);
  function openTab(next) {
    if (next === tab) return;
    if (tab === "recommendations" && recommendationAction.current) {
      recommendationAction.current.abort();
      recommendationAction.current = null;
      setResolving(false);
    }
    if (next === "team") team.load();
    if (next === "search" && !searchRestored.current) {
      searchRestored.current = true;
      let previous;
      try {
        previous = JSON.parse(sessionStorage.getItem("dsh-rwb-literature-search") || "null");
      } catch {
      }
      if (previous?.query) {
        setQuery(previous.query);
        setSort(previous.sort);
        void search(previous.query, previous.start, previous.sort);
      }
    }
    setTab(next);
    setSelected([]);
    setError("");
    setNotice("");
  }
  function handleTabKeys(event, index) {
    const last = LITERATURE_TABS.length - 1;
    let target;
    switch (event.key) {
      case "ArrowLeft":
        target = index === 0 ? last : index - 1;
        break;
      case "ArrowRight":
        target = index === last ? 0 : index + 1;
        break;
      case "Home":
        target = 0;
        break;
      case "End":
        target = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    const [next] = LITERATURE_TABS[target];
    openTab(next);
    tabButtons.current[next]?.focus();
  }
  async function runPaperAction(paper, action) {
    if (tab !== "recommendations") {
      await action(paper);
      return;
    }
    if (recommendationAction.current) return;
    const stored = favorites.find((item) => item.id === paper.id) || result?.papers.find((item) => item.id === paper.id);
    if (stored) {
      await action(stored);
      return;
    }
    const request = new AbortController();
    recommendationAction.current = request;
    setResolving(true);
    setError("");
    try {
      const data = await api(queryPath(paper.id, 0, "relevance"), void 0, request.signal);
      if (request.signal.aborted) return;
      const resolved = data.papers.find((item) => item.id === paper.id || paper.id === paper.key && item.key === paper.key);
      if (!resolved) throw Error("arXiv \u672A\u8FD4\u56DE\u8FD9\u7BC7\u8BBA\u6587\uFF0C\u8BF7\u6253\u5F00 arXiv \u539F\u6587\u67E5\u770B\u3002");
      await action(resolved);
    } catch (failure) {
      if (!request.signal.aborted) setError(failure.message);
    } finally {
      if (!request.signal.aborted) {
        recommendationAction.current = null;
        setResolving(false);
      }
    }
  }
  async function toggle(paper) {
    if (mutation.current) return;
    mutation.current = true;
    setSaving(paper.id);
    setError("");
    try {
      const saved = !favorites.some((x) => x.key === paper.key);
      const data = await api("/favorite", { id: paper.id, saved });
      if (mounted.current) {
        setFavorites(data.papers);
        setFavoritesError("");
        setNotice(saved ? "\u5DF2\u6536\u85CF\u5230\u672C\u5730\u6587\u732E\u5E93" : "\u5DF2\u53D6\u6D88\u6536\u85CF");
      }
    } catch (e) {
      if (mounted.current) setError(e.message);
    } finally {
      mutation.current = false;
      if (mounted.current) setSaving("");
    }
  }
  async function downloadBib(ids) {
    if (!ids.length) return;
    setError("");
    try {
      const response = await fetch(BASE + "/bibtex", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json", "x-research-workbench-literature": "1" }, body: JSON.stringify({ ids }) });
      if (!response.ok) {
        const value = await response.json();
        throw Error(value.error);
      }
      const blob = await response.blob(), url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url;
      link.download = "references.bib";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1e4);
      setNotice("BibTeX \u5DF2\u5BFC\u51FA");
    } catch (e) {
      setError(e.message);
    }
  }
  const savedKeys = new Set(favorites.map((x) => x.key));
  const recommended = tab === "recommendations";
  const searching = tab === "search" && busy;
  const filterTerm = filter.trim().toLowerCase();
  const papers = recommended ? feed.data?.items || [] : tab === "search" ? result?.papers || [] : favorites.filter((paper) => !filterTerm || [paper.title, ...paper.authors, paper.id, ...paper.categories].join(" ").toLowerCase().includes(filterTerm));
  const selectedIds = selected.filter((id) => papers.some((x) => x.id === id));
  const panelError = error || (tab === "search" ? searchError : tab === "favorites" ? favoritesError : "");
  const paperPanel = /* @__PURE__ */ React2.createElement(React2.Fragment, null, recommended ? /* @__PURE__ */ React2.createElement(RecommendationControls, { feed, resolving, onSearch: () => {
    openTab("search");
    tabButtons.current.search?.focus();
  } }) : tab === "search" ? /* @__PURE__ */ React2.createElement("form", { className: "drw-literature-search", onSubmit: (e) => {
    e.preventDefault();
    void search();
  } }, /* @__PURE__ */ React2.createElement("label", null, "\u641C\u7D22\u6587\u732E", /* @__PURE__ */ React2.createElement("input", { type: "search", required: true, minLength: 2, maxLength: 300, placeholder: "\u5173\u952E\u8BCD\u3001\u8BBA\u6587\u6807\u9898\u3001\u4F5C\u8005\u6216 arXiv \u7F16\u53F7", value: query, onChange: (e) => setQuery(e.target.value) })), /* @__PURE__ */ React2.createElement("label", null, "\u6392\u5E8F", /* @__PURE__ */ React2.createElement("select", { value: sort, onChange: (e) => setSort(e.target.value) }, /* @__PURE__ */ React2.createElement("option", { value: "relevance" }, "\u76F8\u5173\u6027"), /* @__PURE__ */ React2.createElement("option", { value: "submittedDate" }, "\u6700\u65B0\u63D0\u4EA4"), /* @__PURE__ */ React2.createElement("option", { value: "lastUpdatedDate" }, "\u6700\u8FD1\u66F4\u65B0"))), /* @__PURE__ */ React2.createElement("button", { className: "drw-extension-primary", type: "submit", disabled: busy || query.trim().length < 2 }, /* @__PURE__ */ React2.createElement(IconSearch, { size: 17 }), busy ? "\u641C\u7D22\u4E2D\u2026" : "\u641C\u7D22")) : /* @__PURE__ */ React2.createElement("label", { className: "drw-literature-filter" }, "\u7B5B\u9009\u6536\u85CF", /* @__PURE__ */ React2.createElement("input", { type: "search", placeholder: "\u6807\u9898\u3001\u4F5C\u8005\u6216\u7814\u7A76\u65B9\u5411", value: filter, onChange: (e) => setFilter(e.target.value) })), panelError ? /* @__PURE__ */ React2.createElement("div", { role: "alert", className: "drw-extension-warning" }, panelError) : null, result?.stale && tab === "search" ? /* @__PURE__ */ React2.createElement("div", { role: "status", className: "drw-extension-warning" }, result.warning) : null, notice ? /* @__PURE__ */ React2.createElement("p", { role: "status", className: "drw-literature-notice" }, notice) : null, !recommended && (searching || papers.length) ? /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-toolbar" }, /* @__PURE__ */ React2.createElement("span", null, searching ? "\u6B63\u5728\u641C\u7D22 arXiv\u2026" : tab === "favorites" ? papers.length + " \u7BC7\u6536\u85CF" : "\u5171 " + result.total.toLocaleString() + " \u6761"), /* @__PURE__ */ React2.createElement("div", null, papers.length ? /* @__PURE__ */ React2.createElement("label", null, /* @__PURE__ */ React2.createElement("input", { type: "checkbox", "aria-label": "\u9009\u62E9\u672C\u9875\u5168\u90E8\u6587\u732E", checked: selectedIds.length === papers.length, onChange: (e) => setSelected(e.target.checked ? papers.map((x) => x.id) : []) }), "\u672C\u9875\u5168\u9009") : null, selectedIds.length ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void downloadBib(selectedIds) }, /* @__PURE__ */ React2.createElement(IconDownload, { size: 16 }), "\u5BFC\u51FA\u6240\u9009 (", selectedIds.length, ")") : tab === "favorites" && favorites.length ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: () => void downloadBib(favorites.map((x) => x.id)) }, "\u5BFC\u51FA\u5168\u90E8\u6536\u85CF") : null)) : null, papers.length ? /* @__PURE__ */ React2.createElement("div", { "aria-busy": searching || recommended && !!feed.loading, className: "drw-literature-list" }, papers.map((paper) => /* @__PURE__ */ React2.createElement(
    PaperCard,
    {
      key: paper.id,
      paper,
      sourceLabel: recommended ? RECOMMENDATION_LABELS[feed.data.source] : void 0,
      checked: selectedIds.includes(paper.id),
      onSelect: recommended ? void 0 : (checked) => setSelected((current) => checked ? [...current, paper.id] : current.filter((id) => id !== paper.id)),
      saved: savedKeys.has(paper.key),
      saving,
      disabled: recommended && resolving,
      onOpen: () => void runPaperAction(paper, setReader),
      onFavorite: () => void runPaperAction(paper, toggle),
      onBibtex: () => void runPaperAction(paper, (resolved) => downloadBib([resolved.id]))
    }
  ))) : null, !recommended && !papers.length && !searching ? /* @__PURE__ */ React2.createElement("div", { className: "drw-extension-empty" }, /* @__PURE__ */ React2.createElement("h2", null, tab === "favorites" ? favorites.length ? "\u6CA1\u6709\u5339\u914D\u7684\u6536\u85CF" : "\u6682\u65E0\u6536\u85CF" : result ? "\u6CA1\u6709\u627E\u5230\u6587\u732E" : "\u641C\u7D22 arXiv \u6587\u732E"), /* @__PURE__ */ React2.createElement("p", null, tab === "favorites" ? favorites.length ? "\u8BD5\u8BD5\u5176\u4ED6\u7B5B\u9009\u5173\u952E\u8BCD\u3002" : "\u5728\u641C\u7D22\u7ED3\u679C\u4E2D\u70B9\u51FB\u300C\u6536\u85CF\u300D\u6DFB\u52A0\u6587\u732E\u3002" : result ? "\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\u3001\u4F5C\u8005\u6216 arXiv \u7F16\u53F7\u3002" : "\u8F93\u5165\u5173\u952E\u8BCD\u3001\u4F5C\u8005\u6216 arXiv \u7F16\u53F7\u3002")) : null, tab === "search" && result?.papers.length ? /* @__PURE__ */ React2.createElement("nav", { className: "drw-literature-pagination", "aria-label": "\u6587\u732E\u641C\u7D22\u5206\u9875" }, /* @__PURE__ */ React2.createElement("button", { type: "button", disabled: busy || !result.start, onClick: () => void search(result.query, Math.max(0, result.start - 20), result.sort) }, "\u4E0A\u4E00\u9875"), /* @__PURE__ */ React2.createElement("span", null, "\u7B2C ", Math.floor(result.start / 20) + 1, " \u9875"), /* @__PURE__ */ React2.createElement("button", { type: "button", disabled: busy || result.start + 20 >= result.total || result.start >= 1e3, onClick: () => void search(result.query, result.start + 20, result.sort) }, "\u4E0B\u4E00\u9875")) : null);
  return /* @__PURE__ */ React2.createElement("section", { className: "drw-extension-page drw-literature-page", "aria-label": "\u6587\u732E\u5E93" }, /* @__PURE__ */ React2.createElement("header", { className: "drw-extension-heading" }, /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("h1", null, "\u8BBA\u6587"), props.navigation), /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: props.onReturnChat }, "\u8FD4\u56DE\u804A\u5929")), /* @__PURE__ */ React2.createElement("div", { className: "drw-literature-tabs", role: "tablist", "aria-label": "\u6587\u732E\u89C6\u56FE" }, LITERATURE_TABS.map(([id, label], index) => /* @__PURE__ */ React2.createElement(
    "button",
    {
      key: id,
      ref: (element) => {
        tabButtons.current[id] = element;
      },
      type: "button",
      role: "tab",
      id: "drw-literature-tab-" + id,
      "aria-selected": tab === id,
      "aria-controls": "drw-literature-" + id,
      tabIndex: tab === id ? 0 : -1,
      onClick: () => openTab(id),
      onKeyDown: (event) => handleTabKeys(event, index)
    },
    label,
    id === "favorites" ? /* @__PURE__ */ React2.createElement("span", null, favorites.length) : null
  ))), LITERATURE_TABS.map(([id]) => /* @__PURE__ */ React2.createElement("div", { key: id, id: "drw-literature-" + id, role: "tabpanel", "aria-labelledby": "drw-literature-tab-" + id, hidden: tab !== id }, tab === id ? id === "team" ? /* @__PURE__ */ React2.createElement(TeamLiterature, { index: team, onOpen: setReader }) : paperPanel : null)), reader ? /* @__PURE__ */ React2.createElement(PdfReader, { key: reader.id, paper: reader, material: reader.material, onClose: closeReader, useUpdateGuard: props.useUpdateGuard }) : null);
}

// src/research-client.jsx
var css = research_client_default + literature_client_default;
async function api2(base, route = "", body) {
  const response = await fetch(base + route, { credentials: "same-origin", ...body === void 0 ? {} : { method: "POST", headers: { "content-type": "application/json", "x-research-workbench-ssh": "1" }, body: JSON.stringify(body) } });
  let data;
  try {
    data = await response.json();
  } catch {
    throw Error("\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BFB\u53D6\u7684\u54CD\u5E94");
  }
  if (!response.ok || !data.ok) throw Error(data.error || "\u64CD\u4F5C\u5931\u8D25");
  return data;
}
var readableTime = (value) => value && Number.isFinite(new Date(value).getTime()) ? new Date(value).toLocaleString("zh-CN", { hour12: false }) : "\u672A\u77E5";
function Heading({ title, intro, children, onReturnChat }) {
  return /* @__PURE__ */ React3.createElement("header", { className: "drw-extension-heading" }, /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("h1", null, title), intro ? /* @__PURE__ */ React3.createElement("p", null, intro) : null), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-actions" }, children, /* @__PURE__ */ React3.createElement("button", { type: "button", onClick: onReturnChat }, "\u8FD4\u56DE\u804A\u5929")));
}
function ErrorNotice({ message }) {
  return message ? /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-warning", role: "alert" }, message) : null;
}
var dayNumber = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || "") ? Date.parse(value + "T00:00:00Z") / 864e5 : null;
var localToday = () => {
  const now = /* @__PURE__ */ new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
};
var labelDate = (date2, today) => {
  const number = dayNumber(date2);
  if (number === null) return "\u672A\u516C\u5E03";
  const days = number - today;
  return days === 0 ? "\u4ECA\u5929" : days > 0 ? days + " \u5929\u540E" : "\u5DF2\u622A\u6B62";
};
var DIRECTIONS = { vision: "\u8BA1\u7B97\u673A\u89C6\u89C9", nlp: "\u81EA\u7136\u8BED\u8A00\u5904\u7406", medical: "\u533B\u5B66", science: "\u79D1\u5B66\u6570\u636E", robotics: "\u673A\u5668\u4EBA", reasoning: "\u63A8\u7406", agents: "\u667A\u80FD\u4F53", safety: "AI \u5B89\u5168", graph: "\u56FE\u5B66\u4E60", multimodal: "\u591A\u6A21\u6001" };
function CompetitionPage(props) {
  const [data, setData] = React3.useState(null), [loading, setLoading] = React3.useState(true), [error, setError] = React3.useState("");
  const [query, setQuery] = React3.useState(""), [platform, setPlatform] = React3.useState("all"), [direction, setDirection] = React3.useState("all"), [range, setRange] = React3.useState("90"), [academic, setAcademic] = React3.useState(false), [onlyFav, setOnlyFav] = React3.useState(false);
  const [favorites, setFavorites] = React3.useState(() => {
    try {
      const values = JSON.parse(localStorage.getItem("dsh-rwb-competition-favorites") || "[]");
      return Array.isArray(values) ? values.filter((x) => typeof x === "string").slice(0, 1e3) : [];
    } catch {
      return [];
    }
  });
  const mounted = React3.useRef(true);
  async function load(force = false) {
    setLoading(true);
    setError("");
    try {
      const value = await api2("/research-workbench/competitions", force ? "?refresh=1" : "");
      if (mounted.current) setData(value);
    } catch (error2) {
      if (mounted.current) setError(error2.message);
    } finally {
      if (mounted.current) setLoading(false);
    }
  }
  React3.useEffect(() => {
    mounted.current = true;
    void load();
    return () => {
      mounted.current = false;
    };
  }, []);
  const today = localToday(), all = data?.competitions || [], favoriteSet = new Set(favorites);
  const nextDate = (item) => item.timelineConflict ? null : [item.registrationDeadline, item.submissionDeadline].filter((value) => dayNumber(value) !== null && dayNumber(value) >= today).sort()[0] || null;
  const shown = all.filter((item) => {
    const date2 = nextDate(item), days = date2 ? dayNumber(date2) - today : null;
    if (range !== "all" && (days === null || days > Number(range))) return false;
    if (platform !== "all" && item.platform !== platform || direction !== "all" && !item.tags.includes(direction) || academic && !item.conference || onlyFav && !favoriteSet.has(item.id)) return false;
    return !query.trim() || [item.name, item.platform, item.sponsor, item.conference, ...item.tags, ...item.tags.map((tag) => DIRECTIONS[tag] || tag)].join(" ").toLowerCase().includes(query.trim().toLowerCase());
  }).sort((a, b) => (nextDate(a) || "9999").localeCompare(nextDate(b) || "9999") || a.name.localeCompare(b.name));
  function toggle(id) {
    const values = favoriteSet.has(id) ? favorites.filter((x) => x !== id) : [...favorites, id];
    setFavorites(values);
    try {
      localStorage.setItem("dsh-rwb-competition-favorites", JSON.stringify(values));
    } catch {
    }
  }
  return /* @__PURE__ */ React3.createElement("section", { className: "drw-extension-page", "aria-label": "\u79D1\u7814\u7ADE\u8D5B\u65E5\u5386", hidden: props.hidden }, /* @__PURE__ */ React3.createElement(Heading, { title: "\u7ADE\u8D5B", onReturnChat: props.onReturnChat }, /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: loading, onClick: () => void load(true) }, /* @__PURE__ */ React3.createElement(IconRefresh, { size: 17 }), loading ? "\u66F4\u65B0\u4E2D\u2026" : "\u66F4\u65B0\u8D5B\u4E8B")), /* @__PURE__ */ React3.createElement("section", { className: "drw-competition-materials", "aria-label": "\u53C2\u8D5B\u6750\u6599" }, /* @__PURE__ */ React3.createElement("h2", null, "\u53C2\u8D5B\u6750\u6599"), /* @__PURE__ */ React3.createElement("button", { type: "button", onClick: props.onDocument }, "\u53C2\u8D5B\u6587\u6863"), /* @__PURE__ */ React3.createElement("button", { type: "button", onClick: props.onSlides }, "\u53C2\u8D5B PPT")), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-stats" }, /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("strong", null, all.length), /* @__PURE__ */ React3.createElement("span", null, "\u8D5B\u4E8B\u8BB0\u5F55\uFF08\u542B\u5386\u53F2\uFF09")), /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("strong", null, all.filter((x) => {
    const date2 = nextDate(x);
    return date2 && dayNumber(date2) - today <= 30;
  }).length), /* @__PURE__ */ React3.createElement("span", null, "30 \u5929\u5185\u6709\u622A\u6B62\u8282\u70B9")), /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("strong", null, all.filter((x) => x.conference && nextDate(x)).length), /* @__PURE__ */ React3.createElement("span", null, "\u672A\u6765\u5B66\u672F\u4F1A\u8BAE\u7ADE\u8D5B")), /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("strong", null, favorites.length), /* @__PURE__ */ React3.createElement("span", null, "\u5DF2\u6536\u85CF"))), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-filters" }, /* @__PURE__ */ React3.createElement("label", null, "\u8D5B\u4E8B\u641C\u7D22", /* @__PURE__ */ React3.createElement("input", { type: "search", placeholder: "\u4F8B\u5982 NeurIPS / Kaggle / \u533B\u5B66", value: query, onChange: (e) => setQuery(e.target.value) })), /* @__PURE__ */ React3.createElement("label", null, "\u5E73\u53F0", /* @__PURE__ */ React3.createElement("select", { value: platform, onChange: (e) => setPlatform(e.target.value) }, /* @__PURE__ */ React3.createElement("option", { value: "all" }, "\u5168\u90E8\u5E73\u53F0"), [...new Set(all.map((x) => x.platform))].sort().map((x) => /* @__PURE__ */ React3.createElement("option", { key: x, value: x }, x)))), /* @__PURE__ */ React3.createElement("label", null, "\u7814\u7A76\u65B9\u5411", /* @__PURE__ */ React3.createElement("select", { value: direction, onChange: (e) => setDirection(e.target.value) }, /* @__PURE__ */ React3.createElement("option", { value: "all" }, "\u5168\u90E8\u65B9\u5411"), Object.entries(DIRECTIONS).map(([key, name]) => /* @__PURE__ */ React3.createElement("option", { key, value: key }, name)))), /* @__PURE__ */ React3.createElement("label", null, "\u65E5\u671F\u8303\u56F4", /* @__PURE__ */ React3.createElement("select", { value: range, onChange: (e) => setRange(e.target.value) }, /* @__PURE__ */ React3.createElement("option", { value: "30" }, "\u672A\u6765 30 \u5929"), /* @__PURE__ */ React3.createElement("option", { value: "90" }, "\u672A\u6765 90 \u5929"), /* @__PURE__ */ React3.createElement("option", { value: "365" }, "\u672A\u6765\u4E00\u5E74"), /* @__PURE__ */ React3.createElement("option", { value: "all" }, "\u5168\u90E8\uFF08\u542B\u5386\u53F2\u53CA\u5F85\u516C\u5E03\uFF09")))), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-checks" }, /* @__PURE__ */ React3.createElement("label", null, /* @__PURE__ */ React3.createElement("input", { type: "checkbox", checked: academic, onChange: (e) => setAcademic(e.target.checked) }), "\u4EC5\u5173\u8054\u5B66\u672F\u4F1A\u8BAE"), /* @__PURE__ */ React3.createElement("label", null, /* @__PURE__ */ React3.createElement("input", { type: "checkbox", checked: onlyFav, onChange: (e) => setOnlyFav(e.target.checked) }), "\u4EC5\u770B\u6536\u85CF")), /* @__PURE__ */ React3.createElement(ErrorNotice, { message: error }), data?.stale ? /* @__PURE__ */ React3.createElement("div", { role: "status", className: "drw-extension-warning" }, "\u5728\u7EBF\u66F4\u65B0\u5931\u8D25\uFF0C\u5F53\u524D\u5C55\u793A\u79BB\u7EBF\u7F13\u5B58\uFF1B\u8BF7\u6838\u5BF9\u8D5B\u4E8B\u5B98\u7F51\u3002") : null, /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-source" }, /* @__PURE__ */ React3.createElement("span", null, loading ? "\u6B63\u5728\u8BFB\u53D6\u8D5B\u4E8B\u2026" : shown.length + " \u6761\u7B5B\u9009\u7ED3\u679C", data?.sourceUpdatedAt ? " \xB7 \u6E90\u66F4\u65B0\u4E8E " + readableTime(data.sourceUpdatedAt) : "", data?.fetchedAt ? " \xB7 \u83B7\u53D6\u4E8E " + readableTime(data.fetchedAt) : ""), /* @__PURE__ */ React3.createElement("a", { href: "https://github.com/mlcontests/mlcontests.github.io", target: "_blank", rel: "noopener noreferrer" }, "ML Contests \u6570\u636E\u6E90")), /* @__PURE__ */ React3.createElement("div", { className: "drw-competition-list" }, shown.map((item) => /* @__PURE__ */ React3.createElement("article", { key: item.id, className: "drw-competition-row" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "drw-extension-star" + (favoriteSet.has(item.id) ? " active" : ""), "aria-label": (favoriteSet.has(item.id) ? "\u53D6\u6D88\u6536\u85CF " : "\u6536\u85CF ") + item.name, "aria-pressed": favoriteSet.has(item.id), onClick: () => toggle(item.id) }, /* @__PURE__ */ React3.createElement(IconStar, { size: 20, fill: favoriteSet.has(item.id) ? "currentColor" : "none" })), /* @__PURE__ */ React3.createElement("div", { className: "drw-competition-main" }, /* @__PURE__ */ React3.createElement("h2", null, item.name), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-tags" }, /* @__PURE__ */ React3.createElement("span", null, item.platform), item.conference ? /* @__PURE__ */ React3.createElement("span", null, item.conference, " ", item.conferenceYear || "") : null, item.tags.slice(0, 4).map((tag) => /* @__PURE__ */ React3.createElement("span", { key: tag }, DIRECTIONS[tag] || tag))), item.sponsor ? /* @__PURE__ */ React3.createElement("p", null, item.sponsor, item.prize ? " \xB7 \u5956\u91D1 " + item.prize : "") : null, item.note ? /* @__PURE__ */ React3.createElement("p", { className: "drw-extension-note" }, item.note) : null, /* @__PURE__ */ React3.createElement("a", { href: item.url, target: "_blank", rel: "noopener noreferrer" }, "\u8D5B\u4E8B\u5B98\u7F51 / \u5E73\u53F0 ", /* @__PURE__ */ React3.createElement(IconExternalLink, { size: 14 }))), /* @__PURE__ */ React3.createElement("div", { className: "drw-competition-dates" }, /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("span", null, "\u62A5\u540D\u622A\u6B62"), /* @__PURE__ */ React3.createElement("strong", null, item.registrationDeadline || "\u672A\u516C\u5E03"), /* @__PURE__ */ React3.createElement("small", null, labelDate(item.registrationDeadline, today))), /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("span", null, "\u63D0\u4EA4\u622A\u6B62"), /* @__PURE__ */ React3.createElement("strong", null, item.submissionDeadline || "\u672A\u516C\u5E03"), /* @__PURE__ */ React3.createElement("small", null, labelDate(item.submissionDeadline, today))), item.dateIssue ? /* @__PURE__ */ React3.createElement("small", null, item.timelineConflict ? "\u62A5\u540D\u4E0E\u63D0\u4EA4\u987A\u5E8F\u51B2\u7A81\uFF0C\u8BF7\u6838\u5BF9\u5B98\u7F51" : "\u6E90\u65E5\u671F\u683C\u5F0F\u5F85\u6838\u5BF9") : null))), !loading && !shown.length ? /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-empty" }, all.length ? "\u6CA1\u6709\u5339\u914D\u7684\u8D5B\u4E8B\uFF0C\u53EF\u4EE5\u6269\u5927\u65E5\u671F\u8303\u56F4\u6216\u8C03\u6574\u7B5B\u9009\u3002" : "\u6682\u65E0\u8D5B\u4E8B\u6570\u636E\uFF0C\u8BF7\u91CD\u8BD5\u66F4\u65B0\u3002") : null), data?.invalidDates || data?.timelineConflicts ? /* @__PURE__ */ React3.createElement("p", { className: "drw-extension-footnote" }, "\u90E8\u5206\u6E90\u65E5\u671F\u5F85\u6838\u5BF9\u3002\u8BF7\u4EE5\u8D5B\u4E8B\u5B98\u7F51\u4E3A\u51C6\u3002") : null);
}
var SSH = "/research-workbench/servers";
var STATUS = { unchecked: "\u672A\u6D4B\u8BD5", online: "\u6700\u8FD1\u6D4B\u8BD5\u901A\u8FC7", offline: "\u65E0\u6CD5\u8FDE\u63A5", "auth-failed": "\u8BA4\u8BC1\u5931\u8D25", "needs-trust": "\u5F85\u6838\u5BF9\u4E3B\u673A\u6307\u7EB9", "changed-key": "\u4E3B\u673A\u6307\u7EB9\u5DF2\u53D8\u5316", queued: "\u6392\u961F\u4E2D", connecting: "\u8FDE\u63A5\u4E2D", running: "\u8FD0\u884C\u4E2D", succeeded: "\u5DF2\u5B8C\u6210", failed: "\u5931\u8D25", unknown: "\u7ED3\u679C\u672A\u786E\u8BA4" };
var blankServer = () => ({ name: "", host: "", port: 22, username: "", auth: "agent", keyFile: "", password: "", passphrase: "", directory: "", note: "" });
function ServersPage(props) {
  const [data, setData] = React3.useState({ servers: [], jobs: [] }), [selected, setSelected] = React3.useState(null), [error, setError] = React3.useState(""), [busy, setBusy] = React3.useState(false), [loading, setLoading] = React3.useState(true);
  const [form, setForm] = React3.useState(null), [formBase, setFormBase] = React3.useState(""), [command, setCommand] = React3.useState(""), [jobTitle, setJobTitle] = React3.useState(""), [timeout, setTimeoutMinutes] = React3.useState(30), [jobId, setJobId] = React3.useState(null), [detail, setDetail] = React3.useState(null), [confirmRemove, setConfirmRemove] = React3.useState(false);
  const mounted = React3.useRef(true), currentJob = React3.useRef(null);
  currentJob.current = jobId;
  props.useUpdateGuard("research-ssh-form", !!form && JSON.stringify(form) !== formBase || !!command.trim(), busy);
  async function load() {
    const value = await api2(SSH);
    if (mounted.current) {
      setData(value);
      setSelected((id) => value.servers.some((x) => x.id === id) ? id : value.servers[0]?.id || null);
      setLoading(false);
    }
  }
  React3.useEffect(() => {
    mounted.current = true;
    let timer;
    const poll = async () => {
      try {
        await load();
        if (currentJob.current) {
          const value = await api2(SSH, "/jobs/" + currentJob.current);
          if (mounted.current) setDetail(value);
        }
      } catch (error2) {
        if (mounted.current) {
          setError(error2.message);
          setLoading(false);
        }
      }
      if (mounted.current) timer = setTimeout(poll, 3e3);
    };
    void poll();
    return () => {
      mounted.current = false;
      clearTimeout(timer);
    };
  }, []);
  async function action(route, body) {
    setBusy(true);
    setError("");
    try {
      const value = await api2(SSH, route, body);
      if (mounted.current) await load();
      return value;
    } catch (error2) {
      if (mounted.current) setError(error2.message);
      return null;
    } finally {
      if (mounted.current) setBusy(false);
    }
  }
  const server = data.servers.find((x) => x.id === selected), jobs = data.jobs.filter((x) => !selected || x.serverId === selected);
  function edit(item) {
    const value = item ? { ...item, password: "", passphrase: "" } : blankServer();
    setForm(value);
    setFormBase(JSON.stringify(value));
    setError("");
    setConfirmRemove(false);
  }
  async function save(event) {
    event.preventDefault();
    const value = { ...form, port: Number(form.port) };
    if (form.id) {
      if (!value.password) delete value.password;
      if (!value.passphrase) delete value.passphrase;
    }
    const result = await action("/save", value);
    if (result && mounted.current) {
      setSelected(result.server.id);
      setForm(null);
    }
  }
  async function trust() {
    const result = await action("/trust", { id: server.id, revision: server.revision, fingerprint: server.observedFingerprint, confirmation: "confirm-host-key" });
    if (result) await action("/check", { id: server.id });
  }
  async function submit(event) {
    event.preventDefault();
    const result = await action("/jobs", { serverId: server.id, title: jobTitle, command, timeoutMinutes: Number(timeout) });
    if (result && mounted.current) {
      setJobId(result.job.id);
      setCommand("");
      setJobTitle("");
      setDetail(await api2(SSH, "/jobs/" + result.job.id));
    }
  }
  async function showJob(id) {
    currentJob.current = id;
    setJobId(id);
    setDetail(null);
    try {
      const value = await api2(SSH, "/jobs/" + id);
      if (mounted.current && currentJob.current === id) setDetail(value);
    } catch (error2) {
      if (mounted.current) setError(error2.message);
    }
  }
  const field = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  return /* @__PURE__ */ React3.createElement("section", { className: "drw-extension-page", "aria-label": "SSH \u670D\u52A1\u5668\u5DE5\u4F5C\u53F0" }, /* @__PURE__ */ React3.createElement(Heading, { title: "\u670D\u52A1\u5668", intro: "\u8FDE\u63A5\u5B9E\u9A8C\u5BA4\u6216\u4E91\u7AEF Linux \u670D\u52A1\u5668\uFF0C\u68C0\u67E5 GPU\u3001\u8FD0\u884C\u5B9E\u9A8C\u5E76\u4FDD\u7559\u4EFB\u52A1\u65E5\u5FD7\u3002", onReturnChat: props.onReturnChat }, /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: () => edit(null) }, /* @__PURE__ */ React3.createElement(IconPlus, { size: 17 }), "\u6DFB\u52A0\u670D\u52A1\u5668")), /* @__PURE__ */ React3.createElement(ErrorNotice, { message: error }), form ? /* @__PURE__ */ React3.createElement("form", { className: "drw-server-form", onSubmit: (event) => void save(event) }, /* @__PURE__ */ React3.createElement("h2", null, form.id ? "\u7F16\u8F91\u8FDE\u63A5" : "\u6DFB\u52A0 SSH \u670D\u52A1\u5668"), /* @__PURE__ */ React3.createElement("div", { className: "drw-server-fields" }, /* @__PURE__ */ React3.createElement("label", null, "\u540D\u79F0", /* @__PURE__ */ React3.createElement("input", { required: true, maxLength: 100, value: form.name, onChange: (e) => field("name", e.target.value), placeholder: "\u4F8B\u5982 \u5B9E\u9A8C\u5BA4 GPU" })), /* @__PURE__ */ React3.createElement("label", null, "\u4E3B\u673A\u5730\u5740", /* @__PURE__ */ React3.createElement("input", { required: true, value: form.host, onChange: (e) => field("host", e.target.value), placeholder: "\u670D\u52A1\u5668 IP \u6216\u57DF\u540D" })), /* @__PURE__ */ React3.createElement("label", null, "SSH \u7AEF\u53E3", /* @__PURE__ */ React3.createElement("input", { type: "number", min: 1, max: 65535, required: true, value: form.port, onChange: (e) => field("port", e.target.value) })), /* @__PURE__ */ React3.createElement("label", null, "SSH \u7528\u6237\u540D", /* @__PURE__ */ React3.createElement("input", { required: true, value: form.username, onChange: (e) => field("username", e.target.value), autoComplete: "off" })), /* @__PURE__ */ React3.createElement("label", null, "\u8BA4\u8BC1\u65B9\u5F0F", /* @__PURE__ */ React3.createElement("select", { value: form.auth, onChange: (e) => field("auth", e.target.value) }, /* @__PURE__ */ React3.createElement("option", { value: "agent" }, "\u672C\u673A SSH Agent"), /* @__PURE__ */ React3.createElement("option", { value: "key" }, "\u672C\u673A\u79C1\u94A5\u6587\u4EF6"), /* @__PURE__ */ React3.createElement("option", { value: "password" }, "SSH \u5BC6\u7801"))), form.auth === "password" ? /* @__PURE__ */ React3.createElement("label", null, "SSH \u5BC6\u7801", /* @__PURE__ */ React3.createElement("input", { type: "password", autoComplete: "new-password", value: form.password, onChange: (e) => field("password", e.target.value), placeholder: form.hasPassword ? "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4FDD\u6301\u539F\u5BC6\u7801" : "\u4EC5\u5728\u672C\u673A\u4FDD\u62A4\u4FDD\u5B58" })) : null, form.auth === "key" ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("label", null, "\u672C\u673A\u79C1\u94A5\u7EDD\u5BF9\u8DEF\u5F84", /* @__PURE__ */ React3.createElement("input", { value: form.keyFile, required: true, onChange: (e) => field("keyFile", e.target.value), placeholder: "C:\\Users\\\u7528\u6237\u540D\\.ssh\\id_ed25519" })), /* @__PURE__ */ React3.createElement("label", null, "\u79C1\u94A5\u53E3\u4EE4\uFF08\u53EF\u9009\uFF09", /* @__PURE__ */ React3.createElement("input", { type: "password", autoComplete: "new-password", value: form.passphrase, onChange: (e) => field("passphrase", e.target.value), placeholder: form.hasPassphrase ? "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4FDD\u6301\u539F\u53E3\u4EE4" : "\u79C1\u94A5\u6CA1\u6709\u53E3\u4EE4\u5219\u7559\u7A7A" }))) : null, /* @__PURE__ */ React3.createElement("label", null, "\u8FDC\u7A0B\u5DE5\u4F5C\u76EE\u5F55", /* @__PURE__ */ React3.createElement("input", { value: form.directory, onChange: (e) => field("directory", e.target.value), placeholder: "/home/user/project\uFF1B\u7559\u7A7A\u4F7F\u7528\u4E3B\u76EE\u5F55" })), /* @__PURE__ */ React3.createElement("label", null, "\u5907\u6CE8", /* @__PURE__ */ React3.createElement("input", { maxLength: 500, value: form.note, onChange: (e) => field("note", e.target.value) }))), /* @__PURE__ */ React3.createElement("p", { className: "drw-extension-note" }, "\u8FDE\u63A5\u4FE1\u606F\u5728\u672C\u673A\u4FDD\u5B58\uFF1B\u5BC6\u7801\u4E0D\u8FD4\u56DE\u7ED9 AI\u3002Windows \u4F7F\u7528\u5F53\u524D\u7528\u6237\u7684\u7CFB\u7EDF\u51ED\u636E\u4FDD\u62A4\u3002\u6B64\u5904\u4E0D\u4FEE\u6539\u670D\u52A1\u5668 SSH \u914D\u7F6E\u3002"), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-actions" }, /* @__PURE__ */ React3.createElement("button", { className: "drw-extension-primary", disabled: busy, type: "submit" }, busy ? "\u4FDD\u5B58\u4E2D\u2026" : "\u4FDD\u5B58\u8FDE\u63A5"), /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: () => setForm(null) }, "\u53D6\u6D88"))) : null, /* @__PURE__ */ React3.createElement("div", { className: "drw-server-layout" }, /* @__PURE__ */ React3.createElement("aside", { className: "drw-server-list", "aria-label": "\u5DF2\u4FDD\u5B58\u670D\u52A1\u5668" }, data.servers.map((item) => /* @__PURE__ */ React3.createElement("button", { type: "button", key: item.id, className: selected === item.id ? "selected" : "", "aria-pressed": selected === item.id, "aria-label": "\u9009\u62E9\u670D\u52A1\u5668 " + item.name, onClick: () => {
    setSelected(item.id);
    setConfirmRemove(false);
  } }, /* @__PURE__ */ React3.createElement(IconServer, { size: 21 }), /* @__PURE__ */ React3.createElement("span", null, /* @__PURE__ */ React3.createElement("strong", null, item.name), /* @__PURE__ */ React3.createElement("small", null, item.username, "@", item.host, ":", item.port), /* @__PURE__ */ React3.createElement("small", null, STATUS[item.connectionStatus] || "\u672A\u6D4B\u8BD5")))), !data.servers.length ? /* @__PURE__ */ React3.createElement("p", null, loading ? "\u6B63\u5728\u8BFB\u53D6\u670D\u52A1\u5668\u2026" : "\u8FD8\u6CA1\u6709\u8FDE\u63A5\u3002\u6DFB\u52A0\u4F60\u7684\u5B9E\u9A8C\u670D\u52A1\u5668\u540E\uFF0C\u53EF\u5728\u8FD9\u91CC\u7BA1\u7406\u3002") : null), /* @__PURE__ */ React3.createElement("main", { className: "drw-server-main" }, server ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("div", { className: "drw-server-detail-heading" }, /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("h2", null, server.name), /* @__PURE__ */ React3.createElement("p", null, server.username, "@", server.host, ":", server.port), /* @__PURE__ */ React3.createElement("small", null, server.checkedAt ? "\u4E0A\u6B21\u6D4B\u8BD5 " + readableTime(server.checkedAt) : "\u5148\u6D4B\u8BD5\u8FDE\u63A5\uFF0C\u518D\u6838\u5BF9\u4E3B\u673A\u6307\u7EB9\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: () => void action("/check", { id: server.id }) }, /* @__PURE__ */ React3.createElement(IconRefresh, { size: 16 }), "\u6D4B\u8BD5\u8FDE\u63A5 / GPU"), /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: () => edit(server) }, "\u7F16\u8F91"), /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: () => setConfirmRemove(true) }, "\u79FB\u9664"))), confirmRemove ? /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-warning" }, "\u79FB\u9664\u6B64\u673A\u4FDD\u5B58\u7684\u8FDE\u63A5\u548C\u51ED\u636E\uFF1F\u8FDC\u7AEF\u6587\u4EF6\u548C\u5386\u53F2\u4EFB\u52A1\u8BB0\u5F55\u4FDD\u7559\u3002", /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: async () => {
    if (await action("/remove", { id: server.id, revision: server.revision })) setConfirmRemove(false);
  } }, "\u786E\u8BA4\u79FB\u9664\u8FDE\u63A5"), /* @__PURE__ */ React3.createElement("button", { type: "button", onClick: () => setConfirmRemove(false) }, "\u4FDD\u7559"))) : null, /* @__PURE__ */ React3.createElement("p", { className: "drw-server-connection-status", role: "status" }, STATUS[server.connectionStatus], server.message ? " \xB7 " + server.message : ""), ["needs-trust", "changed-key"].includes(server.connectionStatus) && server.observedFingerprint ? /* @__PURE__ */ React3.createElement("div", { className: "drw-server-trust" }, /* @__PURE__ */ React3.createElement(IconShieldCheck, { size: 22 }), /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("strong", null, server.connectionStatus === "changed-key" ? "\u4E3B\u673A\u6307\u7EB9\u4E0E\u4E4B\u524D\u4E0D\u540C" : "\u9996\u6B21\u8FDE\u63A5\uFF1A\u8BF7\u6838\u5BF9\u4E3B\u673A\u6307\u7EB9"), /* @__PURE__ */ React3.createElement("p", null, "\u5411\u670D\u52A1\u5668\u7BA1\u7406\u5458\u6838\u5BF9\u4E0B\u65B9 SHA-256 \u6307\u7EB9\uFF0C\u786E\u8BA4\u540E\u624D\u4F1A\u53D1\u9001\u8BA4\u8BC1\u4FE1\u606F\u3002"), /* @__PURE__ */ React3.createElement("code", null, server.observedFingerprint), /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: () => void trust() }, "\u5DF2\u6838\u5BF9\uFF0C\u4FE1\u4EFB\u6B64\u6307\u7EB9"))) : null, server.gpus.length ? /* @__PURE__ */ React3.createElement("div", { className: "drw-gpu-table" }, /* @__PURE__ */ React3.createElement("table", null, /* @__PURE__ */ React3.createElement("thead", null, /* @__PURE__ */ React3.createElement("tr", null, /* @__PURE__ */ React3.createElement("th", null, "GPU"), /* @__PURE__ */ React3.createElement("th", null, "\u4F7F\u7528\u7387"), /* @__PURE__ */ React3.createElement("th", null, "\u663E\u5B58\u5360\u7528"))), /* @__PURE__ */ React3.createElement("tbody", null, server.gpus.map((gpu, index) => /* @__PURE__ */ React3.createElement("tr", { key: index }, /* @__PURE__ */ React3.createElement("td", null, gpu.name), /* @__PURE__ */ React3.createElement("td", null, gpu.utilization, "%"), /* @__PURE__ */ React3.createElement("td", null, gpu.memoryUsed, " / ", gpu.memoryTotal, " MiB")))))) : null, /* @__PURE__ */ React3.createElement("form", { className: "drw-server-job-form", onSubmit: (event) => void submit(event) }, /* @__PURE__ */ React3.createElement("h3", null, /* @__PURE__ */ React3.createElement(IconTerminal2, { size: 19 }), "\u8FD0\u884C\u8FDC\u7A0B\u4EFB\u52A1"), /* @__PURE__ */ React3.createElement("p", null, "\u5DE5\u4F5C\u76EE\u5F55\uFF1A", server.directory || "SSH \u7528\u6237\u4E3B\u76EE\u5F55", "\u3002\u4E5F\u53EF\u4EE5\u5728 DSH \u804A\u5929\u4E2D\u8BA9 AI \u4F7F\u7528 research_server \u5DE5\u5177\u63D0\u4EA4\u4EFB\u52A1\u3002"), /* @__PURE__ */ React3.createElement("label", null, "\u4EFB\u52A1\u540D\u79F0", /* @__PURE__ */ React3.createElement("input", { maxLength: 120, value: jobTitle, onChange: (e) => setJobTitle(e.target.value), placeholder: "\u4F8B\u5982 \u57FA\u7EBF\u8BAD\u7EC3" })), /* @__PURE__ */ React3.createElement("label", null, "\u8FDC\u7A0B\u547D\u4EE4", /* @__PURE__ */ React3.createElement("textarea", { required: true, maxLength: 12e3, value: command, onChange: (e) => setCommand(e.target.value), placeholder: "\u4F8B\u5982 python train.py --config configs/baseline.yaml", rows: 4 })), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-actions" }, /* @__PURE__ */ React3.createElement("label", null, "\u672C\u673A\u8DDF\u8E2A\u65F6\u9650\uFF08\u5206\u949F\uFF09", /* @__PURE__ */ React3.createElement("input", { type: "number", min: 1, max: 1440, value: timeout, onChange: (e) => setTimeoutMinutes(e.target.value) })), /* @__PURE__ */ React3.createElement("button", { className: "drw-extension-primary", type: "submit", disabled: busy || !server.fingerprint || !command.trim() }, "\u63D0\u4EA4\u8FDC\u7A0B\u4EFB\u52A1")), /* @__PURE__ */ React3.createElement("small", null, "\u65AD\u7F51\u3001\u9000\u51FA\u5E94\u7528\u6216\u505C\u6B62\u8DDF\u8E2A\u4E0D\u4EE3\u8868\u8FDC\u7AEF\u8FDB\u7A0B\u5DF2\u7EC8\u6B62\uFF1B\u7ED3\u679C\u672A\u786E\u8BA4\u65F6\u8BF7\u5148\u6838\u5BF9\u670D\u52A1\u5668\uFF0C\u907F\u514D\u91CD\u590D\u8FD0\u884C\u3002")), /* @__PURE__ */ React3.createElement("section", { className: "drw-server-jobs", "aria-label": "\u8FDC\u7A0B\u4EFB\u52A1\u8BB0\u5F55" }, /* @__PURE__ */ React3.createElement("h3", null, "\u4EFB\u52A1\u8BB0\u5F55"), jobs.length ? jobs.map((job) => /* @__PURE__ */ React3.createElement("button", { type: "button", key: job.id, className: jobId === job.id ? "selected" : "", onClick: () => void showJob(job.id) }, /* @__PURE__ */ React3.createElement("strong", null, job.title), /* @__PURE__ */ React3.createElement("span", null, STATUS[job.status] || job.status), /* @__PURE__ */ React3.createElement("small", null, readableTime(job.createdAt)))) : /* @__PURE__ */ React3.createElement("p", null, "\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u4EFB\u52A1\u548C\u65E5\u5FD7\u4F1A\u4FDD\u7559\uFF0C\u5207\u6362\u9875\u9762\u540E\u53EF\u7EE7\u7EED\u67E5\u770B\u3002"))) : /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-empty" }, /* @__PURE__ */ React3.createElement(IconServer, { size: 38 }), /* @__PURE__ */ React3.createElement("h2", null, "\u8FDE\u63A5\u4F60\u7684\u79D1\u7814\u7B97\u529B"), /* @__PURE__ */ React3.createElement("p", null, "\u6DFB\u52A0\u670D\u52A1\u5668\u540E\uFF0C\u6D4B\u8BD5 SSH \u4E0E GPU\uFF0C\u518D\u8FD0\u884C\u4EFB\u52A1\u3002"), /* @__PURE__ */ React3.createElement("button", { type: "button", onClick: () => edit(null) }, "\u6DFB\u52A0\u7B2C\u4E00\u53F0\u670D\u52A1\u5668")))), jobId ? /* @__PURE__ */ React3.createElement("section", { className: "drw-server-log", "aria-label": "SSH \u4EFB\u52A1\u65E5\u5FD7" }, /* @__PURE__ */ React3.createElement("header", null, /* @__PURE__ */ React3.createElement("h2", null, detail?.job.title || "\u6B63\u5728\u8BFB\u53D6\u65E5\u5FD7\u2026"), /* @__PURE__ */ React3.createElement("div", { className: "drw-extension-actions" }, detail?.job.canStopTracking ? /* @__PURE__ */ React3.createElement("button", { type: "button", disabled: busy, onClick: async () => {
    const value = await action("/stop", { id: jobId });
    if (value) setDetail(await api2(SSH, "/jobs/" + jobId));
  } }, "\u505C\u6B62\u672C\u673A\u8DDF\u8E2A") : null, /* @__PURE__ */ React3.createElement("button", { type: "button", onClick: () => {
    setJobId(null);
    setDetail(null);
  } }, "\u6536\u8D77\u65E5\u5FD7"))), detail ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("p", { role: "status" }, STATUS[detail.job.status], " \xB7 ", detail.job.message), /* @__PURE__ */ React3.createElement("pre", { className: "drw-server-command" }, detail.job.command), /* @__PURE__ */ React3.createElement("h3", null, "\u6807\u51C6\u8F93\u51FA"), /* @__PURE__ */ React3.createElement("pre", null, detail.stdout || "\u6682\u65E0\u8F93\u51FA"), detail.stderr ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("h3", null, "\u6807\u51C6\u9519\u8BEF"), /* @__PURE__ */ React3.createElement("pre", null, detail.stderr)) : null, detail.truncated ? /* @__PURE__ */ React3.createElement("small", null, "\u5F53\u524D\u5C55\u793A\u65E5\u5FD7\u5C3E\u90E8\uFF0C\u5B8C\u6574\u6355\u83B7\u6587\u4EF6\u4FDD\u5B58\u5728\u672C\u673A\u4EFB\u52A1\u76EE\u5F55\u3002") : null) : null) : null);
}
/*! Bundled license information:

@tabler/icons-react/dist/esm/defaultAttributes.mjs:
@tabler/icons-react/dist/esm/createReactComponent.mjs:
@tabler/icons-react/dist/esm/icons/IconBooks.mjs:
@tabler/icons-react/dist/esm/icons/IconChevronLeft.mjs:
@tabler/icons-react/dist/esm/icons/IconChevronRight.mjs:
@tabler/icons-react/dist/esm/icons/IconDownload.mjs:
@tabler/icons-react/dist/esm/icons/IconExternalLink.mjs:
@tabler/icons-react/dist/esm/icons/IconPlus.mjs:
@tabler/icons-react/dist/esm/icons/IconRefresh.mjs:
@tabler/icons-react/dist/esm/icons/IconSearch.mjs:
@tabler/icons-react/dist/esm/icons/IconServer.mjs:
@tabler/icons-react/dist/esm/icons/IconShieldCheck.mjs:
@tabler/icons-react/dist/esm/icons/IconStar.mjs:
@tabler/icons-react/dist/esm/icons/IconTerminal2.mjs:
@tabler/icons-react/dist/esm/icons/IconTrophy.mjs:
@tabler/icons-react/dist/esm/icons/IconX.mjs:
@tabler/icons-react/dist/esm/tabler-icons-react.mjs:
  (**
   * @license @tabler/icons-react v3.50.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

return module.exports; })(require);
/* RESEARCH_EXTENSION_END */

      const SIDEBAR_PANELS = Object.freeze([
        { id:'research-literature', page:'paper', section:'library', order:20, title:'论文', icon:'book' },
        { id:'research-documents', page:'files', kind:'documents', order:30, title:'文档写作', icon:'filetext' },
        { id:'research-slides', page:'files', kind:'slides', purpose:'group-meeting', order:40, title:'PPT', icon:'presentation' },
        { id:'research-contests', page:'competitions', order:50, title:'竞赛' },
      ]);
      const PANELS = Object.freeze([...SIDEBAR_PANELS,
        { id:'research-papers', page:'paper', section:'writing', title:'论文' },
        { id:'research-ccf', page:'paper', section:'submission', title:'论文' },
        { id:'research-proposals', page:'files', kind:'proposal', title:'项目书' },
        { id:'research-ip', page:'files', kind:'ip', title:'专利与软著' },
        { id:'research-competitions', page:'competitions', title:'竞赛' },
        { id:'research-servers', page:'servers', title:'服务器' },
      ]);

      const SHAPES = Object.freeze({
        filetext: ['M5 2h10l4 4v16H5z','M15 2v5h4','M8 12h8','M8 16h8'],
        shield: ['M12 2l9 4v6c0 6-3.8 9.5-9 11C6.8 21.5 3 18 3 12V6z','M9 12l2 2 4-4'],
        book: [
          'M4 19.5A2.5 2.5 0 0 1 6.5 17H20',
          'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z',
        ],
        presentation: [
          'M2 3h20v14H2z',
          'M8 21l4-4 4 4',
          'M12 17v4',
        ],
        calendar: ['M8 2v4','M16 2v4','M3 10h18','M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z','M8 14h3','M8 18h3'],
        flask: [
          'M9 3h6',
          'M10 3v7l-5.6 9a2 2 0 0 0 1.7 3h11.8a2 2 0 0 0 1.7-3L14 10V3',
          'M7 16h10',
        ],
        checklist: [
          'M9 6h12',
          'M9 12h12',
          'M9 18h12',
          'M3 6l1.3 1.3L6 5',
          'M3 12l1.3 1.3L6 11',
          'M3 18l1.3 1.3L6 17',
        ],
        arrowleft: ['M19 12H5', 'm12 19-7-7 7-7'],
        arrowright: ['M5 12h14', 'm12 5 7 7-7 7'],
        check: ['M20 6 9 17l-5-5'],
        layers: ['M3 9l9-6 9 6-9 6-9-6Z','m3 13 9 6 9-6'],
      });

      function Icon(props) {
        const size = props.size || 18;
        return h('svg', {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.75,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        }, (SHAPES[props.name] || SHAPES.layers).map((d, index) => h('path', { key: index, d })));
      }

      function PanelIcon(props) {
        return h(Icon, { name: props.icon, size: props.size });
      }

      const PAPER_SECTIONS = [
        ['library', '文献库'],
        ['writing', '论文写作'],
        ['submission', '投稿工具'],
      ];

      function PaperHub(props) {
        const [section, setSection] = React.useState(props.panel.section);
        const saveBeforeLeaving = React.useRef(null);
        const handoff = fileClient.useMaterialHandoff('existing-paper');
        React.useEffect(() => {
          if (handoff.pending) setSection('writing');
        }, [handoff.pending?.id]);
        async function openSection(next) {
          if (section === next || (saveBeforeLeaving.current && !await saveBeforeLeaving.current())) return;
          setSection(next);
        }
        const navigation = h('nav', { className:'drw-paper-nav', 'aria-label':'论文工作区' },
          PAPER_SECTIONS.map(([id, label]) => h('button', {
            key:id, type:'button', 'aria-current':section === id ? 'page' : undefined,
            onClick:() => void openSection(id),
          }, label))
        );
        const pageProps = { ...props, navigation };
        if (section === 'writing') return h(PaperPage, { ...pageProps, saveBeforeLeaving, handoff });
        if (section === 'submission') return h(DeadlinePage, pageProps);
        return h(researchClient.LiteraturePage, pageProps);
      }

      function CompetitionHub(props) {
        const [material, setMaterial] = React.useState(null);
        const calendar = h(researchClient.CompetitionPage, {
          ...props,
          hidden: !!material,
          onDocument: () => setMaterial({ kind:'proposal', purpose:'competition-document', title:'参赛文档' }),
          onSlides: () => setMaterial({ kind:'slides', purpose:'competition-slides', title:'参赛 PPT' }),
        });
        return h(React.Fragment, null, calendar, material && h(fileClient.FileWorkspace, {
          ...props,
          panel: material,
          onBack: () => setMaterial(null),
          backLabel: '返回竞赛',
        }));
      }

      // DSH global main-panel contribution for proposals, editable slides,
      // and patent/software copyright materials. Files live on the Host.
      const ARTIFACT_API = '/research-workbench/content';
      function makeId() {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
        const a = new Uint8Array(16);
        if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(a);
        else for (let i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256);
        a[6] = (a[6] & 15) | 64; a[8] = (a[8] & 63) | 128;
        const k = [...a].map(v => v.toString(16).padStart(2, '0')).join('');
        return k.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
      }
      async function artifactRequest(url, options = {}) {
        const response = await fetch(ARTIFACT_API + url, {
          credentials: 'same-origin',
          ...options,
          headers: { ...(options.body ? { 'content-type': 'application/json' } : {}), ...options.headers },
        });
        let data;
        try { data = await response.json(); }
        catch { throw new Error(`无法连接 DSH 成果服务（HTTP ${response.status}），请更新插件并重启 DSH。`); }
        if (!response.ok || !data || data.ok !== true) {
          const error = new Error(data?.error || `成果服务返回错误（${response.status}）`);
          error.code = data?.code || 'UNKNOWN';
          throw error;
        }
        return data;
      }
      const sendBody = body => JSON.stringify(body);
      const editorCount = d => d ? (d.slides || d.sections || []).length : 0;
      const artifactUrl = (kind,id) => `/${kind}/${encodeURIComponent(id)}`;
      const exportUrl = (kind,id,format) => ARTIFACT_API + artifactUrl(kind,id) + `/export?format=${format}`;
      const productLabels = { proposal: '项目书', slides: 'PPT', ip: '专利与软著' };
      const sectionLabel = kind => kind === 'slides' ? '幻灯片' : '章节';
      const textRows = (text, limit=28) => String(text || '').split('\n').slice(0,limit);

      function ArchivedDrafts({ kinds }) {
        const [items, setItems] = React.useState([]);
        React.useEffect(() => {
          let live = true;
          Promise.allSettled(kinds.map(async kind => {
            const data = await artifactRequest('/' + kind);
            return data.items.map(item => ({ ...item, kind }));
          })).then(results => {
            if (live) setItems(results.flatMap(result => result.status === 'fulfilled' ? result.value : []));
          });
          return () => { live = false; };
        }, [kinds]);
        if (!items.length) return null;
        return h('details', { className:'drw-file-archive' },
          h('summary', null, '历史草稿'),
          h('ul', null, items.map(item => h('li', { key:item.kind + ':' + item.id },
            h('span', null, item.title),
            h('a', { href:exportUrl(item.kind, item.id, item.kind === 'slides' ? 'pptx' : 'docx'), download:true },
              item.kind === 'slides' ? '下载 PPTX' : '下载 Word')
          )))
        );
      }

      const ARCHIVED_DOCUMENT_KINDS = ['proposal', 'ip'];
      const ARCHIVED_PRESENTATION_KINDS = ['slides'];
      function OfficeHub(props) {
        const kinds = props.panel.kind === 'documents' ? ARCHIVED_DOCUMENT_KINDS : ARCHIVED_PRESENTATION_KINDS;
        return h(fileClient.FileWorkspace, props, h(ArchivedDrafts, { kinds }));
      }

      // Only editing/activity flags leave this browser. Update operations are
      // owned by the Host, so switching panels does not lose their outcome.
      const updateGuards = new Map(), updateListeners = new Set();
      let updateView = { data: null, error: '', busy: false }, updatePending = false, updateFlight;
      let updateClientId;
      try {
        updateClientId = sessionStorage.getItem('research-update-client') || makeId();
        sessionStorage.setItem('research-update-client', updateClientId);
      } catch { updateClientId = makeId(); }
      const updateClient = () => ({ id: updateClientId, dirty: [...updateGuards.values()].some(x => x.dirty), busy: [...updateGuards.values()].some(x => x.busy) });
      function publishUpdate(patch) { updateView = { ...updateView, ...patch }; for (const listen of updateListeners) listen(); }
      async function updateRequest(input = { action: 'state' }) {
        if (updatePending) {
          if (input.action === 'state') return false;
          await updateFlight;
          return updateRequest(input);
        }
        let finish;
        updateFlight = new Promise(resolve => { finish = resolve; });
        updatePending = true;
        const manual = input.action !== 'state';
        if (manual) publishUpdate({ busy: true, error: '' });
        try {
          const response = await fetch('/api/research-workbench/updates', {
            method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json', 'x-research-workbench-updates': '1' },
            body: JSON.stringify({ ...input, client: updateClient() }), signal: AbortSignal.timeout(20000),
          });
          let result;
          try { result = await response.json(); }
          catch { throw Error(`更新服务不可用（HTTP ${response.status}），请重启 DSH 后重试。`); }
          if (!response.ok || !result.ok) throw Error(result.error || '无法读取插件更新状态。');
          if (!updateView.data || result.value.revision >= updateView.data.revision) publishUpdate({ data: result.value, error: '' });
          return true;
        } catch (error) { publishUpdate({ error: error.message || '更新服务不可用，请重启 DSH 后重试。' }); return false; }
        finally { updatePending = false; finish(); if (manual) publishUpdate({ busy: false }); }
      }
      function useUpdateGuard(key, dirty, busy) {
        React.useEffect(() => {
          updateGuards.set(key, { dirty, busy });
          return () => { updateGuards.delete(key); };
        }, [key, dirty, busy]);
      }
      const useUpdates = () => React.useSyncExternalStore(callback => { updateListeners.add(callback); return () => updateListeners.delete(callback); }, () => updateView);
      function UpdateFooter({ subject } = {}) {
        if (!['bundle', 'row'].includes(subject?.kind) || subject?.pkg?.name !== 'dsh-research-workbench') return null;
        return h(ResearchUpdates, { detail: true });
      }
      function ResearchUpdates({ detail = false } = {}) {
        const { data, error, busy } = useUpdates();
        React.useEffect(() => {
          if (!detail) return;
          publishUpdate({ detailVisible: true });
          return () => publishUpdate({ detailVisible: false });
        }, [detail]);
        const [confirming, setConfirming] = React.useState(false);
        const [notes, setNotes] = React.useState(false);
        const pending = busy || data?.installing;
        const choice = action => updateRequest({ action, revision: data.revision, version: data.release?.version });
        const install = async () => {
          if (await updateRequest({ action: 'install', revision: data.revision, version: data.release.version, confirmation: 'update-research-plugin' })) setConfirming(false);
        };
        return h('section', { className: 'drw-updates', 'aria-label': '科研插件版本与更新' },
          h('div', { className: 'drw-update-heading' }, h('h3', null, '版本与更新'), h('button', { disabled: pending, onClick: () => { setConfirming(false); void updateRequest({ action: 'check' }); } }, busy ? '正在处理…' : '检查更新')),
          data ? h(React.Fragment, null,
            h('p', null, '科研工作台 · 已安装 ', data.installedVersion || '暂不可读', data.runningVersion !== data.installedVersion ? ' · 本次运行 ' + data.runningVersion : ''),
            h('p', { role: 'status' }, data.operation?.message || (!data.installedVersion ? '无法读取已安装版本，请在原生插件管理中核对。' : data.available ? `发现新版本：${data.installedVersion} → ${data.release.version}` : data.checkedAt && !data.lastError ? '当前没有更高的稳定版本' : '等待检查更新')),
            data.checkedAt && h('p', { className: 'drw-update-muted' }, '上次检查成功：' + new Date(data.checkedAt).toLocaleString()),
            data.lastError && h('p', { className: 'drw-update-error', role: 'alert' }, '检查失败：' + data.lastError),
            data.available && h('div', { className: 'drw-update-actions' },
              h('button', { className: 'drw-update-primary', disabled: pending || ['restart-required', 'unknown', 'restore-failed'].includes(data.operation?.status), onClick: () => setConfirming(true) }, data.installing ? '更新进行中…' : '更新此插件'),
              h('button', { disabled: pending, onClick: () => choice('later') }, '明天再提醒'),
              h('button', { disabled: pending, onClick: () => choice('ignore') }, data.ignoredVersion === data.release.version ? '已忽略此版本提醒' : '忽略此版本提醒')),
            confirming && h('div', { className: 'drw-update-confirm', role: 'group', 'aria-label': '确认更新科研插件' },
              h('strong', null, `确认更新到 ${data.release.version}？`),
              h('p', null, '请先保存所有科研页面并结束任务。更新完成后需手动重启 DSH；失败时会尝试恢复原插件包。'),
              h('div', { className: 'drw-update-actions' }, h('button', { className: 'drw-update-primary', disabled: pending, onClick: install }, '确认下载并更新'), h('button', { disabled: pending, onClick: () => setConfirming(false) }, '取消'))),
            data.release && h(React.Fragment, null,
              h('button', { 'aria-expanded': notes, onClick: () => setNotes(!notes) }, notes ? '收起更新记录' : '更新记录'),
              notes && h('div', null, h('pre', null, data.release.notes || '此版本未提供更新说明。'), h('a', { href: data.release.page, target: '_blank', rel: 'noopener noreferrer' }, '在 GitHub 查看发行版'))),
            h('label', { className: 'drw-update-preference' }, h('input', { type: 'checkbox', checked: data.checkEnabled, disabled: pending, onChange: event => updateRequest({ action: 'preferences', checkEnabled: event.target.checked, revision: data.revision }) }), '自动检查更新（每天一次，安装前需要确认）'),
            data.deferredUntil > Date.now() && h('p', { className: 'drw-update-muted' }, '已暂停提醒至 ' + new Date(data.deferredUntil).toLocaleString()),
          ) : h('p', null, '正在读取更新状态…'),
          error && h('p', { className: 'drw-update-error', role: 'alert' }, error));
      }
      function UpdateReminder() {
        const { data, busy, detailVisible } = useUpdates();
        const [open, setOpen] = React.useState(false);
        const dialog = React.useRef(null);
        React.useEffect(() => {
          if (data?.installing) dialog.current?.showModal();
          return () => dialog.current?.close();
        }, [data?.installing]);
        if (data?.installing) return h('dialog', { ref: dialog, className: 'drw-update-progress', onCancel: event => event.preventDefault(), 'aria-label': '科研插件正在更新' }, h('h3', null, '正在更新科研工作台'), h('p', { role: 'status' }, data.operation?.message), h('p', null, '请等待更新结束。关闭这个页面不会取消宿主上的安装。'));
        if (!data?.reminder || detailVisible || ['restart-required', 'unknown', 'restore-failed'].includes(data.operation?.status)) return null;
        return h('aside', { className: 'drw-update-reminder', 'aria-label': '科研插件更新提醒' },
          h('strong', null, '科研工作台有新版本 ' + data.release.version),
          h('div', { className: 'drw-update-actions' }, h('button', { onClick: () => setOpen(!open), 'aria-expanded': open }, open ? '收起' : '查看更新'), h('button', { disabled: busy, onClick: () => updateRequest({ action: 'later', revision: data.revision }) }, '明天再提醒')),
          open && h(ResearchUpdates));
      }

      function ArtifactPage(props) {
        const kind = props.panel.kind;
        const [items, setItems] = React.useState([]);
        const [templates, setTemplates] = React.useState([]);
        const [template, setTemplate] = React.useState('');
        const [newTitle, setNewTitle] = React.useState('');
        const [selectedId, setSelectedId] = React.useState(null);
        const [current, setCurrent] = React.useState(null);
        const [draft, setDraft] = React.useState(null);
        const [activeId, setActiveId] = React.useState(null);
        const [busy, setBusy] = React.useState(false);
        const [loading, setLoading] = React.useState(true);
        const [notice, setNotice] = React.useState('');
        const [error, setError] = React.useState('');
        const [saving, setSaving] = React.useState(false);
        const draftRef = React.useRef(null);
        const savedRef = React.useRef('');
        const versionRef = React.useRef(0);
        const busySaveRef = React.useRef(false);
        const saveTimer = React.useRef(null);
        const selectedRef = React.useRef(null);
        const mountedRef = React.useRef(true);
        draftRef.current = draft;
        selectedRef.current = selectedId;
        useUpdateGuard('artifact-' + kind, (!!draft && JSON.stringify(draft) !== savedRef.current) || !!newTitle.trim(), busy || saving);
        React.useEffect(() => {
          mountedRef.current = true;
          let live = true;
          Promise.all([artifactRequest(`/templates`), artifactRequest(`/${kind}`)]).then(([t, p]) => {
            if (!live) return;
            const rows = t.templates?.[kind] || [];
            setTemplates(rows);
            setTemplate(rows[0]?.id || '');
            setItems(p.items || []);
            setLoading(false);
          }).catch(e => { if (live) { setError(e.message); setLoading(false); } });
          return () => {
            live = false;
            if (saveTimer.current) clearTimeout(saveTimer.current);
            // Leaving via the DSH global navigation also attempts to flush the
            // latest local editor state. The host's revision check remains authoritative.
            if (selectedRef.current && draftRef.current &&
                JSON.stringify(draftRef.current) !== savedRef.current && !busySaveRef.current) {
              void artifactRequest(artifactUrl(kind, selectedRef.current), {
                method: 'PUT', body: sendBody({ doc: draftRef.current, expectedRevision: versionRef.current }),
              }).catch(error => console.warn('[research-workbench] leave-save failed', error));
            }
            mountedRef.current = false;
          };
        }, [kind]);
        const refreshItems = React.useCallback(async () => {
          const res = await artifactRequest(`/${kind}`);
          if (mountedRef.current) setItems(res.items || []);
        }, [kind]);
        const flush = React.useCallback(async (override) => {
          const id = selectedRef.current;
          const pending = override || draftRef.current;
          if (!id || !pending || JSON.stringify(pending) === savedRef.current) return true;
          if (busySaveRef.current) { setError('正在保存，请等待当前操作完成'); return false; }
          busySaveRef.current = true; setSaving(true); setError('');
          const snapshot = JSON.stringify(pending), expectedRevision=versionRef.current;
          let succeeded = false;
          try {
            const res = await artifactRequest(artifactUrl(kind,id), {
              method:'PUT',body:sendBody({doc:pending,expectedRevision}),
            });
            if (id !== selectedRef.current) return true;
            versionRef.current = res.item.revision;
            savedRef.current = snapshot;
            succeeded = true;
            if (mountedRef.current) { setCurrent(res.item); setNotice('已保存 · ' + new Date().toLocaleTimeString()); }
            await refreshItems();
            return true;
          } catch(e) { if (mountedRef.current) setError(e.code === 'REVISION_CONFLICT' ? '检测到其他窗口已修改此文件，请复制未保存内容并重新加载。' : e.message); return false; }
          finally {
            busySaveRef.current = false; if (mountedRef.current) setSaving(false);
            if (succeeded && id === selectedRef.current && JSON.stringify(draftRef.current) !== savedRef.current && mountedRef.current && !saveTimer.current) {
              saveTimer.current = setTimeout(() => { saveTimer.current = null; void flush(); }, 1400);
            }
          }
        }, [kind, refreshItems]);
        React.useEffect(() => {
          if (!selectedId || !draft || JSON.stringify(draft) === savedRef.current || busySaveRef.current) return;
          if (saveTimer.current) clearTimeout(saveTimer.current);
          saveTimer.current = setTimeout(() => { saveTimer.current = null; void flush(); }, 1000);
          return () => { if (saveTimer.current) {clearTimeout(saveTimer.current);saveTimer.current=null;} };
        }, [draft,selectedId,flush]);
        const loadOne = React.useCallback(async (id, skipFlush=false) => {
          if (!skipFlush && selectedRef.current && selectedRef.current!==id) {
            if (saveTimer.current) {clearTimeout(saveTimer.current);saveTimer.current=null;}
            if (busySaveRef.current) {setError('当前文档仍在保存，请稍后再切换');return;}
            const ok = await flush(); if (!ok) return;
          }
          setError('');setNotice('');setBusy(true);
          try {
            const {item}=await artifactRequest(artifactUrl(kind,id));
            const initial=JSON.stringify(item.doc);
            versionRef.current=item.revision;
            savedRef.current=initial;
            selectedRef.current=id;
            setSelectedId(id);setCurrent(item);setDraft(item.doc);
            setActiveId((item.doc.slides||item.doc.sections)[0]?.id||null);
          }catch(e){setError(e.message)}finally{setBusy(false)}
        },[kind,flush]);
        const create = async () => {
          if (!newTitle.trim()||!template||busy)return;
          if(selectedRef.current && !await flush())return;
          setBusy(true);setError('');
          try{
            const {item}=await artifactRequest(`/${kind}`,{method:'POST',body:sendBody({title:newTitle.trim(),templateId:template})});
            setNewTitle('');await refreshItems();await loadOne(item.id,true);
          }catch(e){setError(e.message)}finally{setBusy(false)}
        };
        const importFile = async (file) => {
          if (!file || busy) return;
          const office= /\.(docx|pptx)$/i.test(file.name);
          const correctOffice= kind==='slides' ? /\.pptx$/i.test(file.name) : /\.docx$/i.test(file.name);
          if ((office && (!correctOffice || file.size>12*1024*1024)) ||
              (!office && (!/\.(md|txt)$/i.test(file.name) || file.size>300000))) {
            setError(kind==='slides'?'支持 PPTX (最大12 MiB) 或 MD/TXT (最大300 KB)':'支持 DOCX (最大12 MiB) 或 MD/TXT (最大300 KB)');return;
          }
          if (selectedRef.current && !await flush()) return;
          setBusy(true); setError('');
          try {
            const title = newTitle.trim() || file.name.replace(/\.(docx|pptx|md|txt)$/i, '');
            let item;
            if(office){
              const query=new URLSearchParams({title,templateId:template,filename:file.name});
              ({item}=await artifactRequest(`/${kind}/import-office?`+query.toString(),{
                method:'POST',body:await file.arrayBuffer(),headers:{'content-type':'application/octet-stream'},
              }));
            }else{
              ({item}=await artifactRequest(`/${kind}/import`,{
                method:'POST',body:sendBody({title,templateId:template,markdown:await file.text()}),
              }));
            }
            setNewTitle('');await refreshItems();await loadOne(item.id,true);
            if(item.sourceWarnings?.length)setNotice('Office 原文件已保留，可以下载原件；编辑超出原有结构时导出将简化排版。');
          } catch(e) { setError(e.message); }
          finally { setBusy(false); }
        };
        const change = fn => setDraft(d=>{if(!d)return d;return fn(d)});
        const nodes=draft?(draft.slides||draft.sections):[];
        const active=nodes.find(s=>s.id===activeId)||nodes[0];
        const editNode=(field,value)=>{
          change(d=>({...d,[kind==='slides'?'slides':'sections']:nodes.map(s=>s.id===active?.id?{...s,[field]:value}:s)}));
        };
        const addNode=()=>{
          const id=makeId(),node=kind==='slides'
            ? {id,title:`新幻灯片 ${nodes.length+1}`,body:'',layout:'bullets',footer:''}
            : {id,heading:`新章节 ${nodes.length+1}`,body:''};
          change(d=>({...d,[kind==='slides'?'slides':'sections']:[...nodes,node]}));setActiveId(id);
        };
        const reorderNode=(direction)=>{
          const n=nodes.findIndex(s=>s.id===active?.id), j=n+direction;
          if(n<0||j<0||j>=nodes.length)return;
          const moved=nodes.slice();[moved[n],moved[j]]=[moved[j],moved[n]];
          change(d=>({...d,[kind==='slides'?'slides':'sections']:moved}));
        };
        const removeNode=()=>{
          if(nodes.length<=1){setError(`至少保留一个${sectionLabel(kind)}`);return;}
          if(!window.confirm(`确定删除“${active?.title||active?.heading}”？`))return;
          const remain=nodes.filter(s=>s.id!==active?.id);
          change(d=>({...d,[kind==='slides'?'slides':'sections']:remain}));setActiveId(remain[0].id);
        };
        const archive = async () => {
          if(!current||busy)return;
          if(!window.confirm(`归档“${draft?.title}”？归档后不再显示在列表中，文件保留在本机归档目录。`))return;
          setBusy(true);try{
            await artifactRequest(artifactUrl(kind,current.id)+'/archive',{method:'POST',body:'{}'});
            savedRef.current='';selectedRef.current=null;setSelectedId(null);setCurrent(null);setDraft(null);
            setActiveId(null);await refreshItems();setNotice('已归档');
          }catch(e){setError(e.message)}finally{setBusy(false)}
        };
        const buildSlides=async()=>{
          if(!current||kind!=='proposal')return;
          if(!await flush())return;
          setBusy(true);
          try{
            const res=await artifactRequest(`/proposal/${encodeURIComponent(current.id)}/to-slides`,{method:'POST',body:'{}'});
            setNotice('已生成 PPT（' + (res.item?.doc?.slides?.length||0) + '页），点击左侧 PPT 工作台查看。');
            props.onOpenPanel('research-slides');
          }catch(e){setError(e.message)}finally{setBusy(false)}
        };
        React.useEffect(()=>{
          const onKey = e=>{
            if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){
              if(!selectedRef.current)return;
              e.preventDefault();if(saveTimer.current){clearTimeout(saveTimer.current);saveTimer.current=null;}void flush();
            }
          };window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);
        },[flush]);
        const updating=(field,value)=>change(d=>({...d,[field]:value}));
        const slideTheme=draft?.theme||'blue';
        return h('section',{className:'drw-artifact-workspace','aria-label':props.panel.title},
          h('aside',{className:'drw-artifact-library'},
            h('div',{className:'drw-artifact-library-header'},
              h('h2',null,props.panel.title),
              h('small',null,'本地保存 · 可编辑导出')
            ),
            h('div',{className:'drw-artifact-new'},
              h('select',{'aria-label':'选择模板',value:template,onChange:e=>setTemplate(e.target.value)},templates.map(t=>h('option',{key:t.id,value:t.id},t.label))),
              h('input',{'aria-label':'新建成果名称',placeholder:kind==='slides'?'演示文稿名称':kind==='proposal'?'项目书名称':'专利或软著材料名称',value:newTitle,onChange:e=>setNewTitle(e.target.value),onKeyDown:e=>e.key==='Enter'&&void create()}),
              h('button',{type:'button',className:'drw-artifact-primary',disabled:busy||!newTitle.trim()||!template,onClick:()=>void create()},'＋ 新建'+productLabels[kind]),
              h('label',{className:'drw-artifact-import'},kind==='slides'?'导入 PPTX / MD / TXT':'导入 Word DOCX / MD / TXT',h('input',{type:'file',accept:kind==='slides'?'.pptx,.md,.txt':'.docx,.md,.txt','aria-label':kind==='slides'?'导入 PowerPoint PPTX 或文本':'导入 Word DOCX 或文本',disabled:busy,onChange:e=>{const file=e.target.files?.[0];e.target.value='';if(file)void importFile(file);}}))
            ),
            h('div',{className:'drw-artifact-projects'},
              loading?h('p',{className:'drw-artifact-muted'},'正在加载…'):
                items.length===0?h('p',{className:'drw-artifact-muted'},'暂无项目。选择模板后创建一份成果。'):
                items.map(item=>h('button',{type:'button',className:'drw-artifact-item'+(selectedId===item.id?' active':''),key:item.id,onClick:()=>void loadOne(item.id)},
                  h('strong',null,item.title),h('small',null,`${item.subtype||productLabels[kind]} · ${item.count} ${kind==='slides'?'页':'节'}`)
                ))
            ),
            h('div',{className:'drw-artifact-library-footer'},h('button',{type:'button',onClick:()=>flush().then(ok=>{if(ok)props.onReturnChat();})},'← 返回聊天'))
          ),
          h('main',{className:'drw-artifact-main'},
            error?h('div',{role:'alert',className:'drw-paper-error'},error):null,
            !draft?h('div',{className:'drw-artifact-empty'},
              h('div',{className:'drw-artifact-empty-icon'},h(Icon,{name:props.panel.icon,size:38})),
              h('h2',null,kind==='proposal'?'新建一份结构完整的科研项目书':kind==='slides'?'制作可编辑、可导出的 PPTX':'准备专利技术交底书或软著材料'),
              h('p',null,kind==='proposal'?'可选通用申报、可行性报告、中试平台方案等模板，逐章节完善内容并导出 Word。':kind==='slides'?'选择模板后编辑每一页的标题和内容，调整顺序与版式，导出可编辑 PowerPoint。':'包含发明专利技术交底书和软件著作权申请材料模板，按章节填写并导出 Word。'),
              h('p',{className:'drw-artifact-muted'},'所有文件默认保存在本机 .dsh/research-workbench 目录。')
            ):
            h('div',{className:'drw-artifact-editor'},
              h('div',{className:'drw-artifact-topbar'},
                h('div',{className:'drw-artifact-title-group'},
                  h('input',{'aria-label':'文档标题',className:'drw-artifact-title',value:draft.title,onChange:e=>updating('title',e.target.value)}),
                  h('small',{className:'drw-artifact-muted'},saving?'保存中…':JSON.stringify(draft)===savedRef.current?'已保存':notice||'有未保存的更改')
                ),
                h('div',{className:'drw-artifact-actions'},
                  h('button',{type:'button',disabled:saving||busy,onClick:()=>void flush()},'保存'),
                  current.sourceFormat?h('a',{href:ARTIFACT_API+artifactUrl(kind,current.id)+'/source',download:true},'原件下载'):null,
                  h('a',{href:exportUrl(kind,current.id,'md'),download:true,onClick:e=>{if(JSON.stringify(draft)!==savedRef.current){e.preventDefault();void flush().then(ok=>{if(ok)window.location.assign(exportUrl(kind,current.id,'md'));});}}},'Markdown'),
                  h('a',{href:exportUrl(kind,current.id,kind==='slides'?'pptx':'docx'),download:true,className:'drw-artifact-primary',onClick:e=>{if(JSON.stringify(draft)!==savedRef.current){e.preventDefault();void flush().then(ok=>{if(ok)window.location.assign(exportUrl(kind,current.id,kind==='slides'?'pptx':'docx'));});}}},'导出 '+(kind==='slides'?'PPTX':'Word')),
                  kind==='proposal'?h('button',{type:'button',disabled:busy,onClick:()=>void buildSlides()},'转换成PPT'):null,
                  h('button',{type:'button',className:'drw-artifact-danger',disabled:busy,onClick:()=>void archive()},'归档')
                )
              ),
              current.sourceFormat?h('div',{className:'drw-office-import-note',role:'note'},
                '已导入 '+current.sourceFormat.toUpperCase()+' 原文件，可随时下载原件。',
                kind==='slides'?'可修改文本框文字；新增/删除页面、调整版式或复杂排版后，导出可能使用简化页面布局。':'可修改标题和段落文字；增加/删除章节或改变原有段落数量后，导出可能使用简化排版。',
                ' 修改后建议用 Word / PowerPoint 核对最终文件。'
              ):null,
              h('div',{className:'drw-artifact-meta'},
                h('label',null,'单位',h('input',{value:draft.organization||'',onChange:e=>updating('organization',e.target.value),placeholder:'申报单位 / 所属机构'})),
                h('label',null,'作者或负责人',h('input',{value:draft.author||'',onChange:e=>updating('author',e.target.value),placeholder:'可选'})),
                kind==='slides'?h('label',null,'演示主题',h('select',{value:slideTheme,onChange:e=>updating('theme',e.target.value)},
                  h('option',{value:'blue'},'经典蓝白'),h('option',{value:'ink'},'简约黑白'),h('option',{value:'dark'},'深蓝'))):null
              ),
              h('div',{className:'drw-artifact-body'},
                h('nav',{className:'drw-artifact-outline','aria-label':sectionLabel(kind)+'目录'},
                  h('div',{className:'drw-artifact-outline-head'},h('strong',null,sectionLabel(kind)+` (${nodes.length})`),h('button',{type:'button',onClick:addNode,title:'添加'},'＋')),
                  h('div',{className:'drw-artifact-outline-items'},nodes.map((s,i)=>h('button',{type:'button',key:s.id,onClick:()=>setActiveId(s.id),className:'drw-artifact-outline-item'+(active?.id===s.id?' active':''),title:s.title||s.heading},`${i+1}. ${s.title||s.heading}`)))
                ),
                h('div',{className:'drw-artifact-fields'},
                  h('div',{className:'drw-artifact-fields-header'},h('strong',null,kind==='slides'?'幻灯片内容':'章节内容'),
                    h('div',{className:'drw-artifact-small-actions'},
                      h('button',{type:'button',onClick:()=>reorderNode(-1),title:'上移'},'↑'),h('button',{type:'button',onClick:()=>reorderNode(1),title:'下移'},'↓'),h('button',{type:'button',onClick:removeNode,title:'删除'},'删除')
                    )),
                  active? h('div',{className:'drw-artifact-fields-content'},
                    h('label',null,kind==='slides'?'页面标题':'章节标题',h('input',{'aria-label':kind==='slides'?'页面标题':'章节标题',value:active.title||active.heading,onChange:e=>editNode(kind==='slides'?'title':'heading',e.target.value)})),
                    kind==='slides'?h('label',null,'版式',h('select',{value:active.layout,onChange:e=>editNode('layout',e.target.value)},
                      h('option',{value:'cover'},'封面'),h('option',{value:'bullets'},'标题 + 正文'),h('option',{value:'two-column'},'双栏（用 --- 分隔）'),h('option',{value:'closing'},'结束页'))):null,
                    h('label',{className:'drw-artifact-area-label'},kind==='slides'?'正文内容（换行分段）':'正文内容（换行分段；以 - 开头表示项目符号）',h('textarea',{
                      'aria-label':'正文',value:active.body,rows:kind==='slides'?12:22,spellCheck:false,onChange:e=>editNode('body',e.target.value),placeholder:'在这里填写经过核实的研究内容…'
                    })),
                    kind==='slides'?h('label',null,'底部文字',h('input',{value:active.footer||'',onChange:e=>editNode('footer',e.target.value),placeholder:'可选'})):null,
                    h('p',{className:'drw-artifact-muted'},kind==='slides'?'PPTX 中的文字框、标题和底色均可在 PowerPoint 中修改。':'此处为结构化正文编辑，导出 DOCX 后可在 Word 中继续精细排版。')
                  ):null
                ),
                kind==='slides'&&active?h('aside',{className:'drw-slide-preview-pane'},
                  h('strong',null,'页面预览（16:9）'),
                  h('div',{className:'drw-slide-preview', 'data-theme':slideTheme},
                    h('div',{className:'drw-slide-accent'}),
                    h('div',{className:'drw-slide-preview-inner','data-layout':active.layout},
                      h('h3',null,active.title||'标题'),
                      active.layout==='two-column'?h('div',{className:'drw-slide-preview-columns'},...(active.body||'').split('\n---\n').slice(0,2).map((v,i)=>h('p',{key:i},...textRows(v,15).map((line,j)=>h('span',{key:j},line))))):
                        h('div',{className:'drw-slide-preview-text'},...textRows(active.body,19).map((line,i)=>h('p',{key:i},line))),
                      h('small',null,active.footer||'')
                    )
                  ),
                  h('p',{className:'drw-artifact-muted'},'预览供快速检查布局，最终以导出后的 PPTX 为准。')
                ):null
              )
            )
          )
        );
      }

      // The paper editor is a first-class keyed main panel. It deliberately
      // communicates with the Host's loopback API instead of storing manuscripts
      // in browser localStorage (which would lose files on profile changes).
      const PAPER_API = '/research-workbench/api';
      const paperEndpoint = (id, suffix = '') => `/papers/${encodeURIComponent(id)}${suffix}`;
      async function paperRequest(endpoint, { raw, multipart, ...options } = {}) {
        const response = await fetch(PAPER_API + endpoint, {
          credentials: 'same-origin',
          ...options,
          headers: {
            ...(raw ? { 'content-type': 'application/octet-stream' } : options.body && !multipart ? { 'content-type': 'application/json' } : {}),
            ...options.headers,
          },
        });
        let data;
        try { data = await response.json(); }
        catch { throw new Error(`DSH 论文服务返回了非 JSON 响应（HTTP ${response.status}），请确认插件后台已启用并重启 DSH。`); }
        if (!response.ok || data?.ok !== true) {
          const error = new Error(data?.error || `请求失败（HTTP ${response.status}）`);
          error.code = data?.code || 'REQUEST_FAILED';
          error.log = data?.log || '';
          throw error;
        }
        return data;
      }

      function FileGlyph(props) {
        const file = props.file;
        const ext = file.slice(file.lastIndexOf('.') + 1).toUpperCase();
        return h('span', { className: 'drw-file-ext', 'aria-hidden': 'true' }, ext.slice(0, 3));
      }

      function PaperAssistant({ project, paperRuntime, runtime, conversationKey, SessionProvider, renderSlot }) {
        const [assistant, setAssistant] = React.useState(null);
        const [session, setSession] = React.useState(null);
        const [sources] = React.useState(() => fileClient.createMaterialSources('reference'));
        const [selection, setSelection] = React.useState([]);
        const [busy, setBusy] = React.useState(false);
        const [error, setError] = React.useState('');
        const [attempt, setAttempt] = React.useState(0);
        const [notice, setNotice] = React.useState('');
        const active = React.useRef(true);
        const inFlight = React.useRef(false);
        const upload = React.useRef(null);
        const endpoint = paperEndpoint(project.id, '/assistant');
        useUpdateGuard('paper-assistant-' + project.id, selection.length > 0, busy);
        React.useEffect(() => {
          active.current = true;
          const controller = new AbortController();
          let held;
          setError('');
          const reading = paperRequest(endpoint);
          void reading.then(data => {
            if (!controller.signal.aborted) setAssistant(current =>
              !current || current.revision <= data.assistant.revision ? data.assistant : current);
          }).catch(() => { /* The session connection reports a service error when both requests fail. */ });
          void paperRuntime.ensureSession(project.id, reading).then(async item => {
            if (controller.signal.aborted) return;
            setAssistant(current => !current || current.revision <= item.revision ? item : current);
            const reference = await runtime.retain(item, controller.signal);
            if (controller.signal.aborted) { reference.release(); return; }
            held = reference;
            setSession(reference);
          }).catch(failure => { if (!controller.signal.aborted) setError(failure.message); });
          return () => { controller.abort(); upload.current?.abort(); held?.release(); active.current = false; };
        }, [project.id, attempt]);
        async function updateReferences(remove) {
          if (!assistant || inFlight.current || (!remove && !selection.length)) return;
          inFlight.current = true;
          const operation = new AbortController();
          upload.current = operation;
          setBusy(true); setError(''); setNotice('');
          const headers = { 'x-research-workbench-paper': '1' };
          try {
            let data;
            if (remove) {
              data = await paperRequest(endpoint + '/references/remove', {
                method: 'POST', headers, signal: operation.signal, body: JSON.stringify({ revision: assistant.revision, referenceId: remove }),
              });
            } else {
              const form = new FormData();
              form.set('revision', String(assistant.revision));
              await fileClient.appendMaterialReferences(form, selection, operation.signal);
              if (!active.current) return;
              data = await paperRequest(endpoint + '/references', { method: 'POST', headers, signal: operation.signal, body: form, multipart: true });
            }
            if (!active.current) return;
            setAssistant(data.assistant);
            if (!remove) setSelection([]);
            setNotice(remove ? '已从论文会话移除参考资料' : '参考资料已加入论文会话');
          } catch (failure) {
            if (active.current) setError(failure.message);
            if (failure.code === 'CONFLICT') {
              try {
                const current = await paperRequest(endpoint);
                if (active.current) setAssistant(current.assistant);
              } catch { /* The original failure remains visible. */ }
            }
          } finally {
            inFlight.current = false;
            upload.current = null;
            if (active.current) setBusy(false);
          }
        }
        return h('div', { className: 'drw-paper-assistant' },
          h('section', { className: 'drw-paper-assistant-materials', 'aria-label': '论文写作参考资料' },
            assistant && h(fileClient.MaterialPicker, {
              id: 'paper-materials-' + project.id, label: '添加参考资料', sources, selected: selection,
              onChange: setSelection, disabled: busy || assistant.references.length >= 10, multiple: true, max: 10 - assistant.references.length,
            }),
            selection.length > 0 && h('button', { type: 'button', className: 'drw-paper-primary', disabled: busy,
              onClick: () => void updateReferences() }, busy ? '正在加入…' : '加入论文会话'),
            assistant?.references.length > 0 && h('ul', { className: 'drw-paper-assistant-references' },
              assistant.references.map(item => {
                const location = fileClient.materialSourceLocation(item), link = fileClient.teamGitMaterialLink(item);
                const representation = { fulltext:'全文 PDF', metadata:'题录', notes:'笔记', text:'正文', original:'原文件' }[item.representation] ||
                  (item.availability === 'metadata' ? '题录' : item.availability === 'text' ? '正文' : '原文件');
                return h('li', { key: item.id },
                  h('div', null, h('strong', null, item.label || item.name), h('small', { className:'drw-file-reference-source' }, representation,
                    location ? ' · ' : null, link ? h('a', { href:link, target:'_blank', rel:'noopener noreferrer' }, location) : location)),
                  h('button', { type: 'button', disabled: busy, 'aria-label': '移除 ' + (item.label || item.name),
                    onClick: () => void updateReferences(item.id) }, '移除')
                );
              })
            ),
            error && h('p', { role: 'alert' }, error, !session && h('button', { type: 'button', onClick: () => setAttempt(value => value + 1) }, '重试连接')),
            notice && h('p', { role: 'status' }, notice)
          ),
          session && SessionProvider ? h('div', { className: 'drw-paper-assistant-chat', inert: busy || undefined, 'aria-busy': busy || undefined },
            h(SessionProvider, { session }, renderSlot(conversationKey, {}))
          ) : !error && h('p', { role: 'status', className: 'drw-paper-assistant-wait' }, '正在连接论文写作会话…')
        );
      }

      function PaperPage(props) {
        const [projects, setProjects] = React.useState([]);
        const [selected, setSelected] = React.useState(null);
        const [files, setFiles] = React.useState([]);
        const [activeFile, setActiveFile] = React.useState('main.tex');
        const [editor, setEditor] = React.useState('');
        const [saved, setSaved] = React.useState('');
        const [sha, setSha] = React.useState(null);
        const [newTitle, setNewTitle] = React.useState('');
        const [newFile, setNewFile] = React.useState('');
        const [addingFile, setAddingFile] = React.useState(false);
        const [notice, setNotice] = React.useState('');
        const [error, setError] = React.useState('');
        const [compileLog, setCompileLog] = React.useState('');
        const [showLog, setShowLog] = React.useState(false);
        const [hasPdf, setHasPdf] = React.useState(false);
        const [pdfRevision, setPdfRevision] = React.useState(0);
        const [engine, setEngine] = React.useState(null);
        const [loading, setLoading] = React.useState(true);
        const [busy, setBusy] = React.useState(false);
        const [compiling, setCompiling] = React.useState(false);
        const [compileJob, setCompileJob] = React.useState(null);
        const [compileHistory, setCompileHistory] = React.useState([]);
        const [historyId, setHistoryId] = React.useState('');
        const [compileClock, setCompileClock] = React.useState(Date.now());
        const [showAssistant, setShowAssistant] = React.useState(false);
        const [assistantRefresh, setAssistantRefresh] = React.useState(0);
        const compileRef = React.useRef(null);
        const historyEpoch = React.useRef(0);
        const historySelection = React.useRef('');
        const state = React.useRef({});
        const savePending = React.useRef(null);
        const mounted = React.useRef(true);
        const selectionEpoch = React.useRef(0);
        const uploadRef = React.useRef(null);
        const handoffRequest = React.useRef(null);
        const pendingHandoff = props.handoff?.pending;
        state.current = { selected, files, activeFile, editor, saved, sha };
        useUpdateGuard('papers', editor !== saved || !!newTitle.trim() || !!newFile.trim(), busy || compiling);

        function applyCompile(id, record, pdfAvailable) {
          if (!mounted.current || state.current.selected?.id !== id) return;
          const previous = compileRef.current;
          if (previous && record && (previous.startedAt > record.startedAt || (previous.id === record.id && previous.status !== 'running' && record.status === 'running'))) return;
          compileRef.current = record;
          setCompileJob(record);
          setCompiling(record?.status === 'running');
          if (!historySelection.current) setCompileLog(record?.log || '');
          if (typeof pdfAvailable === 'boolean') setHasPdf(pdfAvailable);
          if (record?.status === 'succeeded' && (previous?.id !== record.id || previous?.status !== record.status)) {
            setPdfRevision(Date.now());
          }
          if (record && record.status !== 'running' && (previous?.id !== record.id || previous?.status === 'running')) {
            void refreshCompileHistory(id).catch(e => { if (mounted.current && state.current.selected?.id === id) setError('无法读取编译历史：' + e.message); });
          }
        }
        async function refreshCompileHistory(id) {
          const result = await paperRequest(paperEndpoint(id, '/compiles'));
          if (mounted.current && state.current.selected?.id === id) setCompileHistory(result.history);
        }
        async function selectCompileHistory(runId) {
          setHistoryId(runId);
          historySelection.current = runId;
          const epoch = ++historyEpoch.current;
          if (!runId) {
            setCompileLog(compileRef.current?.log || '');
            return;
          }
          const id = state.current.selected?.id;
          try {
            const result = await paperRequest(paperEndpoint(id, '/compiles/' + encodeURIComponent(runId)));
            if (mounted.current && state.current.selected?.id === id && historyEpoch.current === epoch) setCompileLog(result.compile.log || '暂无编译输出');
          } catch (e) { if (mounted.current && state.current.selected?.id === id) setError(e.message); }
        }

        async function refreshList() {
          const result = await paperRequest('/papers');
          if (mounted.current) setProjects(result.projects);
          return result.projects;
        }
        async function refreshFiles(id) {
          const result = await paperRequest(paperEndpoint(id));
          if (mounted.current && state.current.selected?.id === id) {
            setFiles(result.files);
            setHasPdf(result.hasPdf);
            setSelected(result.project);
          }
          return result;
        }
        async function saveCurrent() {
          const current = state.current;
          if (!current.selected || !current.activeFile || current.editor === current.saved) return true;
          if (savePending.current) {
            try { await savePending.current; } catch { return false; }
            if (state.current.editor === state.current.saved) return true;
            return saveCurrent();
          }
          if (current.sha === undefined) return false;
          const id = current.selected.id, name = current.activeFile;
          const source = current.editor, expectedSha = current.sha;
          setNotice('正在保存…');
          const pending = paperRequest(paperEndpoint(id, '/file?path=' + encodeURIComponent(name)), {
            method: 'PUT', body: JSON.stringify({ content: source, expectedSha }),
          }).then(result => {
            if (mounted.current && state.current.selected?.id === id && state.current.activeFile === name) {
              state.current.sha = result.sha;
              state.current.saved = source;
              setSha(result.sha);
              setSaved(source);
              setNotice('已保存到本机');
              setError('');
            }
            return result;
          }).catch(e => {
            if (mounted.current) {
              setError(e.code === 'VERSION_CONFLICT' ? '文件在其他位置被修改。请复制当前编辑内容后重新打开，不会覆盖磁盘上的新版本。' : e.message);
              setNotice('保存失败');
            }
            throw e;
          }).finally(() => { if (savePending.current === pending) savePending.current = null; });
          savePending.current = pending;
          try { await pending; return true; } catch { return false; }
        }
        React.useEffect(() => {
          const ref = props.saveBeforeLeaving;
          if (!ref) return;
          ref.current = saveCurrent;
          return () => { ref.current = null; };
        }, [props.saveBeforeLeaving]);
        React.useEffect(() => () => handoffRequest.current?.abort(), []);
        async function cancelHandoff() {
          if (!pendingHandoff) return;
          try { await props.handoff.clear(pendingHandoff.id); }
          catch (failure) { if (mounted.current) setError(failure.message); }
        }
        async function openWithHandoff(id) {
          if (!pendingHandoff) return openProject(id);
          if (handoffRequest.current) return;
          const operation = new AbortController(), { signal } = operation;
          handoffRequest.current = operation;
          setBusy(true); setError('');
          const route = paperEndpoint(id, '/assistant'), form = new FormData();
          try {
            const [before, saved] = await Promise.all([
              paperRequest(route, { signal }),
              saveCurrent(),
              fileClient.appendMaterialReferences(form, fileClient.createHandoffMaterials(pendingHandoff), signal),
            ]);
            if (!saved || signal.aborted) return;
            form.set('revision', String(before.assistant.revision));
            await paperRequest(route + '/references', {
              method:'POST', headers:{ 'x-research-workbench-paper':'1' }, signal, body:form, multipart:true,
            });
            if (signal.aborted) return;
            await cancelHandoff();
            await openProject(id);
            if (!signal.aborted) { setAssistantRefresh(value => value + 1); setShowAssistant(true); }
          } catch (failure) {
            if (!signal.aborted) setError(failure.message);
          } finally {
            handoffRequest.current = null;
            if (!signal.aborted) setBusy(false);
          }
        }
        async function readIntoEditor(id, name, epoch) {
          const item = await paperRequest(paperEndpoint(id, '/file?path=' + encodeURIComponent(name)));
          if (!mounted.current || selectionEpoch.current !== epoch) return;
          state.current.activeFile = item.path;
          state.current.editor = item.content;
          state.current.saved = item.content;
          state.current.sha = item.sha;
          setActiveFile(item.path);
          setEditor(item.content);
          setSaved(item.content);
          setSha(item.sha);
          setNotice('已从本机打开');
        }
        async function openProject(id, preferredFile = 'main.tex') {
          if (!(await saveCurrent())) return;
          const epoch = ++selectionEpoch.current;
          setBusy(true); setError('');
          try {
            const data = await paperRequest(paperEndpoint(id));
            if (!mounted.current || epoch !== selectionEpoch.current) return;
            setSelected(data.project);
            state.current.selected = data.project;
            setFiles(data.files);
            setHasPdf(data.hasPdf);
            setPdfRevision(Date.now());
            ++historyEpoch.current;
            historySelection.current = '';
            setHistoryId('');
            setCompileHistory([]);
            compileRef.current = null;
            applyCompile(id, data.compile, data.hasPdf);
            try { window.sessionStorage?.setItem('dsh-rwb-selected-paper', id); } catch { /* optional UI preference */ }
            void refreshCompileHistory(id).catch(e => { if (mounted.current && state.current.selected?.id === id) setError(e.message); });
            const target = data.files.find(file => file.path === preferredFile && file.editable)
              ?? data.files.find(file => file.editable);
            if (target) await readIntoEditor(id, target.path, epoch);
            else { setActiveFile(''); setEditor(''); setSaved(''); setSha(null); }
          } catch (e) { if (mounted.current) setError(e.message); }
          finally { if (mounted.current && epoch === selectionEpoch.current) setBusy(false); }
        }
        async function openFile(name) {
          if (!selected || name === activeFile) return;
          if (!(await saveCurrent())) return;
          const epoch = ++selectionEpoch.current;
          setError('');
          try { await readIntoEditor(selected.id, name, epoch); }
          catch (e) { if (mounted.current) setError(e.message); }
        }
        async function reloadSource() {
          const current = state.current;
          if (!current.selected || !current.activeFile || savePending.current) return;
          if (current.editor !== current.saved && !window.confirm('重新读取会丢弃未保存的改动，继续？')) return;
          const epoch = ++selectionEpoch.current;
          setBusy(true); setError('');
          try {
            const { files } = await paperRequest(paperEndpoint(current.selected.id));
            if (!mounted.current || selectionEpoch.current !== epoch) return;
            setFiles(files);
            await readIntoEditor(current.selected.id, current.activeFile, epoch);
          } catch (cause) { if (mounted.current) setError(cause.message); }
          finally { if (mounted.current && selectionEpoch.current === epoch) setBusy(false); }
        }
        React.useEffect(() => {
          mounted.current = true;
          void (async () => {
            try {
              const [list, health] = await Promise.all([refreshList(), paperRequest('/health')]);
              if (!mounted.current) return;
              setEngine(health.tectonic);
              let preferred;
              try { preferred = window.sessionStorage?.getItem('dsh-rwb-selected-paper'); } catch { /* optional UI preference */ }
              if (list.length > 0) await openProject(list.find(item => item.id === preferred)?.id || list[0].id);
            } catch (e) { if (mounted.current) setError(e.message); }
            finally { if (mounted.current) setLoading(false); }
          })();
          return () => {
            if (state.current.editor !== state.current.saved) void saveCurrent();
            mounted.current = false; ++selectionEpoch.current;
          };
        }, []);
        React.useEffect(() => {
          const id = selected?.id;
          if (!id) return;
          let stopped = false;
          let timer;
          async function poll() {
            try {
              const result = await paperRequest(paperEndpoint(id, '/compile'));
              if (!stopped) {
                applyCompile(id, result.compile, result.hasPdf);
                setError(current => current.startsWith('无法读取编译状态：') ? '' : current);
              }
            } catch (e) {
              if (!stopped && mounted.current && state.current.selected?.id === id) setError('无法读取编译状态：' + e.message + '。恢复连接后会继续查询。');
            } finally {
              if (!stopped) timer = window.setTimeout(poll, compileRef.current?.status === 'running' ? 1000 : 3000);
            }
          }
          void poll();
          return () => { stopped = true; window.clearTimeout(timer); };
        }, [selected?.id]);
        React.useEffect(() => {
          if (!compiling) return;
          setCompileClock(Date.now());
          const timer = window.setInterval(() => setCompileClock(Date.now()), 1000);
          return () => window.clearInterval(timer);
        }, [compiling]);
        React.useEffect(() => {
          if (!selected || !activeFile || editor === saved || busy || compiling) return;
          const timer = window.setTimeout(() => { void saveCurrent(); }, 1300);
          return () => window.clearTimeout(timer);
        }, [selected?.id, activeFile, editor, saved, busy, compiling]);
        React.useEffect(() => {
          const onKey = event => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
              event.preventDefault(); event.stopPropagation();
              void saveCurrent();
            }
          };
          const beforeUnload = event => {
            if (state.current.editor !== state.current.saved) { event.preventDefault(); event.returnValue = ''; }
          };
          window.addEventListener('keydown', onKey, true);
          window.addEventListener('beforeunload', beforeUnload);
          return () => { window.removeEventListener('keydown', onKey, true); window.removeEventListener('beforeunload', beforeUnload); };
        }, []);

        async function createProject(event) {
          event?.preventDefault?.();
          if (!newTitle.trim()) return;
          if (!(await saveCurrent())) return;
          setBusy(true); setError('');
          try {
            const created = await paperRequest('/papers', { method: 'POST', body: JSON.stringify({ title: newTitle }) });
            setNewTitle('');
            await refreshList();
            await openProject(created.project.id);
          } catch (e) { setError(e.message); }
          finally { if (mounted.current) setBusy(false); }
        }
        async function createFile(event) {
          event?.preventDefault?.();
          const id = selected?.id, name = newFile.trim();
          if (!id || !name || !(await saveCurrent())) return;
          setBusy(true); setError('');
          try {
            const content = name.endsWith('.bib') ? '% Bibliography\n' : '';
            await paperRequest(paperEndpoint(id, '/file?path=' + encodeURIComponent(name)), { method:'PUT', body:JSON.stringify({ content, expectedSha: null }) });
            setNewFile(''); setAddingFile(false);
            await refreshFiles(id);
            await openFile(name);
          } catch (e) { setError(e.message); }
          finally { if (mounted.current) setBusy(false); }
        }
        async function uploadFiles(event) {
          const chosen = Array.from(event.target.files ?? []);
          event.target.value = '';
          if (!chosen.length || !selected || !(await saveCurrent())) return;
          setBusy(true); setError('');
          try {
            for (const file of chosen) {
              if (file.size > 20 * 1024 * 1024) throw new Error('导入文件不能超过 20 MiB');
              await paperRequest(paperEndpoint(selected.id, '/upload?path=' + encodeURIComponent(file.name)), {
                method:'POST', raw:true, body: await file.arrayBuffer(),
              });
            }
            await refreshFiles(selected.id);
            setNotice(`已导入 ${chosen.length} 个文件`);
          } catch (e) { setError(e.message); }
          finally { if (mounted.current) setBusy(false); }
        }
        async function renameCurrent() {
          if (!selected) return;
          const name = window.prompt('修改论文项目名称', selected.title);
          if (name === null || !name.trim()) return;
          if (!(await saveCurrent())) return;
          try {
            const result = await paperRequest(paperEndpoint(selected.id), { method:'PATCH', body:JSON.stringify({title:name}) });
            setSelected(result.project);
            await refreshList();
          } catch(e) { setError(e.message); }
        }
        async function archiveCurrent() {
          if (!selected || !window.confirm(`将「${selected.title}」归档？文件不会被删除，但会从当前论文列表隐藏。`)) return;
          if (!(await saveCurrent())) return;
          setBusy(true);
          try {
            await paperRequest(paperEndpoint(selected.id,'/archive'), {method:'POST',body:'{}'});
            setSelected(null); setFiles([]); setActiveFile(''); setEditor(''); setSaved('');
            state.current = { selected: null, activeFile:'', editor:'', saved:'', sha:null };
            const remaining = await refreshList();
            if (remaining.length > 0) await openProject(remaining[0].id);
            setNotice('项目已归档，源文件仍保存在本机');
          } catch(e) { setError(e.message); }
          finally { if (mounted.current) setBusy(false); }
        }
        async function compileCurrent() {
          const id = selected?.id;
          if (!id || !(await saveCurrent())) return;
          setCompiling(true); setError(''); setShowLog(true);
          setHistoryId(''); ++historyEpoch.current; historySelection.current = '';
          try {
            const result = await paperRequest(paperEndpoint(id, '/compile'), { method:'POST', body:'{}' });
            if (mounted.current && state.current.selected?.id === id) {
              applyCompile(id, result.compile);
            }
          } catch(e) {
            if (mounted.current && state.current.selected?.id === id) {
              setError(e.message);
              const current = await paperRequest(paperEndpoint(id, '/compile')).catch(() => null);
              if (current) applyCompile(id, current.compile, current.hasPdf);
              else setCompiling(false);
            }
          }
        }
        async function stopCompile() {
          const id = selected?.id;
          if (!id) return;
          try {
            const result = await paperRequest(paperEndpoint(id, '/compile/cancel'), { method:'POST', body:'{}' });
            applyCompile(id, result.compile);
          } catch (e) { if (mounted.current && state.current.selected?.id === id) setError(e.message); }
        }
        const dirty = editor !== saved;
        const elapsed = compileJob ? Math.max(0, Math.floor(((compileJob.finishedAt ? Date.parse(compileJob.finishedAt) : compileClock) - Date.parse(compileJob.startedAt)) / 1000)) : 0;
        const compileLabel = compileJob ? ({ running: '后台编译中', succeeded: '编译成功', failed: '编译失败', cancelled: '编译已停止', interrupted: '上次编译已中断' }[compileJob.status] || compileJob.status) : '尚未编译';
        const pdfUrl = selected ? PAPER_API + paperEndpoint(selected.id,'/pdf?rev='+pdfRevision) : '';
        return h('section', { className:'drw-paper', 'aria-label':'论文写作', 'data-research-panel':'research-papers' },
          h('header', { className:'drw-paper-header' },
            h('div', { className:'drw-paper-title' },
              h('h1',null,'论文'),
              props.navigation
            ),
            h('div',{className:'drw-paper-actions'},
              h('button',{type:'button',className:'drw-paper-button',onClick:async()=>{if(await saveCurrent())props.onReturnChat();}},'返回聊天')
            )
          ),
          error && h('div',{className:'drw-paper-error',role:'alert'},error),
          pendingHandoff && h(fileClient.HandoffNotice, { pending:pendingHandoff, busy, onCancel:() => void cancelHandoff() },
            h('p', null, '从左侧打开一个已有论文项目，将所选资料加入该项目。')),
          h('div',{className:'drw-paper-workspace'},
            h('aside',{className:'drw-paper-library'},
              h('div',{className:'drw-paper-group-title'},'论文项目',h('span',null,projects.length)),
              h('form',{onSubmit:createProject,className:'drw-paper-create'},
                h('input',{type:'text','aria-label':'新论文项目名称',placeholder:'输入论文标题',value:newTitle,maxLength:120,onChange:e=>setNewTitle(e.target.value),disabled:busy||!!pendingHandoff}),
                h('button',{type:'submit',disabled:busy||!!pendingHandoff||!newTitle.trim()},'新建论文')
              ),
              h('div',{className:'drw-paper-project-list'},
                projects.map(p => h('button',{key:p.id,type:'button',className:'drw-paper-project'+(selected?.id===p.id?' is-active':''),onClick:()=>void openWithHandoff(p.id),disabled:busy},
                  h('strong',null,p.title),h('small',null,new Date(p.updatedAt).toLocaleDateString())
                ))
              ),
              selected && h('div',{className:'drw-paper-files'},
                h('div',{className:'drw-paper-group-title'},'文件',h('span',null,files.length)),
                h('div',{className:'drw-paper-file-actions'},
                  h('button',{type:'button',onClick:()=>setAddingFile(v=>!v),disabled:busy,title:'创建 tex、bib 等文件'},'＋ 新文件'),
                  h('button',{type:'button',onClick:()=>uploadRef.current?.click(),disabled:busy,title:'导入 tex、bib、sty、cls、图片和 PDF'},'导入'),
                  h('input',{type:'file',multiple:true,ref:uploadRef,hidden:true,onChange:uploadFiles,accept:'.tex,.bib,.cls,.sty,.txt,.png,.jpg,.jpeg,.pdf,.svg,.eps'})
                ),
                addingFile && h('form',{onSubmit:createFile,className:'drw-paper-create'},
                  h('input',{value:newFile,onChange:e=>setNewFile(e.target.value),placeholder:'例如 sections/method.tex','aria-label':'新文件路径'}),
                  h('button',{type:'submit',disabled:busy||!newFile.trim()},'创建')
                ),
                h('div',{className:'drw-paper-file-list'},files.map(file=>h('button',{
                  key:file.path,type:'button',disabled:!file.editable||busy,onClick:()=>void openFile(file.path),
                  className:'drw-paper-file'+(file.path===activeFile?' is-active':''),title:file.path,
                },h(FileGlyph,{file:file.path}),h('span',null,file.path))))
              ),
              selected && h('div',{className:'drw-paper-project-actions'},
                h('button',{type:'button',onClick:renameCurrent,disabled:busy},'重命名'),
                h('button',{type:'button',onClick:archiveCurrent,disabled:busy},'归档')
              )
            ),
            h('div',{className:'drw-paper-main'},
              !selected ? h('div',{className:'drw-paper-empty'},
                h('h2',null,loading?'正在加载本地论文项目…':projects.length?'选择论文项目':'暂无论文项目'),
                !loading && h('p',null,projects.length?'从左侧打开已有论文，或新建论文。':'输入标题以新建论文。')
              ) : h('div',{className:'drw-paper-editor-layout'+(showLog?' has-compile-log':'')},
                h('div',{className:'drw-paper-source'},
                  h('div',{className:'drw-paper-toolbar'},
                    h('div',{className:'drw-paper-file-heading'},
                      h('strong',null,activeFile||'源文件'),
                      h('span',{className:dirty?'drw-paper-dirty':'drw-paper-muted'},dirty?'● 未保存':notice||'已保存')
                    ),
                    h('div',{className:'drw-paper-buttons'},
                      showAssistant && activeFile && h('button',{type:'button',className:'drw-paper-button',onClick:()=>void reloadSource(),disabled:busy},'重新读取'),
                      activeFile && h('a',{className:'drw-paper-button',href:PAPER_API+paperEndpoint(selected.id,'/download?path='+encodeURIComponent(activeFile)),download:true,title:'下载磁盘上已保存的文件版本'},'下载源码'),
                      h('button',{type:'button',className:'drw-paper-button',disabled:!dirty||busy,onClick:()=>void saveCurrent()},'保存'),
                      compiling && h('button',{type:'button',className:'drw-paper-button',onClick:stopCompile},'停止编译'),
                      h('button',{type:'button',className:'drw-paper-primary',disabled:compiling||busy,onClick:compileCurrent},compiling?'后台编译中…':'编译 PDF')
                    )
                  ),
                  compileJob && h('div',{className:'drw-paper-compile-status','data-status':compileJob.status,role:'status'},
                    h('strong',null,compileLabel),
                    h('span',null,compiling ? `已运行 ${elapsed} 秒 · 切换页面后继续，返回可恢复日志。首次编译可能需要联网下载宏包。` : `${new Date(compileJob.finishedAt || compileJob.startedAt).toLocaleString()} · ${elapsed} 秒`),
                    compileJob.error && h('span',null,compileJob.error)
                  ),
                  h('textarea',{className:'drw-paper-code',value:editor,spellCheck:false,'aria-label':'LaTeX 源码编辑器',
                    onChange:e=>{state.current.editor=e.target.value;setEditor(e.target.value);},
                    disabled:!activeFile||busy,placeholder:'打开或新建 tex 文件后开始编辑…'}),
                  h('div',{className:'drw-paper-bottom'},
                    h('span',null,engine?.available ? `Tectonic: ${engine.version||'已安装'}` : '未检测到 Tectonic（需要本机安装才能编译）'),
                    h('button',{type:'button',className:'drw-paper-link',onClick:()=>setShowLog(v=>!v)},showLog?'关闭日志':'查看编译日志')
                  ),
                  showLog && h('div',{className:'drw-paper-log-panel'},
                    h('label',{className:'drw-paper-history'},'编译记录',h('select',{'aria-label':'编译记录',value:historyId,onChange:e=>void selectCompileHistory(e.target.value)},
                      h('option',{value:''},'最近一次（编译时实时更新）'),
                      compileHistory.map(item=>h('option',{key:item.id,value:item.id},`${new Date(item.startedAt).toLocaleString()} · ${{succeeded:'成功',failed:'失败',cancelled:'已停止',interrupted:'已中断'}[item.status] || item.status}`))
                    )),
                    h('pre',{className:'drw-paper-log','aria-label':'编译日志'},compileLog||'暂无编译日志')
                  )
                ),
                h('div',{className:'drw-paper-preview'},
                  h('div',{className:'drw-paper-preview-header'},
                    h('strong',null,showAssistant?'论文写作':hasPdf?'PDF 预览（上次成功编译）':'PDF 预览'),
                    h('div',{className:'drw-paper-buttons'},
                      h('button',{type:'button',className:'drw-paper-button','aria-pressed':showAssistant,disabled:busy,
                        onClick:async()=>{if(showAssistant||await saveCurrent())setShowAssistant(value=>!value);}},showAssistant?'查看 PDF':'添加参考资料'),
                      !showAssistant&&hasPdf&&h('a',{href:pdfUrl,download:'main.pdf'},'下载 PDF'),
                      !showAssistant&&hasPdf&&h('a',{href:pdfUrl,target:'_blank',rel:'noopener noreferrer'},'新窗口打开')
                    )
                  ),
                  showAssistant ? h(PaperAssistant,{...props,key:selected.id + ':' + assistantRefresh,project:selected}) :
                    hasPdf ? h('iframe',{title:'论文 PDF 预览',src:pdfUrl,className:'drw-paper-pdf'})
                    : h('div',{className:'drw-paper-preview-empty'},
                        h(Icon,{name:'book',size:30}),
                        h('strong',null,compiling?'正在后台生成 PDF':compileJob?.error?'本次编译没有生成 PDF':'还没有编译结果'),
                        h('p',null,compiling?'可以切换页面，编译状态和日志会保留。':compileJob?.error?'请查看编译日志；修正问题后可重新编译。':'保存 LaTeX 源码后点击「编译 PDF」，成功后在此预览。'),
                        !engine?.available && h('a',{href:'https://github.com/tectonic-typesetting/tectonic/releases/tag/tectonic%400.17.0',target:'_blank',rel:'noopener noreferrer'},'获取 Tectonic 0.17.0')
                      )
                )
              )
            )
          )
        );
      }

      /** Native DSH panel for CCF submission deadlines. The source only has dates, not clock times. */
      function DeadlinePage(props) {
        const [payload,setPayload] = React.useState(null);
        const [loading,setLoading] = React.useState(true);
        const [error,setError] = React.useState('');
        const [level,setLevel] = React.useState('all');
        const [area,setArea] = React.useState('focus');
        const [windowDays,setWindowDays] = React.useState('90');
        const [query,setQuery] = React.useState('');
        const [onlyFav,setOnlyFav] = React.useState(false);
        const [favorites,setFavorites] = React.useState(() => {
          try { const x = JSON.parse(window.localStorage?.getItem('dsh-rwb-ccf-favorites') || '[]');
            return Array.isArray(x) ? x.filter(v=>typeof v==='string').slice(0,1000) : [];
          } catch { return []; }
        });
        async function load(force=false) {
          setLoading(true);setError('');
          try {
            const response=await fetch('/research-workbench/deadlines'+(force?'?refresh=1':''),{credentials:'same-origin'});
            const result=await response.json();
            if(!response.ok||!result.ok)throw Error(result.error||'无法获取会议数据');
            setPayload(result);
          } catch(e){ setError(e.message||String(e)); }
          finally{ setLoading(false); }
        }
        React.useEffect(()=>{let canceled=false;
          const request=fetch('/research-workbench/deadlines',{credentials:'same-origin'}).then(async res=>{
            const data=await res.json();if(!res.ok||!data.ok)throw Error(data.error||'获取失败');
            if(!canceled){setPayload(data);setError('');}
          }).catch(e=>{if(!canceled)setError(e.message||String(e));}).finally(()=>{if(!canceled)setLoading(false)});
          return ()=>{canceled=true;void request;};
        },[]);
        const current=new Date();
        const today=Date.UTC(current.getFullYear(),current.getMonth(),current.getDate());
        const distance=(date)=>{
          if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))return null;
          const [year,month,day]=date.split('-').map(Number);
          return Math.round((Date.UTC(year,month-1,day)-today)/86400000);
        };
        const focusRe=/\b(?:AI|NLP|CV|ML|VISION|SECURITY|MULTIMEDIA|COMPUTER\s*VISION)\b/i;
        const knownFocus=/^(AAAI|ACL|EMNLP|NAACL|ICLR|ICML|NEURIPS|NIPS|IJCAI|CVPR|ICCV|ECCV|ACM MM|CCS|NDSS|USENIX SECURITY|IEEE S&P|ICSE|ASE|ICPR|WACV)$/i;
        const all=payload?.conferences||[];
        const featured=all.filter(x=>{
          const fields=(x.areas||[]).join(' ');
          return focusRe.test(fields)||knownFocus.test(x.name);
        });
        const favoritesSet=new Set(favorites);
        const filtered=all.filter(x=>{
          const days=distance(x.deadline);
          if(level!=='all'&&x.rank!==level)return false;
          if(onlyFav&&!favoritesSet.has(x.name))return false;
          if(area==='focus'&&!featured.includes(x))return false;
          if(!['all','focus'].includes(area)&&!(x.areas||[]).some(v=>v.toLowerCase().includes(area)))return false;
          if(windowDays!=='any'&&(days===null||days<0||days>Number(windowDays)))return false;
          if(windowDays==='any' && days!==null && days<0 && !onlyFav)return false;
          const term=query.trim().toLowerCase();
          if(term && !(x.name+' '+x.title+' '+(x.areas||[]).join(' ')).toLowerCase().includes(term))return false;
          return true;
        }).sort((a,b)=>{
          const da=distance(a.deadline),db=distance(b.deadline);
          return (da===null?1e9:da)-(db===null?1e9:db)||a.name.localeCompare(b.name);
        });
        const toggleFavorite=(name)=>{
          const next=favoritesSet.has(name)?favorites.filter(x=>x!==name):[...favorites,name];
          setFavorites(next);
          try{window.localStorage?.setItem('dsh-rwb-ccf-favorites',JSON.stringify(next));}catch{/* private window */}
        };
        const labelDays=(days)=>days===null?'待公布':days===0?'今天截止':days>0?'还有 '+days+' 天':'已过期';
        const sourceTime=payload?.generatedAt ? new Date(payload.generatedAt) : null;
        const dataTime=sourceTime&&!Number.isNaN(sourceTime.getTime())?sourceTime.toLocaleString('zh-CN',{hour12:false}):'未知';
        return h('section',{className:'drw-ccf-page',role:'region','aria-label':'CCF 投稿截止日历'},
          h('header',{className:'drw-ccf-header'},
            h('div',null,h('h1',null,'论文'),props.navigation),
            h('div',{className:'drw-ccf-actions'},
              h('button',{type:'button',disabled:loading,onClick:()=>void load(true)},loading?'更新中…':'更新日期'),
              h('button',{type:'button',onClick:()=>props.onReturnChat()},'返回聊天'))
          ),
          h('div',{className:'drw-ccf-stats'},
            h('div',null,h('strong',null,all.length),h('span',null,'已收录 CCF 会议')),
            h('div',null,h('strong',null,all.filter(x=>{const n=distance(x.deadline);return n!==null&&n>=0&&n<=30}).length),h('span',null,'未来 30 天截稿')),
            h('div',null,h('strong',null,all.filter(x=>{const n=distance(x.deadline);return n!==null&&n>=0&&n<=90}).length),h('span',null,'未来 90 天截稿')),
            h('div',null,h('strong',null,favorites.length),h('span',null,'收藏的会议'))
          ),
          h('div',{className:'drw-ccf-filter'},
            h('label',null,'会议搜索',h('input',{type:'search',value:query,onChange:e=>setQuery(e.target.value),placeholder:'例如 CVPR / ICLR / ACL'})),
            h('label',null,'CCF 分级',h('select',{value:level,onChange:e=>setLevel(e.target.value)},
              h('option',{value:'all'},'全部级别'),h('option',{value:'A'},'CCF A'),h('option',{value:'B'},'CCF B'),h('option',{value:'C'},'CCF C'))),
            h('label',null,'研究方向',h('select',{value:area,onChange:e=>setArea(e.target.value)},
              h('option',{value:'focus'},'AI / 视觉 / NLP / 安全'),h('option',{value:'all'},'全部方向'),
              h('option',{value:'ai'},'人工智能'),h('option',{value:'nlp'},'自然语言处理'),
              h('option',{value:'cv'},'计算机视觉'),h('option',{value:'security'},'安全'),
              h('option',{value:'se'},'软件工程'),h('option',{value:'database'},'数据库'))),
            h('label',null,'截稿范围',h('select',{value:windowDays,onChange:e=>setWindowDays(e.target.value)},
              h('option',{value:'30'},'未来 30 天'),h('option',{value:'90'},'未来 90 天'),
              h('option',{value:'365'},'未来一年'),h('option',{value:'any'},'所有未来及待公布'))),
            h('label',{className:'drw-ccf-favorite-toggle'},h('input',{type:'checkbox',checked:onlyFav,onChange:e=>setOnlyFav(e.target.checked)}),'仅看收藏')
          ),
          h('div',{className:'drw-ccf-databar'},
            h('span',null,loading?'正在读取 CCF 会议…':`CCF 会议 · ${filtered.length} 条${sourceTime ? ' · 更新于 ' + dataTime : ''}`),
            h('a',{href:'https://ccfddl.com/',target:'_blank',rel:'noopener noreferrer'},'查看含时区的社区截稿目录')),
          payload?.stale?h('div',{className:'drw-ccf-warning',role:'status'},'当前使用离线缓存，在线更新未成功。请核对会议官网。'):null,
          error?h('div',{className:'drw-ccf-warning',role:'alert'},error):null,
          h('div',{className:'drw-ccf-list'},
            !loading&&!filtered.length?h('div',{className:'drw-ccf-empty'},
              all.length?'当前筛选没有匹配的未来截稿记录，可以扩大日期范围。':'暂时没有会议数据，请点击“更新日期”或检查网络。'):null,
            filtered.map(x=>{
              const days=distance(x.deadline),isFavorite=favoritesSet.has(x.name);
              return h('article',{className:'drw-ccf-row',key:x.name},
                h('button',{className:'drw-ccf-star'+(isFavorite?' active':''),type:'button',
                  'aria-label':(isFavorite?'取消收藏 ':'收藏 ')+x.name,'aria-pressed':isFavorite,onClick:()=>toggleFavorite(x.name)},isFavorite?'★':'☆'),
                h('div',{className:'drw-ccf-main'},
                  h('div',{className:'drw-ccf-name'},h('strong',null,x.name),h('span',{className:'drw-ccf-rank'},'CCF '+x.rank)),
                  h('p',null,x.title||'会议名称未提供'),
                  h('span',{className:'drw-ccf-subline'},x.location||'地点待公布')),
                h('div',{className:'drw-ccf-deadline'},
                  h('strong',null,x.deadline||'暂未公布'),
                  h('span',null,labelDays(days)),
                  h('small',null,'具体时间/时区请以官网为准')),
                h('div',{className:'drw-ccf-links'},
                  x.page?h('a',{href:x.page,target:'_blank',rel:'noopener noreferrer'},'会议详情'):h('span',null,'来源链接暂缺'))
              );
            })
          ),
          h('footer',{className:'drw-ccf-footnote'},
            '数据来源：Conference Partner。投稿前请核对会议官方 CFP。')
        );
      }

      const CSS = `
        .drw-paper-nav{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px;}
        .drw-paper-nav button{border:1px solid transparent;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary,#667085);font:inherit;min-height:33px;padding:5px 11px;cursor:pointer;}
        .drw-paper-nav button:hover{background:var(--dsw-alias-bg-layer-2,#f3f5f8);}
        .drw-paper-nav button[aria-current="page"]{background:var(--dsw-alias-bg-layer-2,#eef1f8);border-color:var(--dsw-alias-border-l3,#dce0e6);color:var(--dsw-alias-label-primary,#202733);font-weight:600;}
        .drw-paper-nav button:focus-visible{outline:2px solid #526de5;outline-offset:2px;}
        /* Artifact studios: native DSH layout, no extra overlay or navigation shell. */
        .drw-artifact-workspace{display:grid;grid-template-columns:256px minmax(0,1fr);width:100%;height:100%;min-height:0;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#161a22);font-size:13px;}
        .drw-artifact-workspace *{box-sizing:border-box;}
        .drw-artifact-library{display:flex;flex-direction:column;min-height:0;min-width:0;border-right:1px solid var(--dsw-alias-border-l3,#e1e5ea);background:var(--dsw-alias-bg-layer-1,#f8f9fb);}
        .drw-artifact-library-header{padding:22px 17px 12px;display:flex;flex-direction:column;gap:4px;}
        .drw-artifact-library-header h2{margin:0;font-size:19px;font-weight:600;}
        .drw-artifact-library-header small{color:var(--dsw-alias-label-secondary,#68768a);}
        .drw-artifact-new{display:flex;flex-direction:column;gap:8px;padding:4px 14px 16px;border-bottom:1px solid var(--dsw-alias-border-l3,#e1e5ea);}
        .drw-artifact-new input,.drw-artifact-new select,.drw-artifact-fields input,.drw-artifact-fields select,.drw-artifact-meta input,.drw-artifact-meta select{width:100%;min-width:0;padding:8px 10px;font:inherit;background:var(--dsw-alias-bg-base,#fff);color:inherit;border:1px solid var(--dsw-alias-border-l3,#d7dce4);border-radius:7px;}
        .drw-artifact-workspace button{font-family:inherit;color:inherit;cursor:pointer;}
        .drw-artifact-workspace button:disabled{opacity:.5;cursor:not-allowed;}
        .drw-artifact-primary{display:inline-flex;align-items:center;justify-content:center;padding:9px 12px;border:1px solid #1e2736;border-radius:7px;background:#1e2736!important;color:#fff!important;text-decoration:none;font-size:12px;font-weight:600;}
        .drw-office-import-note{padding:11px 20px;border-bottom:1px solid var(--dsw-alias-border-l3,#dbe2ea);background:var(--dsw-alias-bg-base,#fff);font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary,#64748b);}
        .drw-artifact-import{display:block;text-align:center;padding:9px;border:1px dashed var(--dsw-alias-border-l3,#ced4da);border-radius:7px;cursor:pointer;color:var(--dsw-alias-label-secondary,#607080);font-size:11px;}
        .drw-artifact-import input{display:none;}
        .drw-artifact-projects{overflow:auto;flex:1;padding:12px 9px;min-height:0;}
        .drw-artifact-item{width:100%;display:flex;flex-direction:column;gap:6px;align-items:flex-start;text-align:left;border:1px solid transparent;border-radius:8px;padding:12px 11px;background:transparent;}
        .drw-artifact-item:hover,.drw-artifact-outline-item:hover{background:var(--dsw-alias-interactive-bg-hover,#e9edf2);}
        .drw-artifact-item.active,.drw-artifact-outline-item.active{background:var(--dsw-alias-bg-layer-2,#e8eef7);border-color:var(--dsw-alias-border-l2,#c8d2de);}
        .drw-artifact-item strong{font-size:13px;font-weight:600;line-height:1.4;}
        .drw-artifact-item small,.drw-artifact-muted{font-size:11px;color:var(--dsw-alias-label-secondary,#77808e);line-height:1.5;}
        .drw-artifact-library-footer{padding:12px;border-top:1px solid var(--dsw-alias-border-l3,#e2e5e9);}
        .drw-artifact-library-footer button{padding:9px 11px;border:0;background:transparent;color:inherit;}
        .drw-artifact-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;}
        .drw-artifact-empty{display:flex;flex:1;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:15px;padding:32px;}
        .drw-artifact-empty h2{margin:0;font-weight:600;font-size:23px;}
        .drw-artifact-empty p{max-width:590px;line-height:1.8;color:var(--dsw-alias-label-secondary,#667085);margin:0;}
        .drw-artifact-empty-icon{display:grid;place-items:center;width:75px;height:75px;border:1px solid var(--dsw-alias-border-l3,#e0e4e8);border-radius:20px;}
        .drw-artifact-editor{display:flex;flex-direction:column;min-height:0;flex:1;}
        .drw-artifact-topbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:23px 22px 17px;border-bottom:1px solid var(--dsw-alias-border-l3,#e1e5e9);}
        .drw-artifact-title-group{flex:1;display:flex;flex-direction:column;gap:6px;min-width:230px;}
        .drw-artifact-title{font-family:inherit!important;font-size:20px;font-weight:600;line-height:1.35;background:transparent;border:0;border-bottom:1px solid transparent;padding:6px 0;max-width:550px;color:inherit;}
        .drw-artifact-title:focus{outline:0;border-bottom-color:#3671c9;}
        .drw-artifact-actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap;}
        .drw-artifact-actions button,.drw-artifact-actions a{display:inline-flex;align-items:center;text-decoration:none;padding:7px 11px;min-height:32px;border:1px solid var(--dsw-alias-border-l3,#d8dce2);border-radius:7px;background:transparent;color:inherit;font-size:12px;}
        .drw-artifact-actions button:hover,.drw-artifact-actions a:hover{background:var(--dsw-alias-interactive-bg-hover,#f1f3f5);}
        .drw-artifact-danger{color:#aa4141!important;}
        .drw-artifact-meta{display:flex;gap:14px;flex-wrap:wrap;padding:14px 22px;border-bottom:1px solid var(--dsw-alias-border-l3,#e0e5ea);}
        .drw-artifact-meta label{font-size:11px;color:var(--dsw-alias-label-secondary,#667085);display:flex;flex-direction:column;gap:5px;min-width:165px;flex:1;}
        .drw-artifact-meta input,.drw-artifact-meta select{font-size:12px;}
        .drw-artifact-body{display:flex;flex:1;min-height:0;min-width:0;overflow:hidden;}
        .drw-artifact-outline{display:flex;flex-direction:column;flex:0 0 215px;min-height:0;border-right:1px solid var(--dsw-alias-border-l3,#e1e5e9);background:var(--dsw-alias-bg-layer-1,#fafbfd);}
        .drw-artifact-outline-head{display:flex;justify-content:space-between;align-items:center;padding:17px 13px 10px;gap:8px;}
        .drw-artifact-outline-head button,.drw-artifact-small-actions button{border:1px solid var(--dsw-alias-border-l3,#ddd);border-radius:6px;background:transparent;min-height:27px;padding:2px 8px;}
        .drw-artifact-outline-items{overflow-y:auto;padding:0 8px 12px;flex:1;}
        .drw-artifact-outline-item{display:block;width:100%;text-align:left;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;border:1px solid transparent;border-radius:6px;background:transparent;padding:10px 9px;margin-bottom:3px;}
        .drw-artifact-fields{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;overflow:auto;}
        .drw-artifact-fields-header{display:flex;align-items:center;justify-content:space-between;padding:17px 19px;gap:8px;border-bottom:1px solid var(--dsw-alias-border-l3,#eee);}
        .drw-artifact-small-actions{display:flex;gap:5px;}
        .drw-artifact-fields-content{display:flex;flex:1;flex-direction:column;gap:15px;padding:20px;min-width:0;}
        .drw-artifact-fields-content label{font-size:12px;color:var(--dsw-alias-label-secondary,#666);display:flex;flex-direction:column;gap:7px;}
        .drw-artifact-area-label{flex:1;}
        .drw-artifact-fields textarea{display:block;flex:1;min-height:220px;width:100%;border:1px solid var(--dsw-alias-border-l3,#d7dce4);border-radius:8px;padding:15px;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#111);resize:vertical;font:13px/1.85 ui-monospace,Consolas,'Microsoft YaHei',monospace;}
        .drw-slide-preview-pane{flex:0 0 30%;min-width:270px;display:flex;flex-direction:column;gap:13px;border-left:1px solid var(--dsw-alias-border-l3,#e1e5e9);padding:18px 16px;overflow:auto;}
        .drw-slide-preview{width:100%;aspect-ratio:16/9;position:relative;background:#fff;color:#1b3559;border:1px solid #d8e2ee;box-shadow:0 4px 12px #0000000c;overflow:hidden;}
        .drw-slide-preview[data-theme=dark]{background:#10233d;color:#fff;}
        .drw-slide-preview[data-theme=ink]{color:#222;}
        .drw-slide-accent{position:absolute;top:0;bottom:0;left:0;width:1.2%;background:#3671c9;}
        .drw-slide-preview-inner{position:absolute;top:8%;bottom:7%;left:7%;right:7%;display:flex;flex-direction:column;overflow:hidden;}
        .drw-slide-preview-inner h3{font-size:clamp(11px,1vw,20px);line-height:1.3;margin:0 0 10px;overflow:hidden;}
        .drw-slide-preview-inner[data-layout=cover],.drw-slide-preview-inner[data-layout=closing]{justify-content:center;}
        .drw-slide-preview-inner[data-layout=cover] h3,.drw-slide-preview-inner[data-layout=closing] h3{font-size:clamp(14px,1.4vw,25px);}
        .drw-slide-preview-text{flex:1;overflow:hidden;font-size:clamp(8px,.7vw,14px);line-height:1.45;}
        .drw-slide-preview-text p{margin:0 0 6px;white-space:pre-wrap;}
        .drw-slide-preview-inner small{align-self:flex-end;margin-top:auto;color:#8191a8;font-size:9px;}
        .drw-slide-preview-columns{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:1;overflow:hidden;}
        .drw-slide-preview-columns p{padding:9px;background:#eff4fa;color:#1b3559;font-size:10px;white-space:pre-wrap;overflow:hidden;}
        @media(max-width:1440px){.drw-slide-preview-pane{display:none;}}
        @media(max-width:1080px){.drw-artifact-workspace{grid-template-columns:220px minmax(0,1fr);}.drw-artifact-outline{flex-basis:170px;}}
        @media(max-width:730px){.drw-artifact-workspace{grid-template-columns:1fr;overflow:auto;}.drw-artifact-library{max-height:210px;}.drw-artifact-body{min-height:480px;}.drw-artifact-outline{flex-basis:125px;}.drw-artifact-topbar{padding:12px;}.drw-artifact-meta{padding:12px;}.drw-artifact-fields-content{padding:12px;}}

        .drw-paper{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;color:var(--dsw-alias-label-primary,#1e2227);background:var(--dsw-alias-bg-base,#fff);font-size:14px;line-height:1.5;font-family:inherit;}
        .drw-paper *{box-sizing:border-box;}
        .drw-paper button,.drw-paper input,.drw-paper textarea{font:inherit;}
        .drw-paper button{cursor:pointer;}
        .drw-paper button:disabled{cursor:not-allowed;opacity:.55;}
        .drw-paper-header{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:25px clamp(16px,3vw,40px) 16px;border-bottom:1px solid var(--dsw-alias-border-l3,#e7e7e7);flex:none;}
        .drw-paper-title{display:flex;align-items:flex-start;flex-direction:column;min-width:0;}
        .drw-paper-title h1{font-size:20px;line-height:26px;margin:0;font-weight:600;}
        .drw-paper-title p{font-size:12px;color:var(--dsw-alias-label-secondary,#777);margin:3px 0 0;}
        .drw-paper-actions{display:flex;gap:8px;}
        .drw-paper-workspace{display:grid;grid-template-columns:215px minmax(0,1fr);flex:1;min-height:0;overflow:hidden;}
        .drw-paper-library{background:var(--dsw-alias-bg-layer-1,#fafafa);border-right:1px solid var(--dsw-alias-border-l3,#e4e4e4);overflow-y:auto;padding:18px 12px;min-width:0;}
        .drw-paper-group-title{display:flex;justify-content:space-between;gap:6px;font-size:13px;font-weight:600;color:var(--dsw-alias-label-secondary,#59606a);margin:0 4px 9px;}
        .drw-paper-group-title>span{font-weight:400;color:var(--dsw-alias-label-tertiary,#999);}
        .drw-paper-create{display:flex;gap:4px;margin:0 2px 12px;}
        .drw-paper-create input{width:0;min-width:0;flex:1;border:1px solid var(--dsw-alias-border-l3,#ddd);background:var(--dsw-alias-bg-base,#fff);border-radius:7px;padding:7px 8px;font-size:12px;}
        .drw-paper-create button{border-radius:7px;border:1px solid var(--dsw-alias-border-l3,#ccc);background:var(--dsw-alias-bg-base,#fff);padding:6px 9px;font-size:12px;white-space:nowrap;}
        .drw-paper-project-list{display:flex;flex-direction:column;gap:3px;}
        .drw-paper-project{display:flex;flex-direction:column;text-align:left;gap:1px;width:100%;border:0;border-radius:7px;background:transparent;padding:8px 10px;color:inherit;}
        .drw-paper-project:hover,.drw-paper-file:hover{background:var(--dsw-alias-interactive-bg-hover,#e9e9e9);}
        .drw-paper-project.is-active,.drw-paper-file.is-active{background:var(--dsw-alias-interactive-bg-active,#e2e5e9);}
        .drw-paper-project strong{font-weight:500;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;}
        .drw-paper-project small{font-size:10px;color:var(--dsw-alias-label-tertiary,#888);}
        .drw-paper-files{border-top:1px solid var(--dsw-alias-border-l3,#ddd);margin-top:14px;padding-top:14px;}
        .drw-paper-file-actions{display:flex;justify-content:space-between;margin:0 2px 8px;gap:5px;}
        .drw-paper-file-actions button,.drw-paper-project-actions button{background:none;border:0;color:var(--dsw-alias-label-secondary,#5a6471);font-size:12px;padding:5px 3px;}
        .drw-paper-file-list{display:flex;flex-direction:column;gap:3px;}
        .drw-paper-file{display:flex;align-items:center;gap:7px;text-align:left;width:100%;background:transparent;border:0;border-radius:6px;padding:8px 7px;color:inherit;font-size:12px;}
        .drw-paper-file span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
        .drw-file-ext{font-size:8px;font-weight:700;letter-spacing:.02em;min-width:26px;color:var(--dsw-alias-label-secondary,#666);background:var(--dsw-alias-bg-base,#fff);border:1px solid var(--dsw-alias-border-l3,#ddd);border-radius:3px;text-align:center;padding:2px;}
        .drw-paper-project-actions{display:flex;gap:18px;margin:20px 4px 0;}
        .drw-paper-main{display:flex;flex:1;min-width:0;min-height:0;overflow:hidden;}
        .drw-paper-editor-layout{display:grid;grid-template-columns:minmax(330px,1fr) minmax(290px,1fr);height:100%;width:100%;min-width:0;min-height:0;}
        .drw-paper-source,.drw-paper-preview{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;}
        .drw-paper-assistant{display:flex;flex:1;flex-direction:column;min-height:0}
        .drw-paper-assistant-materials{display:grid;gap:8px;align-items:start;justify-items:start;max-height:45%;overflow:auto;padding:12px 15px;border-bottom:1px solid var(--dsw-alias-border-l3,#e4e4e4)}
        .drw-paper-assistant-materials .drw-material-picker{width:100%}
        .drw-paper-assistant-materials .drw-material-picker button{color:inherit;background:var(--dsw-alias-bg-base,#fff);border:1px solid var(--dsw-alias-border-l3,#ddd);border-radius:6px;padding:4px 8px}
        .drw-paper-assistant-materials .drw-material-results button{padding:6px 8px;border-color:transparent}
        .drw-paper-assistant-materials .drw-material-results button[aria-pressed=true]{border-color:#7289d3;background:var(--dsw-alias-bg-layer-1,#f7f8fa)}
        .drw-paper-assistant-materials p,.drw-paper-assistant-wait{margin:0;font-size:12px}
        .drw-paper-assistant-wait{padding:15px}
        .drw-paper-assistant-references{display:grid;gap:3px;width:100%;list-style:none;margin:0;padding:0}
        .drw-paper-assistant-references li{display:flex;align-items:center;gap:7px;min-width:0}
        .drw-paper-assistant-references span{flex:1;overflow-wrap:anywhere}
        .drw-paper-assistant-references small{color:var(--dsw-alias-label-secondary,#667085)}
        .drw-paper-assistant-references button{padding:3px 6px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary,#667085)}
        .drw-paper-assistant-chat{display:flex;flex:1;min-height:0;overflow:hidden}
        .drw-paper-source{border-right:1px solid var(--dsw-alias-border-l3,#ddd);}
        .drw-paper-toolbar,.drw-paper-preview-header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:12px 15px;border-bottom:1px solid var(--dsw-alias-border-l3,#eee);min-height:55px;}
        .drw-paper-file-heading{display:flex;align-items:center;gap:8px;min-width:0;font-size:13px;}
        .drw-paper-file-heading strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
        .drw-paper-muted,.drw-paper-dirty{font-size:11px;white-space:nowrap;color:var(--dsw-alias-label-tertiary,#999);}
        .drw-paper-dirty{color:#bd7030;}
        .drw-paper-buttons{display:flex;flex-wrap:wrap;align-items:center;gap:6px;}
        .drw-paper-button,.drw-paper-primary{display:inline-flex;align-items:center;justify-content:center;min-height:30px;gap:5px;text-decoration:none;font-size:12px;border-radius:7px;padding:5px 10px;white-space:nowrap;}
        .drw-paper-button{border:1px solid var(--dsw-alias-border-l3,#ddd);background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#333);}
        .drw-paper-primary{border:1px solid var(--dsw-alias-label-primary,#222);background:var(--dsw-alias-label-primary,#222);color:var(--dsw-alias-bg-base,#fff);}
        .drw-paper-code{flex:1;width:100%;min-height:180px;resize:none;overflow:auto;border:0;border-radius:0;outline:none;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#222);padding:17px 18px;font:13px/1.75 ui-monospace,SFMono-Regular,Consolas,"Liberation Mono",monospace!important;white-space:pre;tab-size:2;}
        .drw-paper-code:focus-visible{outline:2px solid var(--dsw-focus-ring-color,#6185b4);outline-offset:-2px;}
        .drw-paper-compile-status{display:flex;flex-direction:column;gap:3px;padding:9px 15px;border-bottom:1px solid var(--dsw-alias-border-l3,#ddd);font-size:12px;flex:none;}
        .drw-paper-compile-status strong{font-weight:600;}
        .drw-paper-compile-status span{color:var(--dsw-alias-label-secondary,#666);line-height:1.5;}
        .drw-paper-compile-status[data-status=failed],.drw-paper-compile-status[data-status=interrupted]{border-left:3px solid #b65040;}
        .drw-paper-compile-status[data-status=running]{border-left:3px solid #3671c9;}
        .drw-paper-log-panel{display:flex;flex-direction:column;min-height:100px;max-height:38%;flex:none;overflow:hidden;}
        .drw-paper-history{display:flex;align-items:center;gap:8px;flex:none;padding:7px 14px;font-size:11px;}
        .drw-paper-history select{max-width:100%;min-width:0;flex:1;font:inherit;padding:4px;border:1px solid var(--dsw-alias-border-l3,#ddd);border-radius:4px;background:var(--dsw-alias-bg-base,#fff);color:inherit;}
        .drw-paper-log-panel .drw-paper-log{flex:1;max-height:none;min-height:60px;}
        .drw-paper-editor-layout.has-compile-log .drw-paper-source{overflow-y:auto;}
        .drw-paper-editor-layout.has-compile-log .drw-paper-code{min-height:140px;}
        .drw-paper-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;border-top:1px solid var(--dsw-alias-border-l3,#ddd);font-size:11px;color:var(--dsw-alias-label-secondary,#777);}
        .drw-paper-bottom>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
        .drw-paper-link{background:transparent;border:0;color:inherit;text-decoration:underline;white-space:nowrap;font-size:11px;}
        .drw-paper-log{max-height:150px;overflow:auto;padding:10px 14px;font:11px/1.45 Consolas,monospace;white-space:pre-wrap;margin:0;border-top:1px solid var(--dsw-alias-border-l3,#ddd);background:var(--dsw-alias-bg-layer-1,#fafafa);}
        .drw-paper-preview-header{font-size:13px;}
        .drw-paper-preview-header>a{color:var(--dsw-alias-label-secondary,#555);font-size:12px;}
        .drw-paper-pdf{border:0;width:100%;height:100%;flex:1;min-height:0;background:#f3f4f5;}
        .drw-paper-preview-empty,.drw-paper-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px;padding:24px;color:var(--dsw-alias-label-secondary,#777);}
        .drw-paper-preview-empty strong,.drw-paper-empty h2{font-size:15px;color:var(--dsw-alias-label-primary,#333);margin:0;}
        .drw-paper-preview-empty p,.drw-paper-empty p{font-size:12px;line-height:1.8;margin:0;max-width:300px;}
        .drw-paper-preview-empty a{font-size:12px;color:var(--dsw-alias-label-primary,#333);text-decoration:underline;}
        .drw-paper-error{padding:10px 24px;border-bottom:1px solid #dbaaa0;background:#fff0eb;color:#a13f30;line-height:1.5;font-size:13px;}
        @media(max-width:1150px){.drw-paper-editor-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(370px,1fr) minmax(300px,1fr);overflow:auto;}.drw-paper-source{border-right:0;border-bottom:1px solid var(--dsw-alias-border-l3,#ddd);}.drw-paper-preview{min-height:320px;}}
        @media(max-width:1150px){.drw-paper-editor-layout.has-compile-log{grid-template-rows:minmax(610px,1fr) minmax(320px,1fr);}}
        @media(max-width:700px){.drw-paper-workspace{grid-template-columns:1fr;overflow:auto;}.drw-paper-library{border-right:0;border-bottom:1px solid var(--dsw-alias-border-l3,#ddd);max-height:230px;}.drw-paper-main{min-height:510px;}.drw-paper-header{padding:16px;}}

        .drw-page { width:100%; height:100%; overflow-x:hidden; overflow-y:auto; box-sizing:border-box; color:var(--dsw-alias-label-primary,inherit); background:var(--dsw-alias-bg-base,transparent); font-family:inherit; font-size:14px; line-height:1.6; }
        .drw-page * {box-sizing:border-box;}
        .drw-content {width:min(100%,1040px); padding:28px clamp(24px,4vw,48px) 56px; margin:0 auto;}
        .drw-header {display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:18px; padding-top:var(--dsh-frame-top-clearance,0px); margin-bottom:32px;}
        .drw-header-heading {display:flex; gap:16px; align-items:center; min-width:0;}
        .drw-heading-icon {width:46px; height:46px; border-radius:12px; flex:none; display:grid; place-items:center; color:var(--dsw-alias-label-primary,inherit); border:1px solid var(--dsw-alias-border-l3,#e2e2e2); background:var(--dsw-alias-bg-layer-1,#f6f7f8);}
        .drw-header h1 {margin:0; font-size:22px; line-height:30px; font-weight:600; letter-spacing:-.02em;}
        .drw-subtitle {margin:4px 0 0; font-size:13px; color:var(--dsw-alias-label-secondary,#6d727a);}
        .drw-return {display:inline-flex; align-items:center; justify-content:center; gap:8px; font:inherit; font-size:13px; color:var(--dsw-alias-label-primary,inherit); background:var(--dsw-alias-bg-layer-1,#f5f5f5); border:1px solid var(--dsw-alias-border-l3,#e0e0e0); border-radius:8px; padding:7px 12px; min-height:34px; cursor:pointer;}
        .drw-return:hover {background:var(--dsw-alias-interactive-bg-hover,#ebebeb);}
        .drw-intro {display:flex; gap:14px; padding:20px 22px; border-radius:12px; background:var(--dsw-alias-bg-layer-1,#f8f8f8); border:1px solid var(--dsw-alias-border-l3,#ebebeb); margin-bottom:32px;}
        .drw-intro-icon {width:30px; height:30px; border:1px solid var(--dsw-alias-border-l2,#d6d6d6); border-radius:50%; flex:none; display:grid; place-items:center; margin-top:2px;}
        .drw-intro strong {font-size:14px; font-weight:600;}
        .drw-intro p {margin:5px 0 0; color:var(--dsw-alias-label-secondary,#727780); font-size:13px; line-height:1.75;}
        .drw-section {margin:0 0 32px;}
        .drw-section-heading {display:flex; justify-content:space-between; align-items:baseline; gap:12px; margin:0 0 14px;}
        .drw-section h2 {margin:0; font-size:16px; line-height:25px; font-weight:600;}
        .drw-muted {font-size:12px; color:var(--dsw-alias-label-tertiary,#8b9098);}
        .drw-feature-grid {display:grid; gap:12px; grid-template-columns:repeat(3,minmax(0,1fr));}
        .drw-feature {min-height:134px; padding:19px 17px; border:1px solid var(--dsw-alias-border-l3,#e4e4e4); background:var(--dsw-alias-bg-base,#fff); border-radius:12px;}
        .drw-feature-heading {display:flex; align-items:flex-start; justify-content:space-between; gap:8px;}
        .drw-feature strong {font-size:14px; line-height:22px; font-weight:600;}
        .drw-feature-status {font-size:11px; white-space:nowrap; color:var(--dsw-alias-label-tertiary,#8a8a8a); background:var(--dsw-alias-bg-layer-1,#f8f8f8); padding:2px 7px; border-radius:20px;}
        .drw-feature p {margin:12px 0 0; line-height:1.7; font-size:13px; color:var(--dsw-alias-label-secondary,#707781);}
        .drw-nav-grid {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px;}
        .drw-nav-card {appearance:none; min-height:54px; width:100%; display:flex; gap:12px; align-items:center; padding:12px 15px; border-radius:10px; border:1px solid var(--dsw-alias-border-l3,#e5e5e5); background:var(--dsw-alias-bg-base,#fff); color:var(--dsw-alias-label-primary,inherit); font:inherit; text-align:left; cursor:pointer;}
        .drw-nav-card span {flex:1; font-weight:500;}
        .drw-nav-card:hover:not(:disabled) {background:var(--dsw-alias-interactive-bg-hover,#f3f4f5); border-color:var(--dsw-alias-border-l2,#d0d0d0);}
        .drw-nav-card:disabled {cursor:default; color:var(--dsw-alias-label-secondary,#777); background:var(--dsw-alias-bg-layer-1,#f6f6f6);}
        .drw-nav-card:disabled svg:last-child {opacity:0;}
        .drw-return:focus-visible,.drw-nav-card:focus-visible {outline:2px solid var(--dsw-focus-ring-color,#4c75cb); outline-offset:2px;}
        .drw-footer-note {font-size:12px; color:var(--dsw-alias-label-tertiary,#8a8a8a); margin:25px 0 0;}
        @media (max-width:740px) { .drw-content{padding:22px 20px 40px;} .drw-feature-grid{grid-template-columns:1fr;} .drw-nav-grid{grid-template-columns:1fr;} .drw-header{margin-bottom:24px;} }
        /* CCF deadline calendar: same native surface language as the artifact studios. */
        .drw-ccf-page{display:flex;flex-direction:column;min-height:0;height:100%;width:100%;overflow:auto;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#161a22);font-size:13px;}
        .drw-ccf-page *{box-sizing:border-box;}
        .drw-ccf-header{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px;padding:26px 26px 18px;}
        .drw-ccf-eyebrow{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--dsw-alias-label-tertiary,#8a93a0);margin-bottom:7px;}
        .drw-ccf-header h1{margin:0;font-size:22px;font-weight:600;line-height:1.3;}
        .drw-ccf-header p{margin:8px 0 0;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-secondary,#68768a);max-width:620px;}
        .drw-ccf-actions{display:flex;gap:8px;flex-wrap:wrap;}
        .drw-ccf-actions button{font:inherit;font-size:12px;padding:8px 13px;min-height:33px;border-radius:7px;border:1px solid var(--dsw-alias-border-l3,#d7dce4);background:var(--dsw-alias-bg-base,#fff);color:inherit;cursor:pointer;}
        .drw-ccf-actions button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,#f1f3f5);}
        .drw-ccf-actions button:disabled{opacity:.55;cursor:progress;}
        .drw-ccf-actions button:first-child{border-color:#1e2736;background:#1e2736;color:#fff;font-weight:600;}
        .drw-ccf-actions button:first-child:hover:not(:disabled){background:#2b3648;}
        .drw-ccf-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:0 26px 18px;}
        .drw-ccf-stats>div{display:flex;flex-direction:column;gap:3px;padding:13px 15px;border:1px solid var(--dsw-alias-border-l3,#e1e5ea);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#f8f9fb);}
        .drw-ccf-stats strong{font-size:20px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums;}
        .drw-ccf-stats span{font-size:11px;color:var(--dsw-alias-label-secondary,#68768a);}
        .drw-ccf-filter{display:grid;grid-template-columns:minmax(180px,1.6fr) repeat(3,minmax(130px,1fr)) auto;gap:10px;align-items:end;padding:0 26px 16px;}
        .drw-ccf-filter label{display:flex;flex-direction:column;gap:5px;font-size:11px;color:var(--dsw-alias-label-secondary,#68768a);min-width:0;}
        .drw-ccf-filter input,.drw-ccf-filter select{width:100%;min-width:0;padding:8px 10px;font:inherit;font-size:12.5px;background:var(--dsw-alias-bg-base,#fff);color:inherit;border:1px solid var(--dsw-alias-border-l3,#d7dce4);border-radius:7px;}
        .drw-ccf-filter input:focus-visible,.drw-ccf-filter select:focus-visible{outline:2px solid var(--dsw-focus-ring-color,#4c75cb);outline-offset:1px;}
        .drw-ccf-filter .drw-ccf-favorite-toggle{flex-direction:row;align-items:center;gap:7px;padding-bottom:9px;font-size:12px;color:var(--dsw-alias-label-primary,inherit);white-space:nowrap;}
        .drw-ccf-favorite-toggle input{width:15px;height:15px;padding:0;accent-color:#1e2736;}
        .drw-ccf-databar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding:11px 26px;border-top:1px solid var(--dsw-alias-border-l3,#e6eaee);border-bottom:1px solid var(--dsw-alias-border-l3,#e6eaee);font-size:11.5px;color:var(--dsw-alias-label-secondary,#68768a);background:var(--dsw-alias-bg-layer-1,#fafbfc);}
        .drw-ccf-databar a{color:var(--dsw-alias-label-link,#2f6fd0);text-decoration:none;}
        .drw-ccf-databar a:hover{text-decoration:underline;}
        .drw-ccf-warning{margin:14px 26px 0;padding:11px 14px;border:1px solid #e8cf9a;border-radius:8px;background:#fdf6e7;color:#7a5a12;font-size:12px;line-height:1.65;}
        .drw-ccf-list{display:flex;flex-direction:column;gap:8px;padding:16px 26px 8px;}
        .drw-ccf-row{display:grid;grid-template-columns:34px minmax(0,1fr) 148px 108px;gap:14px;align-items:center;padding:13px 15px;border:1px solid var(--dsw-alias-border-l3,#e5e9ee);border-radius:10px;background:var(--dsw-alias-bg-base,#fff);}
        .drw-ccf-row:hover{border-color:var(--dsw-alias-border-l2,#cfd8e2);background:var(--dsw-alias-bg-layer-1,#fbfcfd);}
        .drw-ccf-star{width:30px;height:30px;display:grid;place-items:center;padding:0;font-size:15px;line-height:1;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--dsw-alias-label-tertiary,#b3bcc7);cursor:pointer;}
        .drw-ccf-star:hover{background:var(--dsw-alias-interactive-bg-hover,#eef1f5);color:#c08a1e;}
        .drw-ccf-star.active{color:#d99a12;}
        .drw-ccf-main{min-width:0;display:flex;flex-direction:column;gap:4px;}
        .drw-ccf-name{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
        .drw-ccf-name strong{font-size:14px;font-weight:600;letter-spacing:.01em;}
        .drw-ccf-rank{font-size:10px;font-weight:600;letter-spacing:.04em;padding:2px 7px;border-radius:20px;border:1px solid var(--dsw-alias-border-l3,#dde2e8);color:var(--dsw-alias-label-secondary,#5d6a7a);background:var(--dsw-alias-bg-layer-2,#eef1f5);white-space:nowrap;}
        .drw-ccf-main p{margin:0;font-size:12px;line-height:1.55;color:var(--dsw-alias-label-secondary,#68768a);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
        .drw-ccf-subline{font-size:11px;color:var(--dsw-alias-label-tertiary,#8a93a0);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
        .drw-ccf-deadline{display:flex;flex-direction:column;gap:3px;text-align:right;}
        .drw-ccf-deadline strong{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;}
        .drw-ccf-deadline span{font-size:11.5px;font-weight:500;color:var(--dsw-alias-label-secondary,#5d6a7a);}
        .drw-ccf-deadline small{font-size:9.5px;line-height:1.4;color:var(--dsw-alias-label-tertiary,#9aa3ae);}
        .drw-ccf-links{text-align:right;font-size:11.5px;}
        .drw-ccf-links a{color:var(--dsw-alias-label-link,#2f6fd0);text-decoration:none;white-space:nowrap;}
        .drw-ccf-links a:hover{text-decoration:underline;}
        .drw-ccf-links span{color:var(--dsw-alias-label-tertiary,#9aa3ae);}
        .drw-ccf-empty{padding:44px 20px;text-align:center;font-size:12.5px;line-height:1.8;color:var(--dsw-alias-label-secondary,#68768a);}
        .drw-ccf-footnote{display:flex;flex-direction:column;gap:5px;margin-top:auto;padding:16px 26px 26px;font-size:11px;line-height:1.7;color:var(--dsw-alias-label-tertiary,#8a93a0);}
        .drw-ccf-footnote:before{content:"";display:block;height:1px;margin-bottom:9px;background:var(--dsw-alias-border-l3,#e6eaee);}
        @media (max-width:900px){ .drw-ccf-stats{grid-template-columns:repeat(2,minmax(0,1fr));} .drw-ccf-filter{grid-template-columns:1fr 1fr;} .drw-ccf-row{grid-template-columns:34px minmax(0,1fr);} .drw-ccf-deadline{grid-column:2;text-align:left;} .drw-ccf-links{grid-column:2;text-align:left;} }
        @media (max-width:740px){ .drw-ccf-header,.drw-ccf-stats,.drw-ccf-filter,.drw-ccf-databar,.drw-ccf-list,.drw-ccf-footnote{padding-left:18px;padding-right:18px;} .drw-ccf-filter{grid-template-columns:1fr;} .drw-ccf-warning{margin-left:18px;margin-right:18px;} }
      `;

      const UPDATE_CSS = `
        .drw-updates{width:100%;min-width:0;padding:24px 0;border-top:1px solid var(--dsw-alias-border-l3,#ddd);font:14px/1.65 system-ui,sans-serif;color:var(--dsw-alias-label-primary,#202733)}
        .drw-updates *{box-sizing:border-box}.drw-updates h3,.drw-updates p{margin:0 0 10px}.drw-update-heading{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}.drw-update-heading h3{font-size:16px}
        .drw-updates button,.drw-update-reminder button{font:inherit;color:inherit;padding:7px 13px;min-height:36px;border:1px solid var(--dsw-alias-border-l3,#d7dce2);background:var(--dsw-alias-bg-layer-1,#fff);border-radius:8px;cursor:pointer;white-space:normal}.drw-updates button:disabled,.drw-update-reminder button:disabled{opacity:.55;cursor:wait}
        .drw-updates .drw-update-primary{color:#fff;background:#202733;border-color:#202733}.drw-updates button:focus-visible,.drw-update-reminder button:focus-visible,.drw-updates a:focus-visible{outline:2px solid #526de5;outline-offset:3px}
        .drw-update-actions{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.drw-update-muted{color:var(--dsw-alias-label-secondary,#697586)}.drw-update-error{color:var(--dsw-alias-state-error-primary,#b42318);overflow-wrap:anywhere}
        .drw-update-confirm{padding:16px;margin:16px 0;border:1px solid var(--dsw-alias-border-l3,#d7dce2);border-radius:10px;background:var(--dsw-alias-bg-layer-2,#f6f7f9)}.drw-update-confirm p{margin-top:8px}
        .drw-updates pre{max-height:280px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.65 ui-monospace,Consolas,monospace;padding:16px;background:var(--dsw-alias-bg-layer-2,#f6f7f9);border-radius:8px}.drw-updates a{color:#526de5}
        .drw-update-preference{display:flex;gap:8px;align-items:flex-start;margin:16px 0 8px}.drw-update-preference input{margin-top:6px;flex-shrink:0}
        .drw-update-reminder{position:fixed;right:24px;bottom:24px;z-index:100;max-width:min(480px,calc(100vw - 32px));max-height:80vh;overflow:auto;padding:18px 22px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#202733);border:1px solid var(--dsw-alias-border-l3,#d7dce2);border-radius:12px;box-shadow:0 8px 32px #0002;font:14px/1.6 system-ui,sans-serif}
        .drw-update-progress{max-width:min(480px,calc(100vw - 32px));padding:24px;border:1px solid var(--dsw-alias-border-l3,#d7dce2);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#202733);font:14px/1.65 system-ui,sans-serif}.drw-update-progress::backdrop{background:#0005}
      `;
      const inject = ['slots', 'layout', 'remote', 'remote.settings', 'sessions'];

      function apply(ctx) {
        nativeOfficeClient?.apply(ctx);
        const fileRuntime = fileClient.createRuntime(ctx);
        const paperConnections = new Map();
        const paperRuntime = {
          ensureSession(id, reading) {
            const existing = paperConnections.get(id);
            if (existing) return existing;
            const endpoint = paperEndpoint(id, '/assistant');
            const connecting = (async () => {
              const { assistant } = await reading;
              if (assistant.sessionId) return assistant;
              const sessionId = await ctx.sessions.create({ cwd: assistant.directory });
              const bound = await paperRequest(endpoint, {
                method: 'POST', headers: { 'x-research-workbench-paper': '1' }, body: JSON.stringify({ sessionId }),
              });
              return bound.assistant;
            })().finally(() => paperConnections.delete(id));
            paperConnections.set(id, connecting);
            return connecting;
          },
        };
        ctx.effect(() => {
          void updateRequest();
          const timer = setInterval(() => { void updateRequest(); }, 5000);
          const close = () => { void fetch('/api/research-workbench/updates', { method: 'POST', credentials: 'same-origin', keepalive: true, headers: { 'content-type': 'application/json', 'x-research-workbench-updates': '1' }, body: JSON.stringify({ action: 'client-close', client: updateClient() }) }).catch(() => {}); };
          window.addEventListener('pagehide', close);
          return () => { clearInterval(timer); window.removeEventListener('pagehide', close); updateGuards.clear(); };
        });
        ctx.slots.inject('plugins.detail.section', () => ctx.slots.register({ name: 'plugins.detail.section', id: 'research-workbench-updates', order: 1000 }, UpdateFooter));
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: 'research-workbench-update-reminder', order: 1000 }, UpdateReminder));
        // Theme-compatible styles, fully removed when this plugin is unloaded.
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-dsh-research-workbench', 'true');
          style.textContent = CSS + UPDATE_CSS + fileClient.css + researchClient.css;
          document.head.appendChild(style);
          return () => { style.remove(); };
        }, 'research-workbench: styles');

        // DSH's root-scoped `main` is keyed; do not replace `conversation`.
        ctx.slots.inject('main', function* registerMainPanels() {
          const components = {
            paper: PaperHub,
            files: fileClient.FileWorkspace,
            competitions: CompetitionHub,
            servers: researchClient.ServersPage,
          };
          for (const panel of PANELS) {
            const hasConversation = panel.page !== 'servers';
            const conversationKey = panel.id + '.file-conversation';
            yield ctx.slots.register({
              name: 'main',
              key: panel.id,
              ...(hasConversation ? { children: { [conversationKey]: { kind: 'single', scope: 'session' } } } : {}),
              inject: () => ({
                panel,
                useUpdateGuard,
                ...(hasConversation ? { runtime: fileRuntime, paperRuntime, conversationKey } : {}),
                onReturnChat: () => { ctx.layout.selectPanel(null); },
                onOpenPanel: (id) => { ctx.layout.selectPanel(id); },
              }),
            }, panel.kind === 'documents' || panel.purpose === 'group-meeting' ? OfficeHub : components[panel.page]);
            if (hasConversation) ctx.slots.inject(conversationKey, () => ctx.slots.register({ name: conversationKey, inject: () => ({ useUpdateGuard }) }, fileClient.BoundConversation));
          }
        });

        // Side navigation owns the clickable row. This plugin only supplies
        // the entry metadata + icon and respects built-in panel ordering.
        ctx.slots.inject('sidebar.panellist', function* registerSidebarEntries() {
          for (const panel of SIDEBAR_PANELS) {
            yield ctx.slots.register({
              name: 'sidebar.panellist',
              id: panel.id,
              label: panel.title,
              order: panel.order,
            }, function ResearchSidebarIcon(props) {
              if (panel.page === 'competitions') return h(researchClient.CompetitionIcon, { size: props.size || 18 });
              if (panel.page === 'paper') return h(researchClient.LiteratureIcon, { size: props.size || 18 });
              return h(PanelIcon, { icon: panel.icon, size: props.size });
            });
          }
        });
      }

      return { inject, apply };
    },
  });
})();
