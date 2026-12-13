const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pwa-extension-D-pKsp64-MEMU_X6a.js","assets/canvas-bridge-core.js-EQ2jq08V.js","assets/rolldown-runtime-9C0vUP4u.js","assets/canvas-bridge-canvas.js-c5nWQhiQ.js","assets/canvas-bridge-canvas-CrZzsUhh.css","assets/install-prompt-capture-D1juj5PK-CKjbxl_q.js","assets/ai-extension-C7GV3W9M-DpdcpJCC.js","assets/runtime-xYDYJ2y1-DPQvecTn.js","assets/__vite-browser-external-lQMlDVp-.js","assets/json-schema-processors-RyWHeYLj.js","assets/schemas-CJY-59f1.js","assets/src-4TMN2cj3-XfdXBBEH.js","assets/index.browser-CqgFnCFZ.js","assets/canvas-extension-pwdyfFDr.js","assets/api-CcP_zEga.js","assets/api-CM5GdNr2.js","assets/widget-BIlsDvdW.js","assets/monaco-widget-CieCa-ty-CxOlRxwj.js","assets/editor.api-DwBXU3xN-Cv9GUJqi.js","assets/toggleHighContrast-C5DVL54S-DSUk98Ei.js","assets/register-Io8329Tc-CtLrVWmA.js","assets/loader-B8egRyJF.js","assets/cereusdb-extension-BKypb4-Q-Bwwr3bw8.js","assets/dist-D0x-hbr2.js","assets/notebook-metadata-D2dwHiz--BqRqEkBW.js","assets/dist-C5Q5PNo8.js","assets/command-palette-extension-DQtUQJkT-CywKS6YY.js","assets/dataviewer-extension-DOTHPhHF-D6tjMkrB.js","assets/duckdb-extension-BwcgMKlp-U7OCFDwa.js","assets/tslib.es6-DKyepyKb.js","assets/github-service-extension-CBS2ewmk-D30Lc-T7.js","assets/howto-extension-DbG_oI20-C9K02iQT.js","assets/in-browser-ml-extension-DFEWyH3P-Dhpbn60E.js","assets/in-browser-ml-service-fdCQ4pO2-BhKzHlTY.js","assets/md-editor-extension-CV16K5p6-N8mDUh6_.js","assets/media-viewer-extension-BrSKE2c2-DYLkXT9j.js","assets/memory-usage-extension-DjNfXHLI-CsJuCNHP.js","assets/monaco-editor-extension-DTZZ8aws-ypXumOsC.js","assets/pglite-extension-B-__a_Jr-BmcXff26.js","assets/plain-editor-extension-CGR9wFX8-C3Q-wtlT.js","assets/python-runtime-extension-DzoW5u4P-zRobqfJi.js","assets/api-BvQ7Z10K.js","assets/js-terminal-backend-CK9yV_r9-8zHISXnH.js","assets/pyservice-ALptI2iu-Df7PogId.js","assets/package-manager-CMShvYVy-DicLTa2i.js","assets/python-terminal-backend-yIearYke-BGGx6ETU.js","assets/commands-BlvzPQl_-o-ousb9i.js","assets/rag-system-extension-BH54yHNG-CNOR-lyQ.js","assets/rag-service-Bb_7ltot-DMg4153k.js","assets/settings-tree-extension-4GNEML-J-D0e8awsf.js","assets/terminal-extension-aNlFJF4o-jOyQNhBi.js","assets/unkernel-extension-CnNSO8-H-DGI0AZUG.js","assets/core-BqtCbs0-.js","assets/commands-DuR-KbZV-CSpGjfa7.js","assets/api-DrxmOrT7-Dyian7p7.js","assets/webdav-extension-5J0n9dKV-Cuk0wkek.js","assets/webllmservice-B3ZO-2kE-B4gddAom.js","assets/webmcp-extension-CqvPQHIc-Dpx0U5Nf.js"])))=>i.map(i=>d[i]);
import"./install-prompt-capture-D1juj5PK-CKjbxl_q.js";import{M as e,N as t,S as n,T as r,d as i,f as ee,k as a,mt as o,nt as s,tt as c,v as te,w as ne,x as l,y as re}from"./canvas-bridge-core.js-EQ2jq08V.js";import{T as u,b as d,f,v as p,w as m,x as h}from"./canvas-bridge-canvas.js-c5nWQhiQ.js";import"./dist-D0x-hbr2.js";import"./dist-C5Q5PNo8.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var g={name:`@eclipse-docks/extension-pwa`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./vite":{types:`./dist/vite-pwa-plugin.d.ts`,import:`./dist/vite-pwa-plugin.js`},"./sw":{import:`./src/sw.ts`}},dependencies:{"@eclipse-docks/core":`*`,"vite-plugin-pwa":`^1.2.0`},devDependencies:{rolldown:`1.0.0-rc.15`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`,`src/sw.ts`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Service worker update indicator on the main toolbar and install prompt in the center toolbar when the browser supports them.`},_=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-DXNTjIEk-BEopteU1.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-B4PlbRg3-DndjAb8N.js`),[])}),!0);a.registerExtension({id:g.name,name:_.EXT_PWA_NAME,description:_.EXT_PWA_DESC,loader:()=>f(()=>import(`./pwa-extension-D-pKsp64-MEMU_X6a.js`),__vite__mapDeps([0,1,2,3,4,5])),icon:`download`});var ie={name:`@eclipse-docks/extension-ai-system`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./vite":{types:`./dist/vite-strands-plugin.d.ts`,import:`./dist/vite-strands-plugin.js`}},eclipseDocks:{autoVitePlugin:!0},dependencies:{"@agentclientprotocol/sdk":`^2.15.0`,"@eclipse-docks/core":`*`,"@modelcontextprotocol/client":`^2.4.0`,"@opencode-ai/models":`^0.0.122`,"@opentelemetry/api":`^1.10.0`,"@strands-agents/sdk":`^1.27.0`,openai:`^6.49.0`,zod:`^4.6.7`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`,test:`vitest run`,"test:watch":`vitest`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`AI assistants, chat, and tool execution`},v=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-BF7nS5rE-CZkLoWqb.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-CFbY_Tb0-DDPq8VKW.js`),[])}),!0);a.registerExtension({id:ie.name,name:v.EXT_AI_NAME,description:v.EXT_AI_DESC,loader:()=>f(()=>import(`./ai-extension-C7GV3W9M-DpdcpJCC.js`),__vite__mapDeps([6,1,2,3,4,7,8,9,10,11,12])),icon:`robot`});var ae={name:`@eclipse-docks/extension-canvas`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./contribution":{types:`./dist/contribution.d.ts`,import:`./dist/contribution.js`}},files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-ai-system":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-monaco-editor":`*`,"modern-screenshot":`^4.7.0`},devDependencies:{jsdom:`^25.0.0`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Compile and open workspace canvas.js views, and list canvases registered by extensions`},y=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de.json-zEYcREgF.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en.json-frJHTQsX.js`),[])}),!0);a.registerExtension({id:ae.name,name:y.EXT_CANVAS_NAME,description:y.EXT_CANVAS_DESC,loader:()=>f(()=>import(`./canvas-extension-pwdyfFDr.js`),__vite__mapDeps([13,1,2,3,4,7,8,9,10,11,12,14,15,16,17,18,19,20])),icon:`table-columns`,dependencies:[`@eclipse-docks/extension-monaco-editor`]}),a.registerExtension({id:`@eclipse-docks/extension-catalog`,name:`Catalog`,description:`Browse and checkout resources from a catalog`,loader:()=>f(()=>import(`./loader-B8egRyJF.js`),__vite__mapDeps([21,3,2,4,1])),icon:`book`}),a.registerExtension({id:{name:`@eclipse-docks/extension-cereusdb`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@cereusdb/full":`^0.3.0`,"@cereusdb/global":`^0.3.0`,"@cereusdb/minimal":`^0.3.0`,"@cereusdb/standard":`^0.3.0`,"@eclipse-docks/core":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-sqleditor":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},eclipseDocks:{viteOptimizeDepsExclude:[`@cereusdb/full`,`@cereusdb/global`,`@cereusdb/minimal`,`@cereusdb/standard`]},license:`EPL-2.0`,description:`Spatial SQL in the browser (SedonaDB / Apache DataFusion)`}.name,name:`CereusDB`,description:`Spatial SQL in the browser (SedonaDB / Apache DataFusion)`,loader:()=>f(()=>import(`./cereusdb-extension-BKypb4-Q-Bwwr3bw8.js`),__vite__mapDeps([22,1,2,3,4,23,24,25,15])),icon:`database`,dependencies:[`@eclipse-docks/extension-sqleditor`],experimental:!0});var b={name:`@eclipse-docks/extension-command-palette`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`VS Code-style command palette at the top center for quick command execution (Ctrl+Shift+P)`},x=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-BG6zeNIr-DC7PTIzN.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-t0YP9Gwy-D-p4Cp5D.js`),[])}),!0);a.registerExtension({id:b.name,name:x.EXT_COMMANDPALETTE_NAME,description:x.EXT_COMMANDPALETTE_DESC,loader:()=>f(()=>import(`./command-palette-extension-DQtUQJkT-CywKS6YY.js`),__vite__mapDeps([26,1,2,3,4])),icon:`terminal`}),a.registerExtension({id:{name:`@eclipse-docks/extension-dataviewer`,version:`0.8.26`,repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./table":{types:`./dist/docks-data-table.d.ts`,import:`./dist/table.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`,papaparse:`^5.5.3`},devDependencies:{"@types/papaparse":`^5.5.2`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},license:`EPL-2.0`,description:`Tabular data views, persistence, and CSV/TSV/DuckDB integration`}.name,name:`Data Viewer`,description:`Tabular data views, persistence, and CSV/TSV/DuckDB integration`,loader:()=>f(()=>import(`./dataviewer-extension-DOTHPhHF-D6tjMkrB.js`),__vite__mapDeps([27,2,3,4,1])),icon:`table`});var S={name:`@eclipse-docks/extension-duckdb`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@duckdb/duckdb-wasm":`^1.33.1-dev65.0`,"@eclipse-docks/core":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-sqleditor":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-browser SQL engine (DuckDB-WASM) for advanced queries, analytics, and Parquet/CSV/JSON.`},C=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-CnR9bDav-BtiK99I6.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-By1VPeyJ-BzeUtJne.js`),[])}),!0);a.registerExtension({id:S.name,name:C.EXT_DUCKDB_NAME,description:C.EXT_DUCKDB_DESC,loader:()=>f(()=>import(`./duckdb-extension-BwcgMKlp-U7OCFDwa.js`),__vite__mapDeps([28,1,2,3,4,24,23,15,29])),icon:`database`,dependencies:[`@eclipse-docks/extension-sqleditor`],experimental:!0});var w={name:`@eclipse-docks/extension-github-service`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`GitHub API integration for releases and repository information`},T=`https://api.github.com`;function oe(){let e=r.getCurrentApp();if(e?.metadata?.github){let t=e.metadata.github;if(t.owner&&t.repo)return{owner:t.owner,repo:t.repo}}throw Error(`GitHub repository not configured. Specify metadata.github in AppDefinition.`)}async function se(e=100){try{let t=oe(),n=await fetch(`${T}/repos/${t.owner}/${t.repo}/releases?per_page=${e}`);return n.ok?await n.json():[]}catch(e){return console.error(`Failed to fetch releases:`,e),[]}}var E=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-B7biMkJ7-DjjBiGZb.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-A7D3mfX1-DYu30JZ_.js`),[])}),!0);a.registerExtension({id:w.name,name:E.EXT_GITHUB_SERVICE_NAME,description:E.EXT_GITHUB_SERVICE_DESC,loader:()=>f(()=>import(`./github-service-extension-CBS2ewmk-D30Lc-T7.js`),__vite__mapDeps([30,1,2,3,4])),icon:`code-branch`});var ce={name:`@eclipse-docks/extension-howto-system`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-ai-system":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Step-by-step workflow system with pre and post condition checks`},D=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-BBzA6lhS-In-qgUr7.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-B5as-E71-B0htSNfJ.js`),[])}),!0);a.registerExtension({id:ce.name,name:D.EXT_HOWTO_NAME,description:D.EXT_HOWTO_DESC,loader:()=>f(()=>import(`./howto-extension-DbG_oI20-C9K02iQT.js`),__vite__mapDeps([31,1,2,3,4,14,7,8,9,10,11,12])),icon:`list-check`,experimental:!0,dependencies:[`@eclipse-docks/extension-ai-system`]});var le={name:`@eclipse-docks/extension-in-browser-ml`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`,"@huggingface/transformers":`^4.3.0`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-browser machine learning service using transformers.js for specialized tasks (zero-shot classification, embeddings, etc.)`},O=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-CarCjwaR-5_86IHUA.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-DdAH6inl-BzN3Lioj.js`),[])}),!0);a.registerExtension({id:le.name,name:O.EXT_IN_BROWSER_ML_NAME,description:O.EXT_IN_BROWSER_ML_DESC,loader:()=>f(()=>import(`./in-browser-ml-extension-DFEWyH3P-Dhpbn60E.js`),__vite__mapDeps([32,1,2,3,4,33])),icon:`brain`,experimental:!0});var ue={name:`@eclipse-docks/extension-md-editor`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-monaco-editor":`*`,marked:`^12.0.0 || ^16.4.1`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`View, edit, and render Markdown (.md) files`},k=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-DGykRJf9-rRMODa6V.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-Cq6W2-2w-DkLVn6-h.js`),[])}),!0);a.registerExtension({id:ue.name,name:k.EXT_MDEDITOR_NAME,description:k.EXT_MDEDITOR_DESC,loader:()=>f(()=>import(`./md-editor-extension-CV16K5p6-N8mDUh6_.js`),__vite__mapDeps([34,3,2,4,1,16,17,18,19,20])),icon:`book`});var A={name:`@eclipse-docks/extension-media-viewer`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`View PDF, image, and HTML files in the browser`},j=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-Ddf0tTk5-BimV_k60.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-C42pFj8e-Nzn1Ohvv.js`),[])}),!0);a.registerExtension({id:A.name,name:j.EXT_MEDIAVIEWER_NAME,description:j.EXT_MEDIAVIEWER_DESC,loader:()=>f(()=>import(`./media-viewer-extension-BrSKE2c2-DYLkXT9j.js`),__vite__mapDeps([35,3,2,4,1])),icon:`image`});var M={name:`@eclipse-docks/extension-memory-usage`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Displays JavaScript heap memory usage in the bottom toolbar`},N=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-BxmqDccq-BZ7sKyv7.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-dHK593rA-3GHUBbWp.js`),[])}),!0);a.registerExtension({id:M.name,name:N.EXT_MEMORYUSAGE_NAME,description:N.EXT_MEMORYUSAGE_DESC,loader:()=>f(()=>import(`./memory-usage-extension-DjNfXHLI-CsJuCNHP.js`),__vite__mapDeps([36,1,2,3,4])),icon:`microchip`});var P={name:`@eclipse-docks/extension-monaco-editor`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./widget":{types:`./dist/monaco-widget.d.ts`,import:`./dist/widget.js`}},dependencies:{"@eclipse-docks/core":`*`,"monaco-editor":`0.57.0`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Code editor with syntax highlighting, code completion, and Python execution support`},F=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-BbdoOFX6-DIkbKPLK.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-BbJY7DgS-5MVmV8G8.js`),[])}),!0);a.registerExtension({id:P.name,name:F.EXT_MONACO_NAME,description:F.EXT_MONACO_DESC,loader:()=>f(()=>import(`./monaco-editor-extension-DTZZ8aws-ypXumOsC.js`),__vite__mapDeps([37,3,2,4,1])),icon:`file-pen`}),a.registerExtension({id:{name:`@eclipse-docks/extension-pglite`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-sqleditor":`*`,"@electric-sql/pglite":`^0.5.0`,"@electric-sql/pglite-age":`^0.0.9`,"@electric-sql/pglite-pg_hashids":`^0.0.9`,"@electric-sql/pglite-pg_ivm":`^0.0.9`,"@electric-sql/pglite-pg_textsearch":`^0.0.10`,"@electric-sql/pglite-pg_uuidv7":`^0.0.9`,"@electric-sql/pglite-pgmq":`^0.0.6`,"@electric-sql/pglite-pgtap":`^0.0.9`,"@electric-sql/pglite-pgvector":`^0.0.9`,"@electric-sql/pglite-postgis":`^0.2.8`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-browser PostgreSQL via PGlite`}.name,name:`PGlite`,description:`In-browser PostgreSQL via PGlite`,loader:()=>f(()=>import(`./pglite-extension-B-__a_Jr-BmcXff26.js`),__vite__mapDeps([38,1,2,3,4,23,24,15])),icon:`database`,dependencies:[`@eclipse-docks/extension-sqleditor`],experimental:!0});var I={name:`@eclipse-docks/extension-plain-editor`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./widgets":{types:`./dist/widgets.d.ts`,import:`./dist/widgets.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Default lightweight text and hex editor for workspace files`},L=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-D-dUoZ4z-aRiAceGJ.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-C1zSzkwz-Cn-XejRY.js`),[])}),!0);a.registerExtension({id:I.name,name:L.EXT_PLAIN_NAME,description:L.EXT_PLAIN_DESC,loader:()=>f(()=>import(`./plain-editor-extension-CGR9wFX8-C3Q-wtlT.js`),__vite__mapDeps([39,3,2,4,1])),icon:`file-lines`});var R={name:`@eclipse-docks/extension-python-runtime`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-monaco-editor":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-terminal":`*`,pyodide:`^314.0.7`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Pyodide runtime, Python package management, and Run Python Script command`},z=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-IVXzmIVo-DWpKtCRM.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-BvonXwFX-_Wp-_4ph.js`),[])}),!0);a.registerExtension({id:R.name,name:z.EXT_PYTHONRUNTIME_NAME,description:z.EXT_PYTHONRUNTIME_DESC,loader:()=>Promise.all([f(()=>import(`./python-runtime-extension-DzoW5u4P-zRobqfJi.js`),__vite__mapDeps([40,1,2,3,4,23,24,41,42,43,44,45])),f(()=>import(`./commands-BlvzPQl_-o-ousb9i.js`),__vite__mapDeps([46,1,2,3,4,43]))]),icon:`docks python`,dependencies:[`@eclipse-docks/extension-terminal`,`@eclipse-docks/extension-monaco-editor`]});var B={name:`@eclipse-docks/extension-rag-system`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-in-browser-ml":`*`,"@langchain/core":`^1.0.0`,"@langchain/textsplitters":`^1.0.0`,"pdfjs-dist":`^4.0.0`,rxdb:`^17.1.0`,rxjs:`^7.8.2`,"@eclipse-docks/extension-ai-system":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Retrieval-Augmented Generation system for document indexing, search and retrieval`},V=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-DEf5vTM5-dD9Zfg5D.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-DfGXSQtF-CEpSZl7e.js`),[])}),!0);a.registerExtension({id:B.name,name:V.EXT_RAG_SYSTEM_NAME,description:V.EXT_RAG_SYSTEM_DESC,loader:()=>f(()=>import(`./rag-system-extension-BH54yHNG-CNOR-lyQ.js`),__vite__mapDeps([47,48,1,2,3,4,33,7,8,9,10,11,12,14])),icon:`database`,experimental:!0,dependencies:[`@eclipse-docks/extension-ai-system`,`@eclipse-docks/extension-in-browser-ml`]});var H={name:`@eclipse-docks/extension-settings-tree`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Tree-based editor for settings with in-place editing`},U=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-MAI40-2a-DayW3Txg.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-CgZyGWgI-Do8HnAF3.js`),[])}),!0);a.registerExtension({id:H.name,name:U.EXT_SETTINGS_TREE_NAME,description:U.EXT_SETTINGS_TREE_DESC,loader:()=>f(()=>import(`./settings-tree-extension-4GNEML-J-D0e8awsf.js`),__vite__mapDeps([49,3,2,4,1])),icon:`sitemap`});var de={name:`@eclipse-docks/extension-terminal`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@xterm/addon-fit":`^0.10.0`,"@xterm/xterm":`^5.5.0`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`VS Code-style terminal panel with pluggable profiles.`},W=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-Me1VlPqA-V_XboAhg.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-D9LqFpVY-Dy8rWQCa.js`),[])}),!0);a.registerExtension({id:de.name,name:W.EXT_TERMINAL_NAME,description:W.EXT_TERMINAL_DESC,loader:()=>f(()=>import(`./terminal-extension-aNlFJF4o-jOyQNhBi.js`),__vite__mapDeps([50,2,3,4,1,42])),icon:`terminal`});var fe={name:`@eclipse-docks/extension-unkernel`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./vite":{types:`./dist/vite.d.ts`,import:`./dist/vite.js`}},eclipseDocks:{autoVitePlugin:!0},files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-terminal":`*`,unkernel:`0.3.0-261130-3ef745b`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Boot Alpine or Debian with unkernel and attach a terminal.`},G=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-gPYtpSCG-CgpR4IPe.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-B4khtkDG-C_DcWy-E.js`),[])}),!0);a.registerExtension({id:fe.name,name:G.EXT_UNKERNEL_NAME,description:G.EXT_UNKERNEL_DESC,loader:()=>f(()=>import(`./unkernel-extension-CnNSO8-H-DGI0AZUG.js`),__vite__mapDeps([51,1,2,3,4,41,42,52])),icon:`server`,dependencies:[`@eclipse-docks/extension-terminal`]});var pe={name:`@eclipse-docks/extension-utils`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-python-runtime":`*`,jszip:`^3.10.1`},devDependencies:{"fake-indexeddb":`^6.2.5`,jsdom:`^25.0.0`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.0.18`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Utility commands such as wget, unzip and certificate tools.`},K=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-LEokgYgx-DuB9kF_7.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-zRkQpiyW-CeC-oHR3.js`),[])}),!0);a.registerExtension({id:pe.name,name:K.EXT_UTILS_NAME,description:K.EXT_UTILS_DESC,loader:()=>f(()=>import(`./commands-DuR-KbZV-CSpGjfa7.js`),__vite__mapDeps([53,2,1,3,4,43,44,54])),icon:`toolbox`,dependencies:[`@eclipse-docks/extension-python-runtime`]});var me={name:`@eclipse-docks/extension-webdav`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Connect to WebDAV servers (Nextcloud, ownCloud) as workspace folders for cloud storage integration`},q=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-DSBmWSEU-C_2umDbV.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-CIWP6zUt-TFZwxgT_.js`),[])}),!0);a.registerExtension({id:me.name,name:q.EXT_WEBDAV_NAME,description:q.EXT_WEBDAV_DESC,loader:()=>f(()=>import(`./webdav-extension-5J0n9dKV-Cuk0wkek.js`),__vite__mapDeps([55,1,2,3,4])),icon:`cloud`,experimental:!0});var he={name:`@eclipse-docks/extension-webllm`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-ai-system":`*`,"@mlc-ai/web-llm":`^0.2.88`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-Browser LLM inference`},J=await e(Object.assign({"./i18n.de.json":()=>f(()=>import(`./i18n.de-DPAL_5jq-ClB76AjH.js`),[]),"./i18n.en.json":()=>f(()=>import(`./i18n.en-_AJTZoW_-C26KCfRj.js`),[])}),!0);a.registerExtension({id:he.name,name:J.EXT_WEBLLM_NAME,description:J.EXT_WEBLLM_DESC,loader:()=>f(()=>import(`./webllmservice-B3ZO-2kE-B4gddAom.js`),__vite__mapDeps([56,1,2,3,4,7,8,9,10,11,12,14])),icon:`robot`,experimental:!0,dependencies:[`@eclipse-docks/extension-ai-system`]}),a.registerExtension({id:{name:`@eclipse-docks/extension-webmcp`,version:`0.8.26`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Exposes app commands as WebMCP tools for browser agents and MCP clients`}.name,name:`WebMCP`,description:`Exposes app commands as WebMCP tools for browser agents and MCP clients`,loader:()=>f(()=>import(`./webmcp-extension-CqvPQHIc-Dpx0U5Nf.js`),__vite__mapDeps([57,1,2,3,4])),icon:`plug`,experimental:!0});var ge=`<p><strong>Copyright © Eclipse Foundation AISBL. All Rights Reserved.</strong></p>
<ul>
<li><a href="https://www.eclipse.org/" target="_blank" rel="noopener noreferrer">Eclipse Foundation</a></li>
<li><a href="https://www.eclipse.org/legal/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
<li><a href="https://www.eclipse.org/legal/terms-of-use/" target="_blank" rel="noopener noreferrer">Website Terms of Use</a></li>
<li><a href="https://www.eclipse.org/legal/compliance/" target="_blank" rel="noopener noreferrer">Compliance</a></li>
<li><a href="https://www.eclipse.org/legal/" target="_blank" rel="noopener noreferrer">Legal</a></li>
</ul>`;function _e(){t(`Eclipse legal`,ge,!0)}s.registerContribution(l,{label:`Eclipse legal`,slot:`end`,component:()=>m`
      <wa-button
        appearance="plain"
        variant="brand"
        size="s"
        title="Eclipse Foundation legal information"
        @click=${_e}
      >
        Eclipse legal
      </wa-button>
    `});var ve=3,ye=5,be=[{title:`Standup`,time:`Today 9:00`,location:`Room A`},{title:`Sprint planning`,time:`Tomorrow 14:00`,location:`Room B`},{title:`Design review`,time:`Wed 10:00`,location:`Call`}],Y=class extends h{static{this.styles=u`
        :host {
            display: block;
            padding: var(--wa-space-l);
            height: 100%;
            box-sizing: border-box;
        }
        .overview {
            display: grid;
            gap: var(--wa-space-l);
            max-width: 800px;
        }
        .card-header {
            display: flex;
            align-items: center;
            gap: var(--wa-space-s);
            font-weight: 600;
        }
        .stats {
            display: flex;
            gap: var(--wa-space-xl);
            margin-top: var(--wa-space-s);
        }
        .stat {
            display: flex;
            flex-direction: column;
            gap: var(--wa-space-2xs);
        }
        .stat-value {
            font-size: 1.5rem;
            font-weight: 600;
            color: var(--wa-color-brand-fill);
        }
        .stat-label {
            font-size: var(--wa-font-size-s);
            color: var(--wa-color-text-quiet);
        }
        .meeting-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        .meeting-item {
            display: flex;
            flex-direction: column;
            gap: var(--wa-space-2xs);
            padding: var(--wa-space-m) 0;
            border-bottom: 1px solid var(--wa-color-neutral-border-subtle);
        }
        .meeting-item:last-child {
            border-bottom: none;
        }
        .meeting-title {
            font-weight: 500;
        }
        .meeting-meta {
            font-size: var(--wa-font-size-s);
            color: var(--wa-color-text-quiet);
        }
    `}render(){return m`
            <div class="overview">
                <wa-card>
                    <div slot="header" class="card-header">
                        <wa-icon name="list-check"></wa-icon>
                        Tasks
                    </div>
                    <div class="stats">
                        <div class="stat">
                            <span class="stat-value">${ye}</span>
                            <span class="stat-label">Open</span>
                        </div>
                        <div class="stat">
                            <span class="stat-value">${ve}</span>
                            <span class="stat-label">Done</span>
                        </div>
                    </div>
                </wa-card>
                <wa-card>
                    <div slot="header" class="card-header">
                        <wa-icon name="calendar-days"></wa-icon>
                        Next meetings
                    </div>
                    <ul class="meeting-list">
                        ${be.map(e=>m`
                                <li class="meeting-item">
                                    <span class="meeting-title">${e.title}</span>
                                    <span class="meeting-meta">${e.time} · ${e.location}</span>
                                </li>
                            `)}
                    </ul>
                </wa-card>
            </div>
        `}};Y=o([d(`docks-dashboard-welcome`)],Y);var xe=[{id:`1`,title:`Review pull request #142`,done:!1,due:`Today`},{id:`2`,title:`Update documentation`,done:!0},{id:`3`,title:`Fix login redirect bug`,done:!1,due:`Tomorrow`},{id:`4`,title:`Prepare sprint demo`,done:!1,due:`Fri`},{id:`5`,title:`Sync with design team`,done:!0}],X=class extends h{constructor(...e){super(...e),this.tasks=[...xe]}static{this.styles=u`
        :host {
            display: block;
            padding: var(--wa-space-l);
            height: 100%;
            box-sizing: border-box;
        }
        .taslist {
            list-style: none;
            padding: 0;
            margin: 0;
            max-width: 600px;
        }
        .tasitem {
            display: flex;
            align-items: center;
            gap: var(--wa-space-m);
            padding: var(--wa-space-m) 0;
            border-bottom: 1px solid var(--wa-color-neutral-border-subtle);
        }
        .tasitem:last-child {
            border-bottom: none;
        }
        .tasitem.done .tastitle {
            text-decoration: line-through;
            color: var(--wa-color-text-quiet);
        }
        .tastitle {
            flex: 1;
        }
        .tasdue {
            font-size: var(--wa-font-size-s);
            color: var(--wa-color-text-quiet);
        }
    `}toggleTask(e){this.tasks=this.tasks.map(t=>t.id===e?{...t,done:!t.done}:t)}render(){return m`
            <ul class="taslist">
                ${this.tasks.map(e=>m`
                        <li class="tasitem ${e.done?`done`:``}">
                            <wa-checkbox
                                ?checked=${e.done}
                                @change=${()=>this.toggleTask(e.id)}
                                aria-label="${e.title}"
                            ></wa-checkbox>
                            <span class="tastitle">${e.title}</span>
                            ${e.due?m`<span class="tasdue">${e.due}</span>`:``}
                        </li>
                    `)}
            </ul>
        `}};o([p()],X.prototype,`tasks`,void 0),X=o([d(`docks-dashboard-my-tasks`)],X);var Z=[{title:`Standup`,start:`9:00`,end:`9:15`,day:`Mon`,location:`Room A`},{title:`Sprint planning`,start:`14:00`,end:`15:30`,day:`Tue`,location:`Room B`},{title:`Design review`,start:`10:00`,end:`11:00`,day:`Wed`,location:`Call`},{title:`1:1 with manager`,start:`16:00`,end:`16:30`,day:`Thu`,location:`Room C`},{title:`Retrospective`,start:`11:00`,end:`12:00`,day:`Fri`,location:`Room A`}],Q=class extends h{static{this.styles=u`
        :host {
            display: block;
            padding: var(--wa-space-l);
            height: 100%;
            box-sizing: border-box;
        }
        .calendar-section {
            max-width: 700px;
        }
        .weeheader {
            display: grid;
            grid-template-columns: 3rem repeat(5, 1fr);
            gap: var(--wa-space-s);
            padding: var(--wa-space-s) 0;
            font-size: var(--wa-font-size-s);
            font-weight: 600;
            color: var(--wa-color-text-quiet);
            border-bottom: 1px solid var(--wa-color-neutral-border-subtle);
        }
        .day-col {
            text-align: center;
        }
        .meetings-grid {
            display: grid;
            grid-template-columns: 3rem repeat(5, 1fr);
            gap: var(--wa-space-s);
            margin-top: var(--wa-space-m);
        }
        .time-slot {
            font-size: var(--wa-font-size-s);
            color: var(--wa-color-text-quiet);
            padding-top: var(--wa-space-2xs);
        }
        .day-cell {
            min-height: 80px;
            padding: var(--wa-space-s);
            border-radius: var(--wa-radius-m);
            background: var(--wa-color-neutral-fill-subtle);
        }
        .meeting-card {
            padding: var(--wa-space-s);
            margin-bottom: var(--wa-space-xs);
            border-radius: var(--wa-radius-s);
            background: var(--wa-color-brand-fill);
            color: var(--wa-color-neutral-fill);
            font-size: var(--wa-font-size-s);
        }
        .meeting-card .title {
            font-weight: 600;
        }
        .meeting-card .time {
            opacity: 0.9;
        }
        .meeting-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        .meeting-list li {
            padding: var(--wa-space-m);
            border-radius: var(--wa-radius-m);
            background: var(--wa-color-neutral-fill-subtle);
            margin-bottom: var(--wa-space-s);
        }
        .meeting-list .title {
            font-weight: 600;
        }
        .meeting-list .meta {
            font-size: var(--wa-font-size-s);
            color: var(--wa-color-text-quiet);
            margin-top: var(--wa-space-2xs);
        }
    `}render(){let e=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`];return m`
            <div class="calendar-section">
                <div class="weeheader">
                    <span></span>
                    ${e.map(e=>m`<span class="day-col">${e}</span>`)}
                </div>
                <div class="meetings-grid">
                    <div class="time-slot"></div>
                    ${e.map(e=>{let t=Z.filter(t=>t.day===e);return m`
                            <div class="day-cell">
                                ${t.map(e=>m`
                                        <div class="meeting-card">
                                            <div class="title">${e.title}</div>
                                            <div class="time">${e.start} – ${e.end}</div>
                                            <div class="time">${e.location}</div>
                                        </div>
                                    `)}
                            </div>
                        `})}
                </div>
                <h3 style="margin-top: var(--wa-space-xl); margin-bottom: var(--wa-space-m);">This week</h3>
                <ul class="meeting-list">
                    ${Z.map(e=>m`
                            <li>
                                <span class="title">${e.title}</span>
                                <div class="meta">${e.day} ${e.start} – ${e.end} · ${e.location}</div>
                            </li>
                        `)}
                </ul>
            </div>
        `}};Q=o([d(`docks-dashboard-meetings`)],Q),s.registerContribution(`dashboard-toolbar-top`,{label:`Dashboard`,slot:`start`,component:()=>m`
    <div
      style="padding: var(--wa-space-m); display: flex; justify-content: center; align-items: center; gap: var(--wa-space-s); min-width: 48px; min-height: 48px; box-sizing: border-box;"
    >
      <img src="/favicon.svg" width="40" height="40" alt="" />
      <i>My Dashboard</i>
    </div>
`});var $=class extends i{renderContent(){return m`<slot></slot>`}};$=o([d(`docks-view-wrapper`)],$);var Se=(e,t,n,r,i)=>({name:e,label:t,icon:n,closable:i??!1,toolbar:!1,component:e=>r()}),Ce=[[`dashboard-home`,`Overview`,`house`,()=>m`<docks-dashboard-welcome></docks-dashboard-welcome>`,!1],[`dashboard-tasks`,`My Tasks`,`list-check`,()=>m`<docks-dashboard-my-tasks></docks-dashboard-my-tasks>`,!0],[`dashboard-meetings`,`Meetings`,`calendar-days`,()=>m`<docks-dashboard-meetings></docks-dashboard-meetings>`,!0]];for(let[e,t,n,r,i]of Ce)s.registerContribution(re,Se(e,t,n,r,i)),s.registerContribution(`dashboard-views`,{label:t,icon:n,showLabel:!0,command:`open_view_as_editor`,params:{name:e}});s.registerContribution(`dashboard-views-toolbar-bottom`,{label:`Profile`,icon:`user`,command:`open_user_profile`}),s.registerContribution(`dashboard-views-toolbar-bottom`,{label:`Settings`,icon:`docks settings`,command:`open_settings`}),s.registerContribution(te,{id:`dashboard`,name:`Dashboard`,label:`Dashboard`,icon:`table-cells`,component:()=>m`<style>
      .dashboard-shell {
        display: flex;
        flex-direction: column;
        height: 100vh;
        width: 100%;
        box-sizing: border-box;
        padding: var(--wa-space-m);
        gap: var(--wa-space-m);
      }

      .dashboard-main {
        flex: 1;
        min-height: 0;
      }

      .toolbar-top {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        border-radius: var(--wa-radius-l);
        padding: 0 var(--wa-space-m);
        min-height: 48px;
        background-color: var(--wa-color-neutral-fill-surface);
      }
    </style>

    <div class="dashboard-shell">
      <div class="toolbar-top">
        <docks-toolbar id="dashboard-toolbar-top"></docks-toolbar>
        <docks-toolbar id="dashboard-toolbar-top-center"></docks-toolbar>
        <docks-toolbar id=${ne}></docks-toolbar>
      </div>
      <docks-resizable-grid class="dashboard-main" orientation="horizontal" sizes="15%, 85%">
        <docks-toolbar id="dashboard-views" size="l" orientation="vertical"></docks-toolbar>
        <docks-tabs style="padding: 10px;" id=${ee}></docks-tabs>
      </docks-resizable-grid>
    </div>`,onShow(){requestAnimationFrame(()=>{c.execute(`open_view_as_editor`,{params:{name:`dashboard-home`}}).catch(()=>{})})}}),s.registerContribution(n,{label:`Eclipse Docks`,slot:`start`,component:()=>m`
    <div
      style="
        display: inline-flex;
        align-items: center;
        gap: var(--wa-space-s);
        padding: 0 var(--wa-space-s);
      "
    >
      <img
        src="/logo-loading.svg"
        alt="Eclipse Docks"
        style="display: block; height: 28px; width: auto;"
      />
    </div>
  `});var we=document.getElementById(`app-root`)??document.body;r.registerApp({name:`Eclipse Docks`,description:`Eclipse Docks demo app with default extensions.`,metadata:{github:{owner:`eclipse-docks`,repo:`core`}},releaseHistory:se,extensions:[`@eclipse-docks/extension-pwa`,`@eclipse-docks/extension-command-palette`,`@eclipse-docks/extension-terminal`,`@eclipse-docks/extension-unkernel`,`@eclipse-docks/extension-notebook`,`@eclipse-docks/extension-python-runtime`,`@eclipse-docks/extension-canvas`,`@eclipse-docks/extension-catalog`,`@eclipse-docks/extension-md-editor`,`@eclipse-docks/extension-plain-editor`,`@eclipse-docks/extension-media-viewer`,`@eclipse-docks/extension-settings-tree`,`@eclipse-docks/extension-memory-usage`,`@eclipse-docks/extension-ai-system`,`@eclipse-docks/extension-dataviewer`]},{autoStart:!0,hostConfig:!0,container:we});