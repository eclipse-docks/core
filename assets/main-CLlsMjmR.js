const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pwa-extension-BtIX2qIa-CdULl7Nq.js","assets/install-prompt-capture-99OiikJn-CKjbxl_q.js","assets/canvas-bridge-core.js-Cwj8y67L.js","assets/rolldown-runtime-COiEfhsA.js","assets/canvas-bridge-canvas.js-D2E74L6t.js","assets/canvas-bridge-canvas-DBq2RCBQ.css","assets/ai-extension-BJSZt5AE-wGsRAxFI.js","assets/runtime-DtSgoo4y-rwGNc3CG.js","assets/__vite-browser-external-wwA6K3d-.js","assets/json-schema-processors-Bq-4xIhH.js","assets/schemas-Oh2UUzec.js","assets/dist-B1RseoPS.js","assets/index.browser-BSctNGEV.js","assets/canvas-extension-CbuqfyS7.js","assets/api-DI3vgBms.js","assets/widget-CjEjX9fm.js","assets/monaco-widget-bVmeI1xu-BZMNkwrm.js","assets/editor.api-CNWwTKIL-DyaiU0Rs.js","assets/toggleHighContrast-C6eZQlZ6-BqfLVuv7.js","assets/register-DpmqeNTo-CzI4DorA.js","assets/api-qeEO-e4c.js","assets/loader-foHl1ikB.js","assets/cereusdb-extension-C8nmTxx1-uSikVp7O.js","assets/notebook-metadata-BPk0GaQ4-BqRqEkBW.js","assets/dist-s8Y4FE7z.js","assets/dist-P4t_fvZK.js","assets/command-palette-extension-BCULfBuG-C-HOlaA-.js","assets/dataviewer-extension-BDkkaMLT-DzDxLRNG.js","assets/duckdb-extension-BaFle-Ly-HR6ssT8R.js","assets/tslib.es6-DKyepyKb.js","assets/github-service-extension-Dw-so49J-BCLtPr7e.js","assets/howto-extension-3WfIl4Kd-58ak9DNA.js","assets/in-browser-ml-extension-2XACzFhp-Cex1y19I.js","assets/in-browser-ml-service-C4SgXbFO-CybP0SU6.js","assets/md-editor-extension-44hqy5jA-2B_B_M5Y.js","assets/media-viewer-extension-CyeKpd-x-DL46hsJV.js","assets/memory-usage-extension-CHlZNnDM-B6PERof-.js","assets/monaco-editor-extension-CDkyrlrZ-B9g4iHtv.js","assets/pglite-extension-BOuzcbkg-CRVoAnXC.js","assets/plain-editor-extension-CiLdUoCL-CCHCGZfS.js","assets/python-runtime-extension-wJAhbJJl-C4b9kOah.js","assets/pyservice-B2zNJ0p2-DeBKyhGx.js","assets/package-manager-BOFFZoEr-BPUzL2_M.js","assets/python-terminal-backend-DTLh7S34-Co5ZETHV.js","assets/js-terminal-backend-GbrxRfw_-Bu5LZFF_.js","assets/api-BMK6imsQ.js","assets/commands-GSR36ZoO-C_nZJMX3.js","assets/rag-system-extension-LR_8R0Nr-YfC52TRE.js","assets/rag-service-CuAu2n70-DjF8MU1E.js","assets/settings-tree-extension-CxnCzJHE-DhJHn0dh.js","assets/terminal-extension-D5RTSq0q-CmFUj4GS.js","assets/unkernel-extension-BCNlpDea-C7Zdkvnt.js","assets/core-BOScTadY.js","assets/commands-BO6ghLGi-BtXm1H_U.js","assets/api-DyQOGH0--B_8zoxD7.js","assets/webdav-extension-e5gDIAr0-DaqDodb-.js","assets/webllmservice-BQIdawtv-D0nCOsGY.js","assets/webmcp-extension-BB7FZnId-BlVcemlO.js"])))=>i.map(i=>d[i]);
import"./install-prompt-capture-99OiikJn-CKjbxl_q.js";import{C as e,L as t,M as n,O as r,_ as i,b as ee,d as te,j as a,mt as o,nt as s,tt as c,u as l,v as ne,w as u,x as d}from"./canvas-bridge-core.js-Cwj8y67L.js";import"./dist-s8Y4FE7z.js";import"./dist-P4t_fvZK.js";import{C as f,_ as re,b as p,w as m,y as h}from"./canvas-bridge-canvas.js-D2E74L6t.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var g={name:`@eclipse-docks/extension-pwa`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./vite":{types:`./dist/vite-pwa-plugin.d.ts`,import:`./dist/vite-pwa-plugin.js`},"./sw":{import:`./src/sw.ts`}},dependencies:{"@eclipse-docks/core":`*`,"vite-plugin-pwa":`^1.2.0`},devDependencies:{rolldown:`1.0.0-rc.15`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`,`src/sw.ts`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Service worker update indicator on the main toolbar and install prompt in the center toolbar when the browser supports them.`},_=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-D-zt_Lgx-BEopteU1.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en--tnErsaU-DndjAb8N.js`),[])}),!0);r.registerExtension({id:g.name,name:_.EXT_PWA_NAME,description:_.EXT_PWA_DESC,loader:()=>t(()=>import(`./pwa-extension-BtIX2qIa-CdULl7Nq.js`),__vite__mapDeps([0,1,2,3,4,5])),icon:`download`});var ie={name:`@eclipse-docks/extension-ai-system`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./vite":{types:`./dist/vite-strands-plugin.d.ts`,import:`./dist/vite-strands-plugin.js`}},eclipseDocks:{autoVitePlugin:!0},dependencies:{"@eclipse-docks/core":`*`,"@modelcontextprotocol/client":`^2.4.0`,"@opencode-ai/models":`^0.0.122`,"@opentelemetry/api":`^1.10.0`,"@strands-agents/sdk":`^1.27.0`,openai:`^6.49.0`,zod:`^4.6.7`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`,test:`vitest run`,"test:watch":`vitest`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`AI assistants, chat, and tool execution`},v=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-Vo2ZADH2-CZkLoWqb.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-BqD1sehL-DDPq8VKW.js`),[])}),!0);r.registerExtension({id:ie.name,name:v.EXT_AI_NAME,description:v.EXT_AI_DESC,loader:()=>t(()=>import(`./ai-extension-BJSZt5AE-wGsRAxFI.js`),__vite__mapDeps([6,7,3,2,4,5,8,9,10,11,12])),icon:`robot`});var y={name:`@eclipse-docks/extension-canvas`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./contribution":{types:`./dist/contribution.d.ts`,import:`./dist/contribution.js`}},files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-ai-system":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-monaco-editor":`*`,"modern-screenshot":`^4.7.0`},devDependencies:{jsdom:`^25.0.0`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Compile and open workspace canvas.js views, and list canvases registered by extensions`},b=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-zEYcREgF.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-frJHTQsX.js`),[])}),!0);r.registerExtension({id:y.name,name:b.EXT_CANVAS_NAME,description:b.EXT_CANVAS_DESC,loader:()=>t(()=>import(`./canvas-extension-CbuqfyS7.js`),__vite__mapDeps([13,2,3,4,5,14,7,8,9,10,11,12,15,16,17,18,19,20])),icon:`table-columns`,dependencies:[`@eclipse-docks/extension-monaco-editor`]}),r.registerExtension({id:`@eclipse-docks/extension-catalog`,name:`Catalog`,description:`Browse and checkout resources from a catalog`,loader:()=>t(()=>import(`./loader-foHl1ikB.js`),__vite__mapDeps([21,2,3,4,5])),icon:`book`}),r.registerExtension({id:{name:`@eclipse-docks/extension-cereusdb`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@cereusdb/full":`^0.3.0`,"@cereusdb/global":`^0.3.0`,"@cereusdb/minimal":`^0.3.0`,"@cereusdb/standard":`^0.3.0`,"@eclipse-docks/core":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-sqleditor":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},eclipseDocks:{viteOptimizeDepsExclude:[`@cereusdb/full`,`@cereusdb/global`,`@cereusdb/minimal`,`@cereusdb/standard`]},license:`EPL-2.0`,description:`Spatial SQL in the browser (SedonaDB / Apache DataFusion)`}.name,name:`CereusDB`,description:`Spatial SQL in the browser (SedonaDB / Apache DataFusion)`,loader:()=>t(()=>import(`./cereusdb-extension-C8nmTxx1-uSikVp7O.js`),__vite__mapDeps([22,2,3,4,5,23,24,25,14])),icon:`database`,dependencies:[`@eclipse-docks/extension-sqleditor`],experimental:!0});var x={name:`@eclipse-docks/extension-command-palette`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`VS Code-style command palette at the top center for quick command execution (Ctrl+Shift+P)`},S=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-3pcQZQuW-DC7PTIzN.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-BN3oiv3q-D-p4Cp5D.js`),[])}),!0);r.registerExtension({id:x.name,name:S.EXT_COMMANDPALETTE_NAME,description:S.EXT_COMMANDPALETTE_DESC,loader:()=>t(()=>import(`./command-palette-extension-BCULfBuG-C-HOlaA-.js`),__vite__mapDeps([26,2,3,4,5])),icon:`terminal`}),r.registerExtension({id:{name:`@eclipse-docks/extension-dataviewer`,version:`0.8.21`,repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./table":{types:`./dist/docks-data-table.d.ts`,import:`./dist/table.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`,papaparse:`^5.5.3`},devDependencies:{"@types/papaparse":`^5.5.2`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},license:`EPL-2.0`,description:`Tabular data views, persistence, and CSV/TSV/DuckDB integration`}.name,name:`Data Viewer`,description:`Tabular data views, persistence, and CSV/TSV/DuckDB integration`,loader:()=>t(()=>import(`./dataviewer-extension-BDkkaMLT-DzDxLRNG.js`),__vite__mapDeps([27,3,4,5,2])),icon:`table`});var C={name:`@eclipse-docks/extension-duckdb`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@duckdb/duckdb-wasm":`^1.33.1-dev65.0`,"@eclipse-docks/core":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-sqleditor":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-browser SQL engine (DuckDB-WASM) for advanced queries, analytics, and Parquet/CSV/JSON.`},w=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-BCegWqn4-BtiK99I6.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-D3eQa_X2-BzeUtJne.js`),[])}),!0);r.registerExtension({id:C.name,name:w.EXT_DUCKDB_NAME,description:w.EXT_DUCKDB_DESC,loader:()=>t(()=>import(`./duckdb-extension-BaFle-Ly-HR6ssT8R.js`),__vite__mapDeps([28,2,3,4,5,23,24,14,29])),icon:`database`,dependencies:[`@eclipse-docks/extension-sqleditor`],experimental:!0});var ae={name:`@eclipse-docks/extension-github-service`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`GitHub API integration for releases and repository information`},oe=`https://api.github.com`;function se(){let e=u.getCurrentApp();if(e?.metadata?.github){let t=e.metadata.github;if(t.owner&&t.repo)return{owner:t.owner,repo:t.repo}}throw Error(`GitHub repository not configured. Specify metadata.github in AppDefinition.`)}async function ce(e=100){try{let t=se(),n=await fetch(`${oe}/repos/${t.owner}/${t.repo}/releases?per_page=${e}`);return n.ok?await n.json():[]}catch(e){return console.error(`Failed to fetch releases:`,e),[]}}var T=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-B6laHODJ-DjjBiGZb.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-CiMKfT0t-DYu30JZ_.js`),[])}),!0);r.registerExtension({id:ae.name,name:T.EXT_GITHUB_SERVICE_NAME,description:T.EXT_GITHUB_SERVICE_DESC,loader:()=>t(()=>import(`./github-service-extension-Dw-so49J-BCLtPr7e.js`),__vite__mapDeps([30,2,3,4,5])),icon:`code-branch`});var le={name:`@eclipse-docks/extension-howto-system`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-ai-system":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Step-by-step workflow system with pre and post condition checks`},E=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-CmqGh2TT-In-qgUr7.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-DoB47dTB-B0htSNfJ.js`),[])}),!0);r.registerExtension({id:le.name,name:E.EXT_HOWTO_NAME,description:E.EXT_HOWTO_DESC,loader:()=>t(()=>import(`./howto-extension-3WfIl4Kd-58ak9DNA.js`),__vite__mapDeps([31,2,3,4,5,20,7,8,9,10,11,12])),icon:`list-check`,experimental:!0,dependencies:[`@eclipse-docks/extension-ai-system`]});var ue={name:`@eclipse-docks/extension-in-browser-ml`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`,"@huggingface/transformers":`^4.3.0`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-browser machine learning service using transformers.js for specialized tasks (zero-shot classification, embeddings, etc.)`},D=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-BrDbcc0f-5_86IHUA.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-QSwHNKac-BzN3Lioj.js`),[])}),!0);r.registerExtension({id:ue.name,name:D.EXT_IN_BROWSER_ML_NAME,description:D.EXT_IN_BROWSER_ML_DESC,loader:()=>t(()=>import(`./in-browser-ml-extension-2XACzFhp-Cex1y19I.js`),__vite__mapDeps([32,33,2,3,4,5])),icon:`brain`,experimental:!0});var de={name:`@eclipse-docks/extension-md-editor`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-monaco-editor":`*`,marked:`^12.0.0 || ^16.4.1`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`View, edit, and render Markdown (.md) files`},O=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-VyMRaIn0-rRMODa6V.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-u9neSoxT-DkLVn6-h.js`),[])}),!0);r.registerExtension({id:de.name,name:O.EXT_MDEDITOR_NAME,description:O.EXT_MDEDITOR_DESC,loader:()=>t(()=>import(`./md-editor-extension-44hqy5jA-2B_B_M5Y.js`),__vite__mapDeps([34,2,3,4,5,15,16,17,18,19])),icon:`book`});var k={name:`@eclipse-docks/extension-media-viewer`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`View PDF, image, and HTML files in the browser`},A=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-DSZNQ8Tz-BimV_k60.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-BLZtHshb-Nzn1Ohvv.js`),[])}),!0);r.registerExtension({id:k.name,name:A.EXT_MEDIAVIEWER_NAME,description:A.EXT_MEDIAVIEWER_DESC,loader:()=>t(()=>import(`./media-viewer-extension-CyeKpd-x-DL46hsJV.js`),__vite__mapDeps([35,2,3,4,5])),icon:`image`});var j={name:`@eclipse-docks/extension-memory-usage`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Displays JavaScript heap memory usage in the bottom toolbar`},M=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-DZy4z3bG-BZ7sKyv7.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-M5FIrhI--3GHUBbWp.js`),[])}),!0);r.registerExtension({id:j.name,name:M.EXT_MEMORYUSAGE_NAME,description:M.EXT_MEMORYUSAGE_DESC,loader:()=>t(()=>import(`./memory-usage-extension-CHlZNnDM-B6PERof-.js`),__vite__mapDeps([36,2,3,4,5])),icon:`microchip`});var N={name:`@eclipse-docks/extension-monaco-editor`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./widget":{types:`./dist/monaco-widget.d.ts`,import:`./dist/widget.js`}},dependencies:{"@eclipse-docks/core":`*`,"monaco-editor":`0.57.0`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Code editor with syntax highlighting, code completion, and Python execution support`},P=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-CFXO3z18-DIkbKPLK.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-uxUMNxmv-5MVmV8G8.js`),[])}),!0);r.registerExtension({id:N.name,name:P.EXT_MONACO_NAME,description:P.EXT_MONACO_DESC,loader:()=>t(()=>import(`./monaco-editor-extension-CDkyrlrZ-B9g4iHtv.js`),__vite__mapDeps([37,2,3,4,5])),icon:`file-pen`}),r.registerExtension({id:{name:`@eclipse-docks/extension-pglite`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-catalog":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-sqleditor":`*`,"@electric-sql/pglite":`^0.5.0`,"@electric-sql/pglite-age":`^0.0.9`,"@electric-sql/pglite-pg_hashids":`^0.0.9`,"@electric-sql/pglite-pg_ivm":`^0.0.9`,"@electric-sql/pglite-pg_textsearch":`^0.0.10`,"@electric-sql/pglite-pg_uuidv7":`^0.0.9`,"@electric-sql/pglite-pgmq":`^0.0.6`,"@electric-sql/pglite-pgtap":`^0.0.9`,"@electric-sql/pglite-pgvector":`^0.0.9`,"@electric-sql/pglite-postgis":`^0.2.8`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-browser PostgreSQL via PGlite`}.name,name:`PGlite`,description:`In-browser PostgreSQL via PGlite`,loader:()=>t(()=>import(`./pglite-extension-BOuzcbkg-CRVoAnXC.js`),__vite__mapDeps([38,2,3,4,5,23,24,14])),icon:`database`,dependencies:[`@eclipse-docks/extension-sqleditor`],experimental:!0});var F={name:`@eclipse-docks/extension-plain-editor`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./widgets":{types:`./dist/widgets.d.ts`,import:`./dist/widgets.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Default lightweight text and hex editor for workspace files`},I=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-C_Eq6u85-aRiAceGJ.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-DUNBV4x6-Cn-XejRY.js`),[])}),!0);r.registerExtension({id:F.name,name:I.EXT_PLAIN_NAME,description:I.EXT_PLAIN_DESC,loader:()=>t(()=>import(`./plain-editor-extension-CiLdUoCL-CCHCGZfS.js`),__vite__mapDeps([39,2,3,4,5])),icon:`file-lines`});var L={name:`@eclipse-docks/extension-python-runtime`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-monaco-editor":`*`,"@eclipse-docks/extension-notebook":`*`,"@eclipse-docks/extension-terminal":`*`,pyodide:`^314.0.7`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Pyodide runtime, Python package management, and Run Python Script command`},R=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-Cc9EJ0Pc-DWpKtCRM.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-D5xJTTH9-_Wp-_4ph.js`),[])}),!0);r.registerExtension({id:L.name,name:R.EXT_PYTHONRUNTIME_NAME,description:R.EXT_PYTHONRUNTIME_DESC,loader:()=>Promise.all([t(()=>import(`./python-runtime-extension-wJAhbJJl-C4b9kOah.js`),__vite__mapDeps([40,41,2,3,4,5,42,23,43,44,45,24])),t(()=>import(`./commands-GSR36ZoO-C_nZJMX3.js`),__vite__mapDeps([46,41,2,3,4,5]))]),icon:`docks python`,dependencies:[`@eclipse-docks/extension-terminal`,`@eclipse-docks/extension-monaco-editor`]});var z={name:`@eclipse-docks/extension-rag-system`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-in-browser-ml":`*`,"@langchain/core":`^1.0.0`,"@langchain/textsplitters":`^1.0.0`,"pdfjs-dist":`^4.0.0`,rxdb:`^17.1.0`,rxjs:`^7.8.2`,"@eclipse-docks/extension-ai-system":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Retrieval-Augmented Generation system for document indexing, search and retrieval`},B=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-CHuG8V64-dD9Zfg5D.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-BqyP08om-CEpSZl7e.js`),[])}),!0);r.registerExtension({id:z.name,name:B.EXT_RAG_SYSTEM_NAME,description:B.EXT_RAG_SYSTEM_DESC,loader:()=>t(()=>import(`./rag-system-extension-LR_8R0Nr-YfC52TRE.js`),__vite__mapDeps([47,48,2,3,4,5,7,8,9,10,11,12,33,20])),icon:`database`,experimental:!0,dependencies:[`@eclipse-docks/extension-ai-system`,`@eclipse-docks/extension-in-browser-ml`]});var V={name:`@eclipse-docks/extension-settings-tree`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Tree-based editor for settings with in-place editing`},H=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-rQoeXBJa-DayW3Txg.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-CWvFl5iJ-Do8HnAF3.js`),[])}),!0);r.registerExtension({id:V.name,name:H.EXT_SETTINGS_TREE_NAME,description:H.EXT_SETTINGS_TREE_DESC,loader:()=>t(()=>import(`./settings-tree-extension-CxnCzJHE-DhJHn0dh.js`),__vite__mapDeps([49,2,3,4,5])),icon:`sitemap`});var fe={name:`@eclipse-docks/extension-terminal`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`}},files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@xterm/addon-fit":`^0.10.0`,"@xterm/xterm":`^5.5.0`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`VS Code-style terminal panel with pluggable profiles.`},U=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-DvhOo_ef-V_XboAhg.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-D9OkpeEV-Dy8rWQCa.js`),[])}),!0);r.registerExtension({id:fe.name,name:U.EXT_TERMINAL_NAME,description:U.EXT_TERMINAL_DESC,loader:()=>t(()=>import(`./terminal-extension-D5RTSq0q-CmFUj4GS.js`),__vite__mapDeps([50,3,44,2,4,5])),icon:`terminal`});var pe={name:`@eclipse-docks/extension-unkernel`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`},"./api":{types:`./dist/api.d.ts`,import:`./dist/api.js`},"./vite":{types:`./dist/vite.d.ts`,import:`./dist/vite.js`}},eclipseDocks:{autoVitePlugin:!0},files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-terminal":`*`,unkernel:`0.3.0-261130-3ef745b`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.1.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Boot Alpine or Debian with unkernel and attach a terminal.`},W=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-YL16g0lk-DCZAatE1.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-CkUB5URH-GMFpxvqK.js`),[])}),!0);r.registerExtension({id:pe.name,name:W.EXT_UNKERNEL_NAME,description:W.EXT_UNKERNEL_DESC,loader:()=>t(()=>import(`./unkernel-extension-BCNlpDea-C7Zdkvnt.js`),__vite__mapDeps([51,2,3,4,5,52,44,45])),icon:`server`,dependencies:[`@eclipse-docks/extension-terminal`]});var G={name:`@eclipse-docks/extension-utils`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-python-runtime":`*`,jszip:`^3.10.1`},devDependencies:{"fake-indexeddb":`^6.2.5`,jsdom:`^25.0.0`,typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`,vitest:`^4.0.18`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Utility commands such as wget, unzip and certificate tools.`},K=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-Bhrmya2n-DuB9kF_7.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-CnKpeVri-CeC-oHR3.js`),[])}),!0);r.registerExtension({id:G.name,name:K.EXT_UTILS_NAME,description:K.EXT_UTILS_DESC,loader:()=>t(()=>import(`./commands-BO6ghLGi-BtXm1H_U.js`),__vite__mapDeps([53,3,2,4,5,41,42,54])),icon:`toolbox`,dependencies:[`@eclipse-docks/extension-python-runtime`]});var me={name:`@eclipse-docks/extension-webdav`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Connect to WebDAV servers (Nextcloud, ownCloud) as workspace folders for cloud storage integration`},q=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-CFNOOOT_-C_2umDbV.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-CgRQbNts-TFZwxgT_.js`),[])}),!0);r.registerExtension({id:me.name,name:q.EXT_WEBDAV_NAME,description:q.EXT_WEBDAV_DESC,loader:()=>t(()=>import(`./webdav-extension-e5gDIAr0-DaqDodb-.js`),__vite__mapDeps([55,2,3,4,5])),icon:`cloud`,experimental:!0});var he={name:`@eclipse-docks/extension-webllm`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,module:`./dist/index.js`,types:`./dist/index.d.ts`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},files:[`dist`],scripts:{build:`vite build`,"type-check":`tsc --noEmit`},dependencies:{"@eclipse-docks/core":`*`,"@eclipse-docks/extension-ai-system":`*`,"@mlc-ai/web-llm":`^0.2.88`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`In-Browser LLM inference`},J=await a(Object.assign({"./i18n.de.json":()=>t(()=>import(`./i18n.de-DF175pCo-ClB76AjH.js`),[]),"./i18n.en.json":()=>t(()=>import(`./i18n.en-CrolH67j-C26KCfRj.js`),[])}),!0);r.registerExtension({id:he.name,name:J.EXT_WEBLLM_NAME,description:J.EXT_WEBLLM_DESC,loader:()=>t(()=>import(`./webllmservice-BQIdawtv-D0nCOsGY.js`),__vite__mapDeps([56,2,3,4,5,7,8,9,10,11,12,20])),icon:`robot`,experimental:!0,dependencies:[`@eclipse-docks/extension-ai-system`]}),r.registerExtension({id:{name:`@eclipse-docks/extension-webmcp`,version:`0.8.21`,type:`module`,main:`./dist/index.js`,exports:{".":{types:`./dist/index.d.ts`,import:`./dist/index.js`}},dependencies:{"@eclipse-docks/core":`*`},devDependencies:{typescript:`^6.0.0`,vite:`^8.0.0`,"vite-plugin-dts":`^4.5.4`},module:`./dist/index.js`,types:`./dist/index.d.ts`,files:[`dist`],scripts:{build:`vite build`,test:`vitest run`},repository:{type:`git`,url:`https://github.com/eclipse-docks/core`},license:`EPL-2.0`,description:`Exposes app commands as WebMCP tools for browser agents and MCP clients`}.name,name:`WebMCP`,description:`Exposes app commands as WebMCP tools for browser agents and MCP clients`,loader:()=>t(()=>import(`./webmcp-extension-BB7FZnId-BlVcemlO.js`),__vite__mapDeps([57,2,3,4,5])),icon:`plug`,experimental:!0});var ge=`<p><strong>Copyright © Eclipse Foundation AISBL. All Rights Reserved.</strong></p>
<ul>
<li><a href="https://www.eclipse.org/" target="_blank" rel="noopener noreferrer">Eclipse Foundation</a></li>
<li><a href="https://www.eclipse.org/legal/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
<li><a href="https://www.eclipse.org/legal/terms-of-use/" target="_blank" rel="noopener noreferrer">Website Terms of Use</a></li>
<li><a href="https://www.eclipse.org/legal/compliance/" target="_blank" rel="noopener noreferrer">Compliance</a></li>
<li><a href="https://www.eclipse.org/legal/" target="_blank" rel="noopener noreferrer">Legal</a></li>
</ul>`;function _e(){n(`Eclipse legal`,ge,!0)}s.registerContribution(ee,{label:`Eclipse legal`,slot:`end`,component:()=>f`
      <wa-button
        appearance="plain"
        variant="brand"
        size="s"
        title="Eclipse Foundation legal information"
        @click=${_e}
      >
        Eclipse legal
      </wa-button>
    `});var ve=3,ye=5,be=[{title:`Standup`,time:`Today 9:00`,location:`Room A`},{title:`Sprint planning`,time:`Tomorrow 14:00`,location:`Room B`},{title:`Design review`,time:`Wed 10:00`,location:`Call`}],Y=class extends p{static{this.styles=m`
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
    `}render(){return f`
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
                        ${be.map(e=>f`
                                <li class="meeting-item">
                                    <span class="meeting-title">${e.title}</span>
                                    <span class="meeting-meta">${e.time} · ${e.location}</span>
                                </li>
                            `)}
                    </ul>
                </wa-card>
            </div>
        `}};Y=o([h(`docks-dashboard-welcome`)],Y);var xe=[{id:`1`,title:`Review pull request #142`,done:!1,due:`Today`},{id:`2`,title:`Update documentation`,done:!0},{id:`3`,title:`Fix login redirect bug`,done:!1,due:`Tomorrow`},{id:`4`,title:`Prepare sprint demo`,done:!1,due:`Fri`},{id:`5`,title:`Sync with design team`,done:!0}],X=class extends p{constructor(...e){super(...e),this.tasks=[...xe]}static{this.styles=m`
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
    `}toggleTask(e){this.tasks=this.tasks.map(t=>t.id===e?{...t,done:!t.done}:t)}render(){return f`
            <ul class="taslist">
                ${this.tasks.map(e=>f`
                        <li class="tasitem ${e.done?`done`:``}">
                            <wa-checkbox
                                ?checked=${e.done}
                                @change=${()=>this.toggleTask(e.id)}
                                aria-label="${e.title}"
                            ></wa-checkbox>
                            <span class="tastitle">${e.title}</span>
                            ${e.due?f`<span class="tasdue">${e.due}</span>`:``}
                        </li>
                    `)}
            </ul>
        `}};o([re()],X.prototype,`tasks`,void 0),X=o([h(`docks-dashboard-my-tasks`)],X);var Z=[{title:`Standup`,start:`9:00`,end:`9:15`,day:`Mon`,location:`Room A`},{title:`Sprint planning`,start:`14:00`,end:`15:30`,day:`Tue`,location:`Room B`},{title:`Design review`,start:`10:00`,end:`11:00`,day:`Wed`,location:`Call`},{title:`1:1 with manager`,start:`16:00`,end:`16:30`,day:`Thu`,location:`Room C`},{title:`Retrospective`,start:`11:00`,end:`12:00`,day:`Fri`,location:`Room A`}],Q=class extends p{static{this.styles=m`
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
    `}render(){let e=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`];return f`
            <div class="calendar-section">
                <div class="weeheader">
                    <span></span>
                    ${e.map(e=>f`<span class="day-col">${e}</span>`)}
                </div>
                <div class="meetings-grid">
                    <div class="time-slot"></div>
                    ${e.map(e=>{let t=Z.filter(t=>t.day===e);return f`
                            <div class="day-cell">
                                ${t.map(e=>f`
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
                    ${Z.map(e=>f`
                            <li>
                                <span class="title">${e.title}</span>
                                <div class="meta">${e.day} ${e.start} – ${e.end} · ${e.location}</div>
                            </li>
                        `)}
                </ul>
            </div>
        `}};Q=o([h(`docks-dashboard-meetings`)],Q),s.registerContribution(`dashboard-toolbar-top`,{label:`Dashboard`,slot:`start`,component:()=>f`
    <div
      style="padding: var(--wa-space-m); display: flex; justify-content: center; align-items: center; gap: var(--wa-space-s); min-width: 48px; min-height: 48px; box-sizing: border-box;"
    >
      <img src="/favicon.svg" width="40" height="40" alt="" />
      <i>My Dashboard</i>
    </div>
`});var $=class extends l{renderContent(){return f`<slot></slot>`}};$=o([h(`docks-view-wrapper`)],$);var Se=(e,t,n,r,i)=>({name:e,label:t,icon:n,closable:i??!1,toolbar:!1,component:e=>r()}),Ce=[[`dashboard-home`,`Overview`,`house`,()=>f`<docks-dashboard-welcome></docks-dashboard-welcome>`,!1],[`dashboard-tasks`,`My Tasks`,`list-check`,()=>f`<docks-dashboard-my-tasks></docks-dashboard-my-tasks>`,!0],[`dashboard-meetings`,`Meetings`,`calendar-days`,()=>f`<docks-dashboard-meetings></docks-dashboard-meetings>`,!0]];for(let[e,t,n,r,i]of Ce)s.registerContribution(ne,Se(e,t,n,r,i)),s.registerContribution(`dashboard-views`,{label:t,icon:n,showLabel:!0,command:`open_view_as_editor`,params:{name:e}});s.registerContribution(`dashboard-views-toolbar-bottom`,{label:`Profile`,icon:`user`,command:`open_user_profile`}),s.registerContribution(`dashboard-views-toolbar-bottom`,{label:`Settings`,icon:`docks settings`,command:`open_settings`}),s.registerContribution(i,{id:`dashboard`,name:`Dashboard`,label:`Dashboard`,icon:`table-cells`,component:()=>f`<style>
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
        <docks-toolbar id=${e}></docks-toolbar>
      </div>
      <docks-resizable-grid class="dashboard-main" orientation="horizontal" sizes="15%, 85%">
        <docks-toolbar id="dashboard-views" size="l" orientation="vertical"></docks-toolbar>
        <docks-tabs style="padding: 10px;" id=${te}></docks-tabs>
      </docks-resizable-grid>
    </div>`,onShow(){requestAnimationFrame(()=>{c.execute(`open_view_as_editor`,{params:{name:`dashboard-home`}}).catch(()=>{})})}}),s.registerContribution(d,{label:`Eclipse Docks`,slot:`start`,component:()=>f`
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
  `});var we=document.getElementById(`app-root`)??document.body;u.registerApp({name:`Eclipse Docks`,description:`Eclipse Docks demo app with default extensions.`,metadata:{github:{owner:`eclipse-docks`,repo:`core`}},releaseHistory:ce,extensions:[`@eclipse-docks/extension-pwa`,`@eclipse-docks/extension-command-palette`,`@eclipse-docks/extension-terminal`,`@eclipse-docks/extension-unkernel`,`@eclipse-docks/extension-notebook`,`@eclipse-docks/extension-python-runtime`,`@eclipse-docks/extension-canvas`,`@eclipse-docks/extension-catalog`,`@eclipse-docks/extension-md-editor`,`@eclipse-docks/extension-plain-editor`,`@eclipse-docks/extension-media-viewer`,`@eclipse-docks/extension-settings-tree`,`@eclipse-docks/extension-memory-usage`,`@eclipse-docks/extension-ai-system`,`@eclipse-docks/extension-dataviewer`]},{autoStart:!0,hostConfig:!0,container:we});