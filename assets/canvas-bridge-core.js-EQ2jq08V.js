import{n as e}from"./rolldown-runtime-9C0vUP4u.js";import{C as t,S as n,T as r,a as i,b as a,c as o,d as s,f as c,g as l,h as u,i as d,l as f,m as p,n as ee,o as m,p as h,r as g,s as te,u as _,v,w as y,x as ne,y as b}from"./canvas-bridge-canvas.js-c5nWQhiQ.js";var x=new class e{constructor(e){this.children=[],this.variables=e,this.proxy=new Proxy(e,this)}get(e,t){return e[t]||this.parent?.getProxy()[t]}set(e,t,n){e[t]=n}put(e,t){this.variables[e]=t}getProxy(){return this.proxy}createChild(t={}){let n=new e(t);return n.parent=this,this.children.push(n),n}getChildren(){return this.children}getParent(){return this.parent}destroy(){let e=this.parent?.children.indexOf(this);e!==void 0&&e>=0&&this.parent?.children.splice(e,1),this.parent=void 0}}({}),S=x.createChild({}),re={debug:0,info:1,warning:2,error:3},ie=`debug`,ae={log:console.log.bind(console),info:console.info.bind(console),warn:console.warn.bind(console),error:console.error.bind(console),debug:console.debug.bind(console)},oe=null,se=[];function ce(e){if(e===null)return`null`;if(e===void 0)return`undefined`;if(typeof e==`string`)return e;if(typeof e==`number`||typeof e==`boolean`)return String(e);if(e instanceof Error)return`${e.name}: ${e.message}`;try{return JSON.stringify(e)}catch{return String(e)}}var le=class{constructor(e){this.source=e}info(e,...t){let n=t.length===0?e:`${e} ${t.map(e=>ce(e)).join(` `)}`;this.log(n,`info`)}warning(e,...t){let n=t.length===0?e:`${e} ${t.map(e=>ce(e)).join(` `)}`;this.log(n,`warning`)}warn(e,...t){let n=t.length===0?e:`${e} ${t.map(e=>ce(e)).join(` `)}`;this.log(n,`warning`)}error(e,...t){let n=t.length===0?e:`${e} ${t.map(e=>ce(e)).join(` `)}`;this.log(n,`error`)}debug(e,...t){let n=t.length===0?e:`${e} ${t.map(e=>ce(e)).join(` `)}`;this.log(n,`debug`)}log(e,t){de(this.source,e,t)}};function ue(e){return re[e]>=re[ie]}function de(e,t,n){ue(n)&&(oe?oe(e,t,n):(se.push({source:e,message:t,level:n}),ae[n===`error`?`error`:n===`warning`?`warn`:n===`debug`?`debug`:`log`](`[${e}] ${t}`)))}function fe(){console.log=function(...e){ae.log.apply(console,e),de(`Console`,e.map(e=>ce(e)).join(` `),`info`)},console.info=function(...e){ae.info.apply(console,e),de(`Console`,e.map(e=>ce(e)).join(` `),`info`)},console.warn=function(...e){ae.warn.apply(console,e),de(`Console`,e.map(e=>ce(e)).join(` `),`warning`)},console.error=function(...e){ae.error.apply(console,e),de(`Console`,e.map(e=>ce(e)).join(` `),`error`)},console.debug=function(...e){ae.debug.apply(console,e),de(`Console`,e.map(e=>ce(e)).join(` `),`debug`)}}fe();function pe(e){for(oe=e;se.length>0;){let t=se.shift();t&&e(t.source,t.message,t.level)}}function me(){oe=null}function he(e){return new le(e)}function ge(e){ie=e}var C=he(`System`);x.put(`logger`,C);var _e=`eclipse-docks-persistence`,ve=`keyval`,ye=1,be=null;function w(){return be||=new Promise((e,t)=>{let n=indexedDB.open(_e,ye);n.onerror=()=>t(n.error),n.onsuccess=()=>e(n.result),n.onupgradeneeded=e=>{e.target.result.createObjectStore(ve)}})}var xe=new class{async persistObject(e,t){let n=await w();return new Promise((r,i)=>{let a=n.transaction(ve,`readwrite`).objectStore(ve),o=t==null?a.delete(e):a.put(t,e);o.onsuccess=()=>r(),o.onerror=()=>i(o.error)})}async getObject(e){let t=await w();return new Promise((n,r)=>{let i=t.transaction(ve,`readonly`).objectStore(ve).get(e);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error)})}};x.put(`persistenceService`,xe);var Se=Object.defineProperty,Ce=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)Se(n,r,{get:e[r],enumerable:!0});return t&1||Se(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};function T(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var we=he(`Toast`),Te=4e3,Ee=40,De=null,Oe=0,E=0,ke=[],D=m(0);function Ae(){return De||(De=document.createElement(`wa-toast`),De.placement=`bottom-end`,document.body.append(De)),De}function je(){Oe+=1;let e=!0;return()=>{e&&(e=!1,Oe=Math.max(0,Oe-1))}}function Me(){return ke.map(e=>({...e}))}function Ne(){return ke.reduce((e,t)=>(e[t.state]+=1,e),{pending:0,emitted:0})}function Pe(){ke.length&&(ke=[],D.set(++E))}function Fe(e,t,n){ke=[{id:++E,message:e,variant:t,state:n,at:Date.now()},...ke].slice(0,Ee),D.set(E)}var Ie=(e,t)=>{let n=Oe>0?`pending`:`emitted`;if(Fe(e,t,n),n===`pending`||typeof document>`u`||!document.body)return;let r=Ae();typeof r.create==`function`&&r.create(e,{variant:t,duration:Te}).catch(()=>void 0)},Le=e=>{we.info(e),Ie(e,`brand`)},O=e=>{we.error(e),Ie(e,`danger`)},Re=e=>{we.warn(e),Ie(e,`warning`)},ze=`.eclipse-docks/settings.json`,Be=`dialogSettings`,Ve=`events/settings/changed`;function He(e,t){if(t){for(let[n,r]of Object.entries(t))if(r&&typeof r==`object`){let t=e[n];t?.properties&&r.properties?He(t.properties,r.properties):e[n]={...r,properties:r.properties?{...r.properties}:void 0}}}}var k=new class{constructor(){this.mergedSchema={type:`object`,properties:{}}}async checkSettings(){this.appSettings||(this.appSettings=await xe.getObject(ze),this.appSettings||(this.appSettings={},await xe.persistObject(ze,this.appSettings)),f(Ve,this.appSettings))}registerSchema(e){let t=e.properties??(e.type===`object`?{}:void 0);t&&(this.mergedSchema.properties||(this.mergedSchema.properties={}),He(this.mergedSchema.properties,t))}getCategories(){let e=this.mergedSchema.properties;return e?Object.entries(e).filter(([,e])=>e&&typeof e==`object`).map(([e,t])=>({id:e,label:t.title??e,order:typeof t.order==`number`?t.order:0,schema:t})).sort((e,t)=>e.order-t.order):[]}getSchemaForCategory(e){return this.mergedSchema.properties?.[e]}getSchemaForSettingKey(e){let t=e.split(`.`).filter(Boolean);if(t.length===0)return this.mergedSchema;let n=this.mergedSchema;for(let e of t)if(n=n?.properties?.[e],!n)return;return n}traversePath(e,t,n){if(t.length===0)return null;let r=e,i=t.length-1;for(let e=0;e<i;e++){let i=t[e];if(r[i]===void 0){if(!n)return null;r[i]={}}if(r[i]===null||typeof r[i]!=`object`)return null;r=r[i]}return{parent:r,key:t[i]}}async getAt(e){await this.checkSettings();let t=e.split(`.`).filter(Boolean);if(t.length===0)return this.appSettings;let n=this.traversePath(this.appSettings,t,!1);if(n)return n.parent[n.key]}async setAt(e,t){await this.checkSettings();let n=e.split(`.`).filter(Boolean);if(n.length===0)return;let r=this.traversePath(this.appSettings,n,!0);r&&(r.parent[r.key]=t,await xe.persistObject(ze,this.appSettings),f(Ve,this.appSettings))}async get(e){return await this.checkSettings(),this.appSettings[e]}async set(e,t){await this.checkSettings(),this.appSettings[e]=t,await xe.persistObject(ze,this.appSettings),f(Ve,this.appSettings)}async getAll(){return await this.checkSettings(),this.appSettings}async setAll(e){this.appSettings=e,await xe.persistObject(ze,this.appSettings),f(Ve,this.appSettings)}async getDialogSetting(e){return await this.checkSettings(),(this.appSettings.dialogSettings||{})[e]}async setDialogSetting(e,t){await this.checkSettings();let n=this.appSettings.dialogSettings||{};n[e]=t,this.appSettings[Be]=n,await xe.persistObject(ze,this.appSettings),f(Ve,this.appSettings)}};x.put(`appSettings`,k);var Ue=new class{constructor(){this.globalNameRemaps=new Map,this.appNameRemaps=new Map}setGlobalNameRemap(e,t){this.globalNameRemaps.set(e,this.normalizeTargets(t))}resetForTesting(){this.globalNameRemaps.clear(),this.appNameRemaps.clear()}applyAppNameRemaps(e){if(this.appNameRemaps.clear(),e)for(let t of e)this.appNameRemaps.set(t.name,this.normalizeTargets(t.targets))}getEffectiveTargets(e,t){let n=t.name;if(!n)return[e];let r=this.appNameRemaps.get(n);if(r)return r.length>0?r:[];let i=this.globalNameRemaps.get(n);return i?i.length>0?i:[]:[e]}listNameRemaps(){let e={},t=new Set([...this.globalNameRemaps.keys(),...this.appNameRemaps.keys()]);for(let n of t)e[n]={appTargets:this.appNameRemaps.get(n),globalTargets:this.globalNameRemaps.get(n)};return e}normalizeTargets(e){let t=new Set,n=[];for(let r of e)r&&!t.has(r)&&(t.add(r),n.push(r));return n}};x.put(`contributionTargetMappingRegistry`,Ue);function We(e,t){let n=Array.isArray(t)?t:[t];Ue.setGlobalNameRemap(e,n)}function Ge(e){for(let[t,n]of Object.entries(e)){let e=Array.isArray(n)?n:[n];Ue.setGlobalNameRemap(t,e)}}function Ke(){return Ue.listNameRemaps()}var qe=`events/contributionregistry/contributionsChanged`;function Je(e,t){return e===void 0?t:typeof e==`boolean`?e:typeof e==`object`&&e&&`get`in e?e.get()===!0:typeof e==`function`?e()===!0:t}function Ye(e){let t=e.visible;return!t||t.get()!==!1}function Xe(e){return Je(e.disabled,!1)}function Ze(e){e.disabled instanceof Function&&(e.disabled=new o.Computed(e.disabled)),e.visible instanceof Function&&(e.visible=new o.Computed(e.visible))}var A=new class{constructor(){this.contributions=new Map}registerContribution(e,t){let n=this.getOrCreateSlot(e);Ze(t),n.push(t),f(qe,{target:e,contributions:n});let r=Ue.getEffectiveTargets(e,t);for(let t of r){if(t===e)continue;let n=this.getContributions(t);f(qe,{target:t,contributions:n})}}getContributions(e){let t=[];for(let[n,r]of this.contributions.entries()){let i=r;for(let r of i)Ue.getEffectiveTargets(n,r).includes(e)&&t.push(r)}return t.sort((e,t)=>(t.ranking??0)-(e.ranking??0)),t.length===0&&this.getOrCreateSlot(e),t}getOrCreateSlot(e){return this.contributions.has(e)||this.contributions.set(e,[]),this.contributions.get(e)}unregisterContribution(e,t){let n=this.contributions.get(e);if(!n)return;let r=n.filter(e=>e.name!==t);r.length!==n.length&&(this.contributions.set(e,r),f(qe,{target:e,contributions:this.getContributions(e)}))}};x.put(`contributionRegistry`,A);var Qe={},j=m(null),$e=m(null),et=m(null),tt=m(0),M=m(void 0),nt=m({name:``,timestamp:0}),rt=`events/commandregistry/commandRegistered`,N=`shell`;function it(e,t){return e?.tags?.includes(t)===!0}var at=class{constructor(e,t,n,r,i){this.id=e,this.name=t,this.description=n,this.parameters=r||[],this.output=i||[]}};function ot(e){if(e===void 0)return`undefined`;if(e===null)return`null`;if(typeof e==`string`)return e.length>300?`${e.slice(0,300)}…`:e;if(typeof e==`number`||typeof e==`boolean`)return String(e);try{let t=JSON.stringify(e);return t.length>300?`${t.slice(0,300)}…`:t}catch{return String(e)}}function st(e,t=0){if(t>4)return`…`;if(e==null)return e;if(typeof e==`string`)return e.length>120?`${e.slice(0,120)}… (${e.length} chars)`:e;if(typeof e!=`object`)return e;if(Array.isArray(e))return e.slice(0,10).map(e=>st(e,t+1));let n={};for(let[r,i]of Object.entries(e))n[r]=st(i,t+1);return n}function ct(e){if(!e)return``;try{let t=JSON.stringify(st(e));return t.length>500?`${t.slice(0,500)}…`:t}catch{return`[unserializable params]`}}var lt=class{async execute(e,t){return P.execute(e,t)}async undo(){}async redo(){}},ut=class{constructor(){this.commands={},this.handlers=new Map}registerHandler(e,t){this.handlers.has(e)||this.handlers.set(e,[]);let n=this.handlers.get(e);n.push(t),n.sort((e,t)=>(t.ranking??0)-(e.ranking??0))}getHandler(e){return this.handlers.get(e)}createExecutionContext(e){return{params:e||{},activePart:j.get(),activeEditor:$e.get()}}async execute(e,t={}){let n=this.getHandler(e);if(!n)throw C.debug(`[CommandRegistry] No handlers registered for command: ${e}`),Error(`No handlers registered for command: ${e}`);let r=this.getCommand(e),i=t.params?` params: ${ct(t.params)}`:``;C.debug(`[CommandRegistry] Executing command: ${e}${r?` (${r.name})`:``}${i}`);for(let r of n)if(r.canExecute===void 0||r.canExecute(t))try{let n=r.execute(t),i=await Promise.resolve(n);return C.debug(`[CommandRegistry] Command executed successfully: ${e} (result: ${ot(i)})`),i}catch(t){let n=t instanceof Error?t.message:String(t);throw C.error(`[CommandRegistry] Command execution failed: ${e} - ${n}`),t}C.error(`[CommandRegistry] No handler found to execute command: ${e}`)}createAndRegisterCommand(e,t,n,r,i){let a=new at(e,t,n,r);this.registerCommand(a),i&&this.registerHandler(e,i)}registerCommand(e){this.commands[e.id]=e,f(rt,e)}hasCommand(e){return e in this.commands}listCommands(e){return e?Object.values(this.commands).filter(t=>(P.getHandler(t.id)||[]).some(t=>t.canExecute===void 0||t.canExecute(e))).reduce((e,t)=>(e[t.id]=t,e),{}):this.commands}getCommand(e){return this.commands[e]}registerAll(e){let t=e.command.id;this.registerCommand(e.command),e.handler&&this.registerHandler(t,e.handler),e.contribution&&e.contribution.target&&A.registerContribution(e.contribution.target,{command:t,...e.contribution})}},P=new ut;x.put(`commandRegistry`,P);var F=e=>{P.registerAll(e)};function dt(e){return e?.length?` ${e.map(e=>{let t=e.type===`number`||e.type===`boolean`?`${e.name}:${e.type}`:e.name;return e.required?t:`[${t}]`}).join(` `)}`:``}function ft(){return Object.values(P.listCommands()).filter(e=>it(e,N)).sort((e,t)=>e.id.localeCompare(t.id))}function pt(){let e=ft().map(e=>e.id);return[`Run a shell line. && sequences commands, | passes the previous result as parameters, and & starts a command without waiting.`,`Positional arguments fill parameters in the order shown. name=value sets a parameter by name.`,`Double or single quotes protect spaces and && | & inside a value.`,`Multi-line or awkward text uses a heredoc parameter: name=<<'EOF' then body lines then EOF on its own line (example: touch path=a.js contents=<<'EOF').`,`A bare <<'EOF' fills the next positional parameter (example: touch a.js <<'EOF' sets contents).`,`Prefer a structured tool when one exists (for example canvas.apply_source for an open canvas).`,`Run --commands for each verb's parameters, grants, and description.`,e.length?`Commands: ${e.join(`, `)}.`:`Commands: (none registered).`].join(`
`)}function mt(e,t){let n=e.map(e=>{let t=e.grants?.length?e.grants.join(`, `):`w`;return`${e.id} (${t})${dt(e.parameters)}\n  ${e.description}`});return n.length?n.join(`
`):t}function ht(){return mt(ft(),`No shell commands registered.`)}function I(){return mt(Object.values(P.listCommands()).sort((e,t)=>e.id.localeCompare(t.id)),`No commands registered.`)}var gt=r`
    wa-tree-item::part(label) {
        flex: 1;
        min-width: 0;
    }
`,_t=(e,t)=>{let n=new o.subtle.Watcher(async()=>{try{await 0,t(e.get())}finally{n.watch(e)}});return n.watch(e),e.get(),()=>{n.unwatch(e)}};Object.defineProperty(ne.prototype,"model",{enumerable:!0,configurable:!0,writable:!0});var vt=te(ne),yt=class extends vt{constructor(...e){super(...e),this.signalCleanups=new Set,this.eventSubscriptions=new Set,this.releaseOnDisconnect=!0}static finalizeStyles(e){return[gt,...super.finalizeStyles(e)]}connectedCallback(){super.connectedCallback(),this.doBeforeUI()}disconnectedCallback(){this.releaseOnDisconnect&&this.doClose(),super.disconnectedCallback(),this.eventSubscriptions.forEach(e=>s(e)),this.eventSubscriptions.clear(),this.signalCleanups.forEach(e=>e()),this.signalCleanups.clear()}subscribe(e,t){let n=_(e,t.bind(this));this.eventSubscriptions.add(n)}showInfo(e){Le(e)}showError(e){O(e)}nobubble(e){return t=>{t.stopPropagation(),e.bind(this)(t)}}command(e,t={}){return()=>{this.executeCommand(e,t)}}async executeCommand(e,t){let n=P.createExecutionContext(t);await P.execute(e,n)}watch(e,t){let n=_t(e,t.bind(this));this.signalCleanups.add(n)}firstUpdated(e){super.firstUpdated(e),this.doInitUI()}updateIdle(){requestIdleCallback(()=>this.requestUpdate())}updateLater(){requestAnimationFrame(()=>this.requestUpdate())}doBeforeUI(){}doInitUI(){}doClose(){}withRefresh(e){e(),this.updateLater()}};function bt(e){let t=(e??``).trim();if(!t)return{name:``};let n=t.split(/\s+/);return n.length<=1?{name:t}:{name:n.pop(),library:n.join(` `)}}function L(e,t){let{name:r,library:i}=bt(e??``);return y`<wa-icon library=${i??n} name=${r} label=${t?.label??n} slot=${t?.slot??n}></wa-icon>`}var xt={x:100,y:100},St=240,Ct=140,wt=[`n`,`s`,`e`,`w`,`nw`,`se`,`sw`],Tt={n:`ns-resize`,s:`ns-resize`,e:`ew-resize`,w:`ew-resize`,sw:`nesw-resize`,nw:`nwse-resize`,se:`nwse-resize`};function Et(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.x==`number`&&typeof t.y==`number`}function Dt(e){if(!e||typeof e!=`object`)return!1;let t=e;return Number.isFinite(t.width)&&t.width>0&&Number.isFinite(t.height)&&t.height>0}function Ot(e,t,n,r,i){let a=e.x+e.width,o=e.y+e.height,s=Math.min(St,i.width),c=Math.min(Ct,i.height),l=e.width,u=e.height;t.includes(`e`)&&(l=e.width+n),t.includes(`w`)&&(l=e.width-n),t.includes(`s`)&&(u=e.height+r),t.includes(`n`)&&(u=e.height-r),l=Math.max(s,l),u=Math.max(c,u);let d=t.includes(`w`)?a-l:e.x,f=t.includes(`n`)?o-u:e.y;return d<0&&(l+=d,d=0),f<0&&(u+=f,f=0),d+l>i.width&&(t.includes(`w`)?d=Math.max(0,i.width-l):l=i.width-d),f+u>i.height&&(t.includes(`n`)?f=Math.max(0,i.height-u):u=i.height-f),{x:Math.round(d),y:Math.round(f),width:Math.round(Math.max(s,l)),height:Math.round(Math.max(c,u))}}var R=class extends yt{constructor(...e){super(...e),this.label=``,this.minimized=!1,this.positionX=xt.x,this.positionY=xt.y,this.frameWidth=null,this.frameHeight=null,this.previewPosition=null,this.dragging=!1,this.dragOffsetX=0,this.dragOffsetY=0,this.resizing=!1,this.resizeEdge=``,this.resizeStart=null,this.positionEpoch=0,this.positionOwned=!1,this.appliedPersistKey=``,this.loadingKey=null,this.onHeaderPointerDown=e=>{if(e.button!==0||(this.raiseHost(),this.eventFromHeaderActions(e)))return;let t=this.frameElement();if(!t)return;let n=t.getBoundingClientRect();this.dragOffsetX=e.clientX-n.left,this.dragOffsetY=e.clientY-n.top,this.positionEpoch++,this.dragging=!0,this.previewPosition={x:this.positionX,y:this.positionY},e.preventDefault()},this.onResizePointerDown=e=>{if(e.button!==0||this.minimized)return;let t=e.currentTarget;if(!(t instanceof HTMLElement))return;let n=t.dataset.edge??``;if(!Tt[n])return;let r=this.frameElement();if(!r)return;let i=this.frameWidth??r.offsetWidth,a=this.frameHeight??r.offsetHeight;i<=0||a<=0||(e.preventDefault(),e.stopPropagation(),this.raiseHost(),this.resizing=!0,this.resizeEdge=n,this.resizeStart={x:this.positionX,y:this.positionY,width:i,height:a,pointerX:e.clientX,pointerY:e.clientY},document.body.style.cursor=Tt[n])},this.onPointerMove=e=>{if(this.resizing){this.updateResize(e.clientX,e.clientY);return}if(!this.dragging)return;let t=this.clamp(e.clientX-this.dragOffsetX,e.clientY-this.dragOffsetY);(this.previewPosition?.x!==t.x||this.previewPosition?.y!==t.y)&&(this.previewPosition=t)},this.onPointerUp=()=>{if(this.resizing){this.resizing=!1,this.resizeStart=null,document.body.style.cursor=``,this.positionEpoch++,this.positionOwned=!0,this.persistGeometry();return}if(!this.dragging||!this.previewPosition)return;let e=this.previewPosition;this.dragging=!1,this.previewPosition=null,this.positionEpoch++,this.positionOwned=!0,this.setPosition(e.x,e.y),this.persistGeometry()},this.toggleMinimized=()=>{this.minimized=!this.minimized},this.requestClose=()=>{this.dispatchEvent(new CustomEvent(`floating-close`,{bubbles:!0,composed:!0}))}}doBeforeUI(){document.addEventListener(`mousemove`,this.onPointerMove),document.addEventListener(`mouseup`,this.onPointerUp),this.loadPosition()}doInitUI(){this.reclamp()}doClose(){document.removeEventListener(`mousemove`,this.onPointerMove),document.removeEventListener(`mouseup`,this.onPointerUp),this.dragging=!1,this.previewPosition=null,this.resizing=!1,this.resizeStart=null,document.body.style.cursor=``}updated(e){super.updated(e),e.has(`persistKey`)&&this.loadPosition()}place(e,t){this.positionEpoch++,this.positionOwned=!0,this.setPosition(e,t),this.persistGeometry()}size(e,t){let n=Ot({x:this.positionX,y:this.positionY,width:e,height:t},`se`,0,0,{width:window.innerWidth,height:window.innerHeight});this.frameWidth=n.width,this.frameHeight=n.height,this.positionX=n.x,this.positionY=n.y}geometry(){let e=this.frameElement();return{x:this.positionX,y:this.positionY,width:this.frameWidth??e?.offsetWidth??0,height:this.frameHeight??e?.offsetHeight??0}}async loadPosition(){let e=this.persistKey?.trim()??``;if(!e||e===this.appliedPersistKey||e===this.loadingKey)return;this.loadingKey=e;let t=this.positionEpoch;try{let n=await k.getDialogSetting(e);if(this.persistKey?.trim()!==e||(this.appliedPersistKey=e,t!==this.positionEpoch))return;let r=n?.position;Et(r)&&this.setPosition(r.x,r.y);let i=n?.size;Dt(i)&&this.frameWidth==null&&this.frameHeight==null&&(this.frameWidth=i.width,this.frameHeight=i.height)}finally{this.loadingKey===e&&(this.loadingKey=null)}}async persistGeometry(){let e=this.persistKey?.trim();if(!e)return;let t=await k.getDialogSetting(e),n={...typeof t==`object`&&t?t:{},position:{x:this.positionX,y:this.positionY}};this.frameWidth!=null&&this.frameHeight!=null&&(n.size={width:this.frameWidth,height:this.frameHeight}),await k.setDialogSetting(e,n)}setPosition(e,t){let n=this.clamp(e,t);this.positionX=n.x,this.positionY=n.y}reclamp(){let e=this.clamp(this.positionX,this.positionY);(e.x!==this.positionX||e.y!==this.positionY)&&(this.positionX=e.x,this.positionY=e.y,this.positionOwned&&this.persistGeometry())}frameElement(){let e=this.shadowRoot?.querySelector(`.panel`);return e instanceof HTMLElement?e:null}clamp(e,t){let n=this.frameElement(),r=n?.offsetWidth??0,i=n?.offsetHeight??0,a=Math.max(0,window.innerWidth-r),o=Math.max(0,window.innerHeight-i);return{x:Math.min(Math.max(0,e),a),y:Math.min(Math.max(0,t),o)}}raiseHost(){let e=this.parentNode;if(!e||(e.lastChild!==this&&e.appendChild(this),!(e instanceof ShadowRoot)))return;let t=e.host,n=t.parentNode;n&&n.lastChild!==t&&n.appendChild(t)}eventFromHeaderActions(e){return e.composedPath().some(e=>e instanceof Element&&e.classList.contains(`header-actions`))}updateResize(e,t){let n=this.resizeStart;if(!n)return;let r=Ot(n,this.resizeEdge,e-n.pointerX,t-n.pointerY,{width:window.innerWidth,height:window.innerHeight});(r.x!==this.positionX||r.y!==this.positionY||r.width!==this.frameWidth||r.height!==this.frameHeight)&&(this.positionX=r.x,this.positionY=r.y,this.frameWidth=r.width,this.frameHeight=r.height)}render(){let e=this.frameElement(),t=this.previewPosition,r=this.minimized?`Expand`:`Minimize`;return y`
            ${t?y`
                <div
                    class="drag-preview"
                    style=${l({left:`${t.x}px`,top:`${t.y}px`,width:`${e?.offsetWidth??0}px`,height:`${e?.offsetHeight??0}px`})}
                ></div>
            `:n}
            <div
                class="panel ${this.minimized?`minimized`:``} ${this.frameWidth==null?``:`sized`} ${t?`dragging`:``}"
                style=${l({left:`${this.positionX}px`,top:`${this.positionY}px`,width:this.frameWidth==null?void 0:`${this.frameWidth}px`,height:this.minimized||this.frameHeight==null?void 0:`${this.frameHeight}px`})}
            >
                <div class="panel-header" @mousedown=${this.onHeaderPointerDown}>
                    <div class="header-title">${this.icon?L(this.icon,{label:this.label}):n}<span>${this.label}</span></div>
                    <div class="header-actions">
                        <wa-button
                            size="xs"
                            appearance="plain"
                            title=${r}
                            aria-label=${r}
                            @click=${this.toggleMinimized}
                        >
                            <wa-icon name=${this.minimized?`chevron-up`:`chevron-down`}></wa-icon>
                        </wa-button>
                        <wa-button
                            size="xs"
                            appearance="plain"
                            title="Close"
                            aria-label="Close"
                            @click=${this.requestClose}
                        >
                            <wa-icon name="xmark"></wa-icon>
                        </wa-button>
                    </div>
                </div>
                <div class="panel-body" ?hidden=${this.minimized}>
                    <slot></slot>
                </div>
                ${this.minimized?n:wt.map(e=>y`
                    <div
                        class="resize-handle ${e}"
                        data-edge=${e}
                        role="separator"
                        aria-label="Resize"
                        @mousedown=${this.onResizePointerDown}
                    ></div>
                `)}
            </div>
        `}static{this.styles=r`
        :host {
            display: block;
            position: fixed;
            z-index: 10000;
            pointer-events: none;
        }

        .drag-preview {
            position: fixed;
            border: 3px dashed var(--wa-color-primary-50, #0066cc);
            background: var(--wa-color-primary-05, rgba(0, 102, 204, 0.05));
            border-radius: var(--wa-border-radius-medium, 8px);
            z-index: 10001;
            pointer-events: none;
            opacity: 0.8;
            box-sizing: border-box;
        }

        :host-context(.wa-light) .drag-preview {
            background: var(--wa-color-primary-95);
            border-color: var(--wa-color-primary-50);
        }

        .panel {
            --panel-header-size: 1.5rem;
            position: fixed;
            width: max-content;
            max-width: 100vw;
            box-sizing: border-box;
            background: var(--wa-color-surface-raised, var(--wa-color-neutral-05));
            border: var(--wa-border-width-s, 1px) solid var(--wa-color-neutral-border-loud, var(--wa-color-neutral-25));
            border-radius: var(--wa-border-radius-medium, 8px);
            box-shadow: var(--wa-shadow-large, 0 8px 24px rgba(0, 0, 0, 0.8));
            pointer-events: all;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }

        :host-context(.wa-light) .panel {
            background: var(--wa-color-surface-raised, var(--wa-color-neutral-95));
            border-color: var(--wa-color-neutral-border-loud, var(--wa-color-neutral-75));
            box-shadow: var(--wa-shadow-large, 0 8px 24px rgba(0, 0, 0, 0.2));
        }

        .panel.dragging {
            opacity: 0.5;
        }

        .panel-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0;
            margin: 0;
            padding: 0;
            background: var(--wa-color-surface-lowered, var(--wa-color-neutral-10));
            border-bottom: var(--wa-border-width-s, 1px) solid var(--wa-color-neutral-border-loud, var(--wa-color-neutral-25));
            cursor: move;
            user-select: none;
            font-size: var(--wa-font-size-s, 0.875rem);
            line-height: 1.2;
        }

        :host-context(.wa-light) .panel-header {
            background: var(--wa-color-surface-lowered, var(--wa-color-neutral-90));
            border-bottom-color: var(--wa-color-neutral-border-loud, var(--wa-color-neutral-75));
        }

        .header-title {
            display: flex;
            align-items: center;
            gap: 0.35rem;
            flex: 1 1 auto;
            min-width: 0;
            margin: 0;
            padding: 0 0.4rem;
            font-weight: 600;
            color: var(--wa-color-text-normal, var(--wa-color-neutral-90));
        }

        .header-title span {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .header-title wa-icon {
            flex: none;
        }

        :host-context(.wa-light) .header-title {
            color: var(--wa-color-text-normal, var(--wa-color-neutral-10));
        }

        .header-actions {
            display: flex;
            gap: 0;
            margin: 0;
            padding: 0;
            cursor: default;
        }

        .header-actions wa-button {
            --wa-form-control-height: var(--panel-header-size);
            --wa-form-control-padding-inline: 0.25rem;
        }

        .panel.sized .panel-body {
            flex: 1 1 auto;
            min-height: 0;
            min-width: 0;
            overflow: auto;
            display: flex;
            flex-direction: column;
        }

        .panel.sized ::slotted(*) {
            flex: 1 1 auto;
            min-width: 0;
            min-height: 0;
            width: 100%;
            height: 100%;
            box-sizing: border-box;
        }

        .panel-body[hidden] {
            display: none;
        }

        .resize-handle {
            position: absolute;
            z-index: 2;
            touch-action: none;
        }

        .resize-handle.n,
        .resize-handle.s {
            left: 12px;
            height: 6px;
        }

        .resize-handle.n {
            top: 0;
            right: calc(var(--panel-header-size) * 2);
            cursor: ns-resize;
        }
        .resize-handle.s { right: 12px; bottom: 0; cursor: ns-resize; }

        .resize-handle.e,
        .resize-handle.w {
            bottom: 12px;
            width: 6px;
        }

        .resize-handle.e { top: var(--panel-header-size); right: 0; cursor: ew-resize; }
        .resize-handle.w { top: 12px; left: 0; cursor: ew-resize; }

        .resize-handle.nw,
        .resize-handle.se,
        .resize-handle.sw {
            width: 14px;
            height: 14px;
        }

        .resize-handle.nw { top: 0; left: 0; cursor: nwse-resize; }
        .resize-handle.se { right: 0; bottom: 0; cursor: nwse-resize; }
        .resize-handle.sw { left: 0; bottom: 0; cursor: nesw-resize; }

        .resize-handle.se::after {
            content: '';
            position: absolute;
            right: 3px;
            bottom: 3px;
            width: 7px;
            height: 7px;
            border-right: 2px solid var(--wa-color-neutral-border-loud, var(--wa-color-neutral-40));
            border-bottom: 2px solid var(--wa-color-neutral-border-loud, var(--wa-color-neutral-40));
        }
    `}};T([b({type:String})],R.prototype,`label`,void 0),T([b({type:String})],R.prototype,`icon`,void 0),T([b({type:Boolean})],R.prototype,`minimized`,void 0),T([b({type:String})],R.prototype,`persistKey`,void 0),T([v()],R.prototype,`positionX`,void 0),T([v()],R.prototype,`positionY`,void 0),T([v()],R.prototype,`frameWidth`,void 0),T([v()],R.prototype,`frameHeight`,void 0),T([v()],R.prototype,`previewPosition`,void 0),R=T([a(`docks-floating-panel`)],R);function kt(e,t){this.v=e,this.k=t}function At(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function jt(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function Mt(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Nt(e,t){return jt(e,t)||Pt(e,t)||Mt()}function Pt(e,t){if(e){if(typeof e==`string`)return At(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?At(e,t):void 0}}function Ft(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof kt;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}Ft.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},Ft.prototype.next=function(e){return this._invoke(`next`,e)},Ft.prototype.throw=function(e){return this._invoke(`throw`,e)},Ft.prototype.return=function(e){return this._invoke(`return`,e)};var It=Object.entries,Lt=Object.keys,Rt=Object.setPrototypeOf,zt=Object.isFrozen,Bt=Object.getPrototypeOf,Vt=Object.getOwnPropertyDescriptor,z=Object.freeze,B=Object.seal,Ht=Object.create,Ut=typeof Reflect<`u`&&Reflect,Wt=Ut.apply,Gt=Ut.construct;z||=function(e){return e},B||=function(e){return e},Wt||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},Gt||=function(e){return new e(...[...arguments].slice(1))};var Kt=H(Array.prototype.forEach),qt=H(Array.prototype.lastIndexOf),Jt=H(Array.prototype.pop),Yt=H(Array.prototype.push),Xt=H(Array.prototype.slice),Zt=H(Array.prototype.splice),Qt=Array.isArray,$t=xn(Set),en=H(Set.prototype.add),tn=H(Set.prototype.has),nn=H(Set.prototype.delete),rn=xn(Map),an=H(Map.prototype.get),on=H(Map.prototype.set),sn=H(String.prototype.toLowerCase),cn=H(String.prototype.toString),ln=H(String.prototype.match),un=H(String.prototype.replace),dn=H(String.prototype.indexOf),fn=H(String.prototype.trim),pn=H(Number.prototype.toString),mn=H(Boolean.prototype.toString),hn=typeof BigInt>`u`?null:H(BigInt.prototype.toString),gn=typeof Symbol>`u`?null:H(Symbol.prototype.toString),_n=H(Object.prototype.hasOwnProperty),vn=H(Object.prototype.toString),yn=RegExp.prototype.test,V=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),Wt(yn,e,[t])},bn=xn(TypeError);function H(e){return function(t){var n=[...arguments].slice(1);return Wt(e,t,n)}}function xn(e){return function(){return Gt(e,[...arguments])}}function U(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:sn;if(Rt&&Rt(e,null),!Qt(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(zt(t)||(t[r]=e),i=e)}e[i]=!0}return e}function Sn(e){for(let t=0;t<e.length;t++)_n(e,t)||(e[t]=null);return e}function Cn(e){let t=Ht(null);for(let r of It(e)){var n=Nt(r,2);let i=n[0],a=n[1];_n(e,i)&&(t[i]=Qt(a)?Sn(a):a&&typeof a==`object`&&a.constructor===Object?Cn(a):a)}return t}function wn(e){let t=Ht(null),n=Lt(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function Tn(e){switch(typeof e){case`string`:return e;case`number`:return pn(e);case`boolean`:return mn(e);case`bigint`:return hn?hn(e):`0`;case`symbol`:return gn?gn(e):`Symbol()`;case`undefined`:return vn(e);case`function`:case`object`:{if(e===null)return vn(e);let t=e,n=En(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:vn(e)}return vn(e)}default:return vn(e)}}function En(e,t){for(;e!==null;){let n=Vt(e,t);if(n){if(n.get)return H(n.get);if(typeof n.value==`function`)return H(n.value)}e=Bt(e)}function n(){return null}return n}function Dn(e,t){for(;e!==null;){let n=Vt(e,t);if(n)return n.get?H(n.get):null;e=Bt(e)}return null}function On(e){if(!e)return!1;try{return V(e,``),!0}catch{return!1}}var kn=z(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),An=z(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),jn=z([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Mn=z([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Nn=z(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Pn=z([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),Fn=z([`#text`]),In=z(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),Ln=z(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),Rn=z(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),zn=z([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),Bn=B(/{{[\w\W]*|^[\w\W]*}}/g),Vn=B(/<%[\w\W]*|^[\w\W]*%>/g),Hn=B(/\${[\w\W]*/g),Un=B(/{{|}}|\${|<%|%>/),Wn=B(/[^\t\n\f\r ]/),Gn=B(/\u0000/g),Kn=B(/^data-[\-\w.\u00B7-\uFFFF]+$/),qn=B(/^aria-[\-\w]+$/),Jn=B(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Yn=B(/^(?:\w+script|data):/i),Xn=B(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Zn=B(/^html$/i),Qn=B(/^[a-z][.\w]*(-[.\w]+)+$/i),$n=B(/<[/\w!]/g),er=B(/<[/\w]/g),tr=B(/<[/\w]|^-?>|--!?>|<!-$/g),nr=B(/<\/no(script|embed|frames)/i),rr=B(/\/>/i),ir=B(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),ar=B(/^[\r\n\t ]+/),W={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},or=z(U({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),sr=z(U({},[`textarea`,`title`])),cr=z(U({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),lr=function(){return typeof window>`u`?null:window},ur=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},dr=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},fr=function(e,t,n,r){return _n(e,t)&&Qt(e[t])?U(r.base?wn(r.base):{},e[t],r.transform):n},pr=function(e,t,n){let r=_n(e,t)?e[t]:void 0;return r&&typeof r==`object`?Cn(r):n};function mr(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:lr(),t=e=>mr(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==W.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=En(f,`remove`),ee=En(f,`removeChild`),m=En(f,`removeAttributeNode`),h=En(f,`nextSibling`),g=En(f,`childNodes`),te=En(f,`parentNode`),_=En(f,`shadowRoot`),v=En(f,`attributes`),y=o&&o.prototype?En(o.prototype,`nodeType`):null,ne=o&&o.prototype?En(o.prototype,`nodeName`):null,b=o&&o.prototype?En(o.prototype,`ownerDocument`):null,x=function(e){return y?y(e):e.nodeType},S=function(e){return ne?ne(e):e.nodeName},re=Dn(f,`namespaceURI`),ie=function(e){return re?re(e):e.namespaceURI},ae=function(e){return x(e)===W.element?v(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let oe,se=``,ce,le=!1,ue=0,de=function(){if(ue>0)throw bn(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},fe=function(e){de(),ue++;try{return oe.createHTML(e)}finally{ue--}},pe=function(e){return oe&&Ke?fe(e):e},me=function(e){de(),ue++;try{return oe.createScriptURL(e)}finally{ue--}},he=function(){return le||=(ce=ur(d,i),!0),ce},ge=n,C=ge.implementation,_e=ge.createNodeIterator,ve=ge.createDocumentFragment,ye=ge.getElementsByTagName,be=r.importNode,w=dr();t.isSupported=typeof It==`function`&&typeof te==`function`&&C&&C.createHTMLDocument!==void 0;let xe=Bn,Se=Vn,Ce=Hn,T=Kn,we=qn,Te=Yn,Ee=Xn,De=Qn,Oe=Jn,E=null,ke=U({},[...kn,...An,...jn,...Nn,...Fn]),D=null,Ae=U({},[...In,...Ln,...Rn,...zn]),je=null,Me=null,Ne=null,Pe=Object.seal(Ht(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Fe=!0,Ie=!0,Le=!1,O=!0,Re=!1,ze=!0,Be=!1,Ve=!1,He=null,k=null,Ue=!1,We=!1,Ge=!1,Ke=!1,qe=!0,Je=!1,Ye=`user-content-`,Xe=!0,Ze=!1,A=null,Qe=null,j=!1,$e=null,et=U({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),tt=null,M=U({},[`audio`,`video`,`img`,`source`,`image`,`track`]),nt=null,rt=U({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),N=`http://www.w3.org/1998/Math/MathML`,it=`http://www.w3.org/2000/svg`,at=`http://www.w3.org/1999/xhtml`,ot=at,st=!1,ct=null,lt=U({},[N,it,at],cn),ut=z(U({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),P=null,F=z(U({},[`annotation-xml`])),dt=null,ft=z(Ht(null)),pt=U({},[`title`,`style`,`font`,`a`,`script`]),mt=null,ht=[`application/xhtml+xml`,`text/html`],I=null,gt=null,_t=null,vt=n.createElement(`form`),yt=function(e){return e instanceof RegExp||e instanceof Function},bt=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Cn(e),mt=ht.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,I=mt===`application/xhtml+xml`?cn:sn,E=fr(e,`ALLOWED_TAGS`,ke,{transform:I}),D=fr(e,`ALLOWED_ATTR`,Ae,{transform:I}),ct=fr(e,`ALLOWED_NAMESPACES`,lt,{transform:cn}),nt=fr(e,`ADD_URI_SAFE_ATTR`,rt,{transform:I,base:rt}),tt=fr(e,`ADD_DATA_URI_TAGS`,M,{transform:I,base:M}),$e=fr(e,`FORBID_CONTENTS`,et,{transform:I}),Me=fr(e,`FORBID_TAGS`,Ht(null),{transform:I}),Ne=fr(e,`FORBID_ATTR`,Ht(null),{transform:I}),j=_n(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Cn(e.USE_PROFILES):e.USE_PROFILES:!1,Fe=e.ALLOW_ARIA_ATTR!==!1,Ie=e.ALLOW_DATA_ATTR!==!1,Le=e.ALLOW_UNKNOWN_PROTOCOLS||!1,O=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Re=e.SAFE_FOR_TEMPLATES||!1,ze=e.SAFE_FOR_XML!==!1,Be=e.WHOLE_DOCUMENT||!1,We=e.RETURN_DOM||!1,Ge=e.RETURN_DOM_FRAGMENT||!1,Ke=e.RETURN_TRUSTED_TYPE||!1,Ue=e.FORCE_BODY||!1,qe=e.SANITIZE_DOM!==!1,Je=e.SANITIZE_NAMED_PROPS||!1,Xe=e.KEEP_CONTENT!==!1,Ze=e.IN_PLACE||!1,Oe=On(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Jn,ot=typeof e.NAMESPACE==`string`?e.NAMESPACE:at,P=pr(e,`MATHML_TEXT_INTEGRATION_POINTS`,ut),dt=pr(e,`HTML_INTEGRATION_POINTS`,F);let t=pr(e,`CUSTOM_ELEMENT_HANDLING`,ft);if(je=Ht(null),_n(t,`tagNameCheck`)&&yt(t.tagNameCheck)&&(je.tagNameCheck=t.tagNameCheck),_n(t,`attributeNameCheck`)&&yt(t.attributeNameCheck)&&(je.attributeNameCheck=t.attributeNameCheck),_n(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(je.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),B(je),Re&&(Ie=!1),Ge&&(We=!0),j&&((_n(e,`ALLOWED_TAGS`)||_n(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),E=U({},Fn),D=Ht(null),j.html===!0&&(U(E,kn),U(D,In)),j.svg===!0&&(U(E,An),U(D,Ln),U(D,zn)),j.svgFilters===!0&&(U(E,jn),U(D,Ln),U(D,zn)),j.mathMl===!0&&(U(E,Nn),U(D,Rn),U(D,zn))),Pe.tagCheck=null,Pe.attributeCheck=null,_n(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?Pe.tagCheck=e.ADD_TAGS:Qt(e.ADD_TAGS)&&(E===ke&&(E=wn(E)),U(E,e.ADD_TAGS,I))),_n(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?Pe.attributeCheck=e.ADD_ATTR:Qt(e.ADD_ATTR)&&(D===Ae&&(D=wn(D)),U(D,e.ADD_ATTR,I))),_n(e,`ADD_FORBID_CONTENTS`)&&Qt(e.ADD_FORBID_CONTENTS)&&($e===et&&($e=wn($e)),U($e,e.ADD_FORBID_CONTENTS,I)),Xe&&(E[`#text`]=!0),Be&&U(E,[`html`,`head`,`body`]),E.table&&(E.tbody=!0,delete Me.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw bn(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw bn(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=oe;oe=e.TRUSTED_TYPES_POLICY;try{se=fe(``)}catch(e){throw oe=t,e}}else e.TRUSTED_TYPES_POLICY===null?(oe=void 0,se=``):(oe===void 0&&(oe=he()),oe&&typeof se==`string`&&(se=fe(``)));gt=z(e)},L=U({},[...An,...jn,...Mn]),xt=U({},[...Nn,...Pn]),St=function(e,t,n){return t===at?e===`svg`:t===N?e===`svg`&&(n===`annotation-xml`||P[n]):!!L[e]},Ct=function(e,t,n){return t===at?e===`math`:t===it?e===`math`&&dt[n]:!!xt[e]},wt=function(e,t,n){return t===it&&!dt[n]||t===N&&!P[n]?!1:!xt[e]&&(pt[e]||!L[e])},Tt=function(e){let t=ie(e),n=sn(S(e)),r=te(e),i=ot,a=`template`;return r&&x(r)===W.element&&(i=ie(r),a=sn(S(r))),ct[t]?t===it?St(n,i,a):t===N?Ct(n,i,a):t===at?wt(n,i,a):mt===`application/xhtml+xml`:!1},Et=function(e){Yt(t.removed,{element:e}),Ut(e);try{te(e).removeChild(e)}catch{if(p(e),!te(e))throw bn(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Dt=function(e,t,n){try{m(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Ot=function(e){jt(e);let t=g(e);t&&Kt(Xt(t),t=>{try{ee(e,t)}catch{}}),x(e)===W.element&&kt(e,!1)},R=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(Yt(t.removed,{attribute:r||null,from:n}),r)Dt(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(We||Ge)try{Et(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},kt=function(e,t){let n=v(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&D[I(a)])&&Dt(e,i,a)}},At=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&x(e)===W.element){let t=_(e);hr(t)&&r.push(t)}let i=g(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},jt=function(e){At(e,e=>{x(e)===W.element&&kt(e,!0)})},Mt=function(e){let t=[];return At(e,e=>{t.push(e)},!0),t},Nt=function(e){let t=null;return u&&Kt(e,e=>{x(e)===W.element&&I(S(e))===`selectedcontent`&&(t||=new u(()=>void 0),t.observe(e,{childList:!0}))}),t},Pt=function(e){Kt(e.takeRecords(),e=>{Kt(e.addedNodes,jt),Kt(e.removedNodes,jt)}),e.disconnect()},Ft=function(e,t){let n=$t();Kt(Mt(e),e=>{x(e)===W.element&&en(n,e)}),Kt(t,e=>{x(e)===W.element&&!tn(n,e)&&kt(e,!0)})},Lt=function(e,n){let r=!1;return Kt(t.removed,t=>{t.element&&(r||=t.element===e,jt(t.element))}),Ft(e,n),r},Rt=function(e,t){Ot(e),Lt(e,t)},zt=function(e,t){let n=A,r=null,i=()=>(r||(r=$t(),Kt(t,e=>{en(r,e)})),r);for(let t=0;;t++){let r=Mt(e),a=[e],o=!1;if(Kt(r,e=>{x(e)===W.documentFragment?Yt(a,e):!o&&!tn(n,e)&&(o=tn(i(),e))}),!o)return;if(t>=8)throw bn(`the tree kept changing during in-place sanitization; refusing to return it`);Kt(a,(t,n)=>{Bt(t,n>0,e,i())})}},Bt=function(e,t,n,r){let i=mn(e),a;for(;a=i.nextNode();)tn(r,a)&&!tn(A,a)&&(t&&_r(w.uponSanitizeShadowNode,a,null),Ar(a,n))},Vt=function(e){if(!A)return;en(A,e);let t=an(Qe,e);if(t!==void 0){if(t>=8)throw bn(`the tree kept changing during in-place sanitization; refusing to return it`);on(Qe,e,t+1)}},Ut=function(e){A&&(nn(A,e),an(Qe,e)===void 0&&on(Qe,e,0))},Wt=function(e,t){return ze?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Gt=function(e){ze&&At(e,e=>{let t=x(e);if(t===W.processingInstruction||t===W.comment&&V(er,e.data)){try{p(e)}catch{}return!1}if(t===W.element){let t=e,n=I(S(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&Wt(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},pn=function(e){let t=null,r=null;if(Ue)e=`<remove></remove>`+e;else{let t=ln(e,ar);r=t&&t[0]}mt===`application/xhtml+xml`&&ot===at&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=oe?fe(e):e;if(ot===at)try{t=new l().parseFromString(i,mt)}catch{}if(!t||!t.documentElement){t=C.createDocument(ot,`template`,null);try{t.documentElement.innerHTML=st?se:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),ot===at?ye.call(t,Be?`html`:`body`)[0]:Be?t.documentElement:a},mn=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=b?b(e):e.ownerDocument;return _e.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},hn=function(e){return e=un(e,xe,` `),e=un(e,Se,` `),e=un(e,Ce,` `)},gn=function(e){H(e);let t=e.querySelectorAll?.call(e,`template`);t&&Kt(t,e=>{hr(e.content)&&gn(e.content)})},vn=U({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),yn=function(e){if(mt===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&Kt(t,t=>{Kt(Xt(g(t)),n=>{let r=x(n);if(!(r===W.text?V(Wn,n.data):r===W.element&&!vn[sn(S(n))]))return;let i=t;for(;i&&sn(S(i))!==`table`;)i=i===e?null:te(i);let a=i&&i!==e?te(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},H=function(e){yn(e),e.normalize();let t=mn(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(V(Gn,e)&&(e=un(e,Gn,``),r.data=e),V(Un,e)&&(e=hn(e),r.data=e),e&&x(r)===W.text){if(n){let t=n.data;V(Un,t[t.length-1]+e[0])&&(n.data=hn(t+e[0]))}n=r}r=t.nextNode()}},xn=function(e){let t=ne?ne(e):null;return typeof t!=`string`||I(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==v(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==y(e)||e.childNodes!==g(e)},Sn=function(e){if(!y||typeof e!=`object`||!e)return null;try{let t=y(e);return typeof t==`number`?t:null}catch{return null}},hr=function(e){return Sn(e)===W.documentFragment},gr=function(e){return Sn(e)!==null};function _r(e,n,r){e.length!==0&&Kt(e,e=>{e.call(t,n,r,gt)})}let vr=function(e,t){let n=!!cr[t],r=!!or[t];return!n&&!r&&!sr[t]||ie(e)!==at?!1:n?e.hasChildNodes():gr(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&V($n,e.textContent)},yr=function(e,t,n,r){return!!(ze&&n===W.element&&(t!==`body`||te(e)!==r)&&e.hasChildNodes()&&!gr(e.firstElementChild)&&V($n,e.textContent)&&V($n,e.innerHTML)||ze&&n===W.element&&vr(e,t)||n===W.processingInstruction||ze&&n===W.comment&&V(tr,e.data))},br=function(e,t){return e instanceof RegExp?V(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},G=function(e,t,n){if(!Me[t]&&Tr(t)&&br(je.tagNameCheck,t))return!1;if(Xe&&!$e[t]&&!$e[sn(t)]){let t=te(e),r=g(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],h(e))}}return Et(e),!0},xr=function(e,t,n,r){return e.length===0?t:t===n||t===r?wn(t):t},Sr=function(e,t){return e===t||te(e)!==null?!1:(Ze&&jt(e),Ut(e),!0)},K=function(e,n){if(Vt(e),_r(w.beforeSanitizeElements,e,null),Sr(e,n))return!0;if(xn(e))return Et(e),!0;let r=I(S(e)),i=x(e);if(E=xr(w.uponSanitizeElement,E,ke,He),_r(w.uponSanitizeElement,e,{tagName:r,allowedTags:E}),Sr(e,n))return!0;if(yr(e,r,i,n))return Et(e),!0;if((Me[r]||!(Pe.tagCheck instanceof Function&&Pe.tagCheck(r))&&!E[r])&&G(e,r,n))return!0;if(i===W.element&&!Tt(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&V(nr,e.innerHTML))return Et(e),!0;if(Re&&i===W.text){let n=e.textContent,r=hn(n);n!==r&&(Yt(t.removed,{element:e.cloneNode()}),e.textContent=r)}return _r(w.afterSanitizeElements,e,null),Sr(e,n)},Cr=function(e,t,r){if(Ne[t]||Wt(t,e)||qe&&(t===`id`||t===`name`)&&(r in n||r in vt))return!1;let i=D[t]||Pe.attributeCheck instanceof Function&&Pe.attributeCheck(t,e);if(Ie&&V(T,t)||Fe&&V(we,t))return!0;if(!i)return Tr(e)&&br(je.tagNameCheck,e)&&br(je.attributeNameCheck,t,e)||t===`is`&&je.allowCustomizedBuiltInElements&&br(je.tagNameCheck,r);if(nt[t])return!0;let a=un(r,Ee,``);return V(Oe,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&dn(r,`data:`)===0&&tt[e]||Le&&!V(Te,a)?!0:!r},wr=U({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),Tr=function(e){return!wr[sn(e)]&&V(De,e)},Er=function(e,t,n,r){if(oe&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return fe(r);case`TrustedScriptURL`:return me(r)}return r},Dr=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!xn(e)||(Et(e),!1)}catch{return R(t,e),!1}},Or=function(e,t){return ze&&V(ir,t)?!0:sn(e)===`attributename`&&dn(t,`href`)!==-1},kr=function(e,n){if(_r(w.beforeSanitizeAttributes,e,null),Sr(e,n))return;let r=ae(e);if(!r||xn(e))return;D=xr(w.uponSanitizeAttribute,D,Ae,k);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:D,forceKeepAttr:void 0},a=r.length,o=I(S(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=I(s),d=l,f=s===`value`?d:fn(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,_r(w.uponSanitizeAttribute,e,i),f=i.attrValue,Je&&(u===`id`||u===`name`)&&dn(f,Ye)!==0&&(R(s,e,n),f=Ye+f,p=!0),Or(s,f)?R(s,e,n):i.forceKeepAttr||(i.keepAttr?!O&&V(rr,f)?R(s,e,n):(Re&&(f=hn(f)),Cr(o,u,f)?(f=Er(o,u,c,f),f!==d&&Dr(e,s,c,f)&&p&&Jt(t.removed)):R(s,e,n)):R(s,e,n))}_r(w.afterSanitizeAttributes,e,null),Sr(e,n)},Ar=function(e,t){K(e,t),kr(e,t),hr(e.content)&&jr(e.content)},jr=function(e){let t=null,n=mn(e);for(_r(w.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(_r(w.uponSanitizeShadowNode,t,null),Ar(t,e),x(t)===W.element){let e=_(t);hr(e)&&(Mr(e),jr(e))}Re&&H(e),_r(w.afterSanitizeShadowDOM,e,null)},Mr=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){jr(e.shadow);continue}let n=e.node,r=x(n)===W.element,i=g(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=ne?ne(n):null;if(typeof e==`string`&&I(e)===`template`){let e=n.content;hr(e)&&t.push({node:e,shadow:null})}}if(r){let e=_(n);hr(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},Nr=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(st=!e,st&&(e=`<!-->`),typeof e!=`string`&&!gr(e)&&(e=Tn(e),typeof e!=`string`))throw bn(`dirty is not a string, aborting`);if(!t.isSupported)return e;Ve?(E=He,D=k):bt(n),_t=gt,t.removed=[];let c=Ze&&typeof e!=`string`&&gr(e),l=[],u=A,d=Qe;if(c){Gt(e),l=Mt(e);let t=S(e);if(typeof t==`string`){let n=I(t);if(!E[n]||Me[n])throw Rt(e,l),bn(`root node is forbidden and cannot be sanitized in-place`)}if(xn(e))throw Rt(e,l),bn(`root node is clobbered and cannot be sanitized in-place`);A=$t(),Qe=rn()}else if(gr(e)){i=pn(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===W.element&&ie(a)===at;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),Mr(i)}else{if(!We&&!Re&&!Be&&e.indexOf(`<`)===-1)return pe(e);if(i=pn(e),!i)return We?null:Ke?se:``}i&&Ue&&Et(i.firstChild);let f=c?e:i,p=null;try{c&&(p=Nt(l),Mr(e));let t=mn(f);for(;o=t.nextNode();)Ar(o,f);c&&zt(e,l)}catch(t){throw c&&Rt(e,l),t}finally{p&&Pt(p),A=u,Qe=d}if(c){if(Lt(e,l))throw bn(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return Re&&gn(e),e}if(We){if(Re&&gn(i),Ge)for(s=ve.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(D.shadowroot||D.shadowrootmode)&&(s=be.call(r,s,!0)),s}Re&&H(i);let ee=Be?i.outerHTML:i.innerHTML;return Be&&E[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&V(Zn,i.ownerDocument.doctype.name)&&(ee=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+ee),pe(ee)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=_t,i=E,a=D,o=t.removed;_t=null;try{return Nr(e,n)}finally{_t=r,r&&(Ve||bt(r),E=i,D=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};bt(e),Ve=!0,He=E,k=D},t.clearConfig=function(){gt=null,Ve=!1,He=null,k=null,oe=ce,se=``},t.isValidAttribute=function(e,t,n){gt||bt({});let r=I(e),i=I(t);return typeof n==`string`&&(Or(t,n)||!O&&V(rr,n))?!1:Cr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&_n(w,e)&&Yt(w[e],t)},t.removeHook=function(e,t){if(_n(w,e)){if(t!==void 0){let n=qt(w[e],t);return n===-1?void 0:Zt(w[e],n,1)[0]}return Jt(w[e])}},t.removeHooks=function(e){_n(w,e)&&(w[e]=[])},t.removeAllHooks=function(){w=dr()},t}var hr=mr();function gr(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var _r=gr();function vr(e){_r=e}var yr={exec:()=>null};function br(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function G(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(K.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var xr=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),Sr=`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)`,K={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:RegExp(Sr+`(?:\\n|$)`),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:br(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:br(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:br(e=>RegExp(`^ {0,${e}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:br(e=>RegExp(`^ {0,${e}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:br(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:br(e=>RegExp(`^ {0,${e}}(?:</?(?:${Ar})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:br(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},Cr=/^(?:[ \t]*(?:\n|$))+/,wr=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Tr=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,Er=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Dr=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,Or=/ {0,3}#{1,6}(?:[ \t\n]|$)/,kr=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,Ar=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,jr=G(` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,Ar).getRegex(),Mr=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,Nr=e=>G(Mr).replace(/bull/g,kr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,e).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,``).replace(/html/g,jr).getRegex(),Pr=Nr(Or),Fr=G(Mr).replace(/bull/g,kr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,Or).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,jr).getRegex(),Ir=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Lr=/^[^\n]+/,Rr=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,zr=G(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,Rr).replace(`title`,/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),Br=G(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,kr).getRegex(),Vr=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Hr=G(`^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,Vr).replace(`tag`,Ar).replace(`attribute`,/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),Ur=(e,t=Or)=>G(Ir).replace(`hr`,Er).replace(`heading`,t).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,jr).getRegex(),Wr=Ur(K.listInterruptsParagraph),Gr=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,Kr=Ur(Gr),qr=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,Jr=e=>G(/^(first)(?:next)*/).replace(`first`,G(qr).replace(`blank`,/[ \t]*(?:\n|$)| {4}/).getRegex()).replace(`next`,G(qr).replace(`blank`,/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,e).getRegex(),Yr={blockquote:Jr(Kr),code:wr,def:zr,fences:Tr,heading:Dr,hr:Er,html:Hr,lheading:Pr,lheadingAfterDef:G(Pr).replace(`(?: {4}| {0,3}\\t)|`,``).getRegex(),list:Br,newline:Cr,paragraph:Wr,table:yr,text:Lr},Xr=G(Sr+`(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,Er).replace(`heading`,Or).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]`).replace(`html`,jr).getRegex(),Zr={...Yr,lheading:Fr,lheadingAfterDef:G(Fr).replace(`(?: {4}| {0,3}\\t)|`,``).getRegex(),table:Xr,paragraph:G(Ir).replace(`hr`,Er).replace(`heading`,Or).replace(`|lheading`,``).replace(`table`,K.tableHeader).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,K.listInterruptsParagraph).replace(`html`,jr).getRegex()},Qr=/ {0,3}#{1,6}(?:\s|$)/,$r=Nr(Qr),ei={...Yr,blockquote:Jr(Ur(Gr,Qr)),html:G(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,Vr).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:yr,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:G(Ir).replace(`hr`,Er).replace(`heading`,` *#{1,6} *[^
]`).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).replace(`lheading`,$r).getRegex()},ti=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,ni=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,ri=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,ii=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,ai=/[\p{P}\p{S}]/u,oi=/[\s\p{P}\p{S}]/u,si=/[^\s\p{P}\p{S}]/u,ci=G(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,oi).getRegex(),li=/[\p{Pi}\p{Ps}"']/u,ui=/(?!~)[\p{P}\p{S}]/u,di=/(?!~)[\s\p{P}\p{S}]/u,fi=/(?:[^\s\p{P}\p{S}]|~)/u,pi=G(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,xr?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),mi=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,hi=G(mi,`u`).replace(/punct/g,ai).getRegex(),gi=G(mi,`u`).replace(/punct/g,ui).getRegex(),_i=G(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,li).replace(/punct/g,ai).getRegex(),vi=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,yi=G(vi,`gu`).replace(/notPunctSpace/g,si).replace(/punctSpace/g,oi).replace(/punct/g,ai).getRegex(),bi=G(vi,`gu`).replace(/\(\?=\[\\s\]\|\$\)/g,`(?=~*(?:[\\s]|$))`).replace(/\(\?=punctSpace\|\$\)/g,`(?=~*(?:punctSpace|$))`).replace(/\(\?=notPunctSpace\)/g,`(?=~*${si.source})`).replace(/\(\?=punct\)/g,`(?=~*punct)`).replace(/notPunctSpace/g,fi).replace(/punctSpace/g,di).replace(/punct/g,ui).getRegex(),xi=G(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,si).replace(/punctSpace/g,oi).replace(/punct/g,ai).getRegex(),Si=G(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,si).replace(/punctSpace/g,oi).replace(/punct/g,ai).getRegex(),Ci=G(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,si).replace(/punctSpace/g,oi).replace(/punct/g,ai).getRegex(),wi=G(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,ai).getRegex(),Ti=G(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,si).replace(/punctSpace/g,oi).replace(/punct/g,ai).getRegex(),Ei=G(/\\(punct)/,`gu`).replace(/punct/g,ai).getRegex(),Di=G(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,ai).getRegex(),Oi=G(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),ki=G(Vr).replace(`(?:-->|$)`,`-->`).getRegex(),Ai=G(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,ki).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),ji=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,Mi=G(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,ji).getRegex(),Ni=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,Pi=G(/\((?:char)*\)/).replace(`char`,Ni).getRegex(),Fi=G(/\((?:char|p1)*\)/).replace(`char`,Ni).replace(`p1`,Pi).getRegex(),Ii=G(/\((?:char|p2)*\)/).replace(`char`,Ni).replace(`p2`,Fi).getRegex(),Li=G(/(?!<)(?:char|p3)+/).replace(`char`,Ni).replace(`p3`,Ii).getRegex(),Ri=G(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,Mi).replace(`href`,G(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace(`bareHref`,Li).getRegex()).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),zi=G(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Mi).replace(`ref`,Rr).getRegex(),Bi=G(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,Rr).getRegex(),Vi=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,Hi=G(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,ji).getRegex(),Ui=G(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,G(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Hi).replace(`ref`,Vi).getRegex()).replace(`nolink`,G(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,Vi).getRegex()).getRegex(),Wi=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Gi=G(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),Ki={_backpedal:yr,anyPunctuation:Ei,anyPunctuationOutsideCode:Di,autolink:Oi,blockSkip:pi,br:ri,code:ni,del:yr,delLDelim:yr,delRDelim:yr,emStrongLDelim:hi,emStrongRDelimAst:yi,emStrongRDelimUnd:Si,escape:ti,link:Ri,nolink:Bi,punctuation:ci,reflink:zi,reflinkSearch:Ui,tag:Ai,text:ii,url:yr},qi={...Ki,emStrongLDelim:_i,emStrongRDelimAst:xi,emStrongRDelimUnd:Ci,link:G(/^!?\[(label)\]\((.*?)\)/).replace(`label`,Mi).getRegex(),reflink:G(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,Mi).getRegex()},Ji={...Ki,emStrongRDelimAst:bi,emStrongLDelim:gi,delLDelim:wi,delRDelim:Ti,url:G(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,Gi).replace(`protocol`,Wi).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:G(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace(`protocolStart`,xr?`(?<![a-zA-Z])`:``).replace(`protocol`,Wi).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,xr?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()},Yi={...Ji,br:G(ri).replace(`{2,}`,`*`).getRegex(),text:G(Ji.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},Xi={normal:Yr,gfm:Zr,pedantic:ei},Zi={normal:Ki,gfm:Ji,breaks:Yi,pedantic:qi},Qi={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},$i=e=>Qi[e];function ea(e,t){if(t){if(K.escapeTest.test(e))return e.replace(K.escapeReplace,$i)}else if(K.escapeTestNoEncode.test(e))return e.replace(K.escapeReplaceNoEncode,$i);return e}function ta(e){return K.numericCharacterReference.test(e)?e.replace(K.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):e}function na(e){try{e=encodeURI(e).replace(K.percentDecode,`%`)}catch{return null}return e}function ra(e,t){let n=e.replace(K.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(K.splitPipe),r=0;if(K.tableContent.test(n[0])||n.shift(),n.length>0&&!K.tableContent.test(n[n.length-1])&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++){let e=n[r],t=e.search(K.tableContent);if(t===-1){n[r]=``;continue}let i=e.length;for(;!K.tableContent.test(e[i-1]);)i--;n[r]=e.slice(t,i).replace(K.slashPipe,`|`)}return n}function ia(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function aa(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&K.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function oa(e,t=!1){let n=t?K.multipleSpaceGlobal:K.multipleSpaceTabGlobal;return e.trim().replace(n,` `).toLowerCase().toUpperCase().toLowerCase()}function sa(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}var ca=new WeakMap;function la(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function ua(e,t){let n=la(t),r=ca.get(e);r?r.push(n):ca.set(e,[n])}function da(e){let t=ca.get(e);t&&(t.pop(),t.length===0&&ca.delete(e))}function fa(e,t,n){let r=ca.get(e)?.at(-1);return r&&r.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:la(t).lastPossibleEmStrongCloserIndex[n]}function pa(e,t){let n=ca.get(e)?.at(-1);return n&&n.maskedSrc===t?n.lastPossibleDelCloserIndex:la(t).lastPossibleDelCloserIndex}function ma(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function ha(e){let t,n=!1;return e.map(e=>{if(n)return e;let{depth:r,expanded:i,keptIndent:a,content:o}=ga(e,t?.depth??1/0);if(t?.depth!==r&&(t=void 0),t){let e=K.blockquoteFenceClose.exec(o)?.[1];return!e||e[0]!==t.marker[0]||e.length<t.marker.length?a:(t=void 0,i)}if(n=K.blockquoteListItemStart.test(o),n)return e;let s=K.blockquoteFenceOpen.exec(o)?.[1];return s&&(t={marker:s,depth:r}),i}).join(`
`)}function ga(e,t){let n=0,r=0,i=0,a=0,o=``;for(;i<t;){let t=n,s=r;for(;e[t]===` `||e[t]===`	`;)s+=_a(e[t],s),t++;if(e[t]!==`>`||s-a>3)break;o+=` `.repeat(s-r)+`>`,i++,n=t+1,r=s+1,a=e[n]===` `||e[n]===`	`?r+1:r}if(i===0)return{depth:i,expanded:e,keptIndent:e,content:e};let s=``,c=``;for(;(e[n]===` `||e[n]===`	`)&&r<a+4;){let t=_a(e[n],r);s+=` `.repeat(t),c+=r<a&&t>1?` `.repeat(t):e[n],r+=t,n++}let l=e.slice(n);return{depth:i,expanded:o+s+l,keptIndent:o+c+l,content:` `.repeat(Math.max(0,r-a))+l}}function _a(e,t){return e===`	`?4-t%4:1}function va(e,t){let n=``;for(let r=0;r<e.length;r++){if(e[r]==="`"){let i=t.inline.code.exec(e.slice(r));if(i){n+=i[0],r+=i[0].length-1;continue}}e[r]===`\\`&&(e[r+1]===`[`||e[r+1]===`]`)?(n+=e[r+1],r++):n+=e[r]}return n}function ya(e,t,n,r,i){let a=t.href,o=t.title||null,s=va(e[1],i),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(s),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function ba(e,t,n,r){let i=e.match(n.other.indentCodeCompensation);if(i===null)return t;let a=i[1].length;return t.split(`
`).map(t=>{let i=t.match(n.other.beginningSpace);if(i===null)return t;let[o]=i,s=o.indexOf(`	`);if(s!==-1&&s<a){if(r)return` `.repeat(4-a)+t.slice(s+1);if(e[a]===`~`)return t}return t.slice(Math.min(o.length,a))}).join(`
`)}function xa(e,t,n){let r=e,i;for(;!t.test(r)&&(i=n.other.nestedBlockMarker.exec(r));)r=r.slice(i[0].length);return r}function Sa(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var Ca=class{options;rules;lexer;constructor(e){this.options=e||_r}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){if(!this.options.pedantic&&this.lexer?.state.lastToken?.type===`def`)return;let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:aa(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=ba(e,t[3]||``,this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);t[3]!==void 0&&(n===``||n.endsWith(`
`))&&(n+=`
`);let r=t[2];if(r){let e=0,t=r.length;for(;e<t&&(r[e]===` `||r[e]===`	`);)e++;for(;t>e&&(r[t-1]===` `||r[t-1]===`	`);)t--;r=r.slice(e,t).replace(this.rules.inline.anyPunctuation,`$1`)}return{type:`code`,raw:e,lang:r,text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=ia(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:ia(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:ia(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=ia(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&s.includes(`	`)?ha(a):s).replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>n.startsWith(` `)?t+` `+n.slice(1):t+ma(n,t.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top,u=this.lexer.state.inBlockquote,d=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,this.lexer.state.inBlockquote=u,e.length===0)break;let f=i.length-1;for(;!this.options.pedantic&&f>=0&&i[f].type===`space`;)f--;let p=i[f],ee=i.slice(f+1).map(e=>e.raw).join(``);if(p?.type===`code`||p?.type===`heading`||p?.type===`hr`||p?.type===`html`||p?.type===`table`)break;if(p?.type===`blockquote`){let t=p,a=e.join(`
`),o=t.raw+ee+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=i[f-1];let s=this.blockquote(o);this.lexer.state.inBlockquote=u,this.lexer.state.lastToken=d,i.splice(f,i.length-f,s);let c=o.substring(s.raw.length).replace(/^\n/,``),l=c?c.split(`
`).length:0,m=l?e.slice(0,-l):e;if(m.length>0&&(n=`${n}
${m.join(`
`)}`),r=r.substring(0,r.length-ee.length-t.text.length)+s.text,e=e.slice(m.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}if(p?.type===`list`){let t=p,a=t.raw+ee+`
`+e.join(`
`);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=i[f-1];let o=this.list(a);this.lexer.state.top=l,this.lexer.state.inBlockquote=u,this.lexer.state.lastToken=d,i.splice(f,i.length-f,o);let s=t.raw.length+ee.length,c=o.raw.length>s?a.slice(s+1,o.raw.length).split(`
`).length:0;if(c>0){let t=e.slice(0,c).join(`
`);n=`${n}
${t}`,r=`${r}
${t}`}if(e=e.slice(c),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){if(!this.options.pedantic&&this.lexer.state.lastToken?.type===`text`&&!this.rules.other.listInterruptsParagraph.test(e))return;let n=e,r=()=>n.length-e.length,i=t[1].trim(),a=i.length>1,o={type:`list`,raw:``,ordered:a,start:a?+i.slice(0,-1):``,loose:!1,items:[]};i=a?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=a?i:`[*+-]`);let s=this.rules.other.listItemRegex(i),c=!1;for(;e;){let i=!1,a=``;if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;let l=r();e=e.substring(t[0].length);let u=t[2].split(`
`,1)[0],d=t[1].length,f=this.options.pedantic?ma(u,d):u.replace(this.rules.other.leadingSpaceTab,e=>ma(e,d)),p=e.split(`
`,1)[0],ee=!f.trim(),m=0;if(this.options.pedantic?(m=2,a=f.trimStart()):ee?m=d+1:(m=f.search(this.rules.other.nonSpaceChar),m=m>4?1:m,a=f.slice(m),f=a,m+=d),ee&&this.rules.other.blankLine.test(p)&&(e=e.substring(p.length+1),i=!0),!i){let t=this.rules.other.nextBulletRegex(m),n=this.rules.other.hrRegex(m),r=this.rules.other.fencesBeginRegex(m),i=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(m):this.rules.other.headingBeginRegex(m),o=this.rules.other.htmlBeginRegex(m),s=this.rules.other.blockquoteBeginRegex(m),c=!1,l=this.options.pedantic?-2:-1,u=0,d=0;for(;e;){let h=e.split(`
`,1)[0],g;if(p=h,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,`  `),g=p):g=p.replace(this.rules.other.leadingSpaceTab,e=>ma(e)),r.test(p)||i.test(p)||o.test(p)||s.test(p)||t.test(p)||n.test(p))break;if(g.search(this.rules.other.nonSpaceChar)>=m||!p.trim())a+=`
`+g.slice(m),c=!1;else{if(ee)break;if(l>-2&&d<=a.length){for(let e of a.slice(d).split(`
`)){let t=e.search(this.rules.other.nonSpaceChar);if(l>=0&&t>=0&&(t>=l+4||!this.rules.other.listTextInterrupt.test(e.slice(t))))continue;l=-1;let r=e.includes(`	`)?e:xa(e,n,this.rules),i=r.search(this.rules.other.nonSpaceChar);if(i<0||i>3)continue;let a=r.slice(i);if(!this.rules.other.listTextInterrupt.test(a))l=e.length-a.length,u=r===e?l+4:0;else if("`~<".includes(a[0])){l=-2;break}}d=a.length+1}let e=f;if(!this.options.pedantic&&!a.includes(`
`)&&!f.includes(`	`)&&(e=xa(f,n,this.rules),!e.trim()))break;let t=e.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4;if(t&&l<0||r.test(e)||i.test(e)||o.test(e)||n.test(e))break;if(!this.options.pedantic&&!c){let e=f.replace(this.rules.other.nestedContainerMarkers,``);if(this.rules.block.fences.test(e)||this.rules.block.heading.test(e)||this.rules.block.hr.test(e))break}let s=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(p)&&(t||!p.includes(`	`)&&this.rules.block.lheading.test(`${f}
${p}`))?` `.repeat(t?u:4)+p.trimStart():p,m=!this.options.pedantic&&!c&&g.startsWith(`    `)?this.rules.block.list.exec(f):null;if(m?.[2]){let e=m[1].length,t=m[2].replace(this.rules.other.leadingSpaceTab,t=>ma(t,e)),n=t.search(this.rules.other.nonSpaceChar);n>0&&n<=4&&!this.rules.other.nestedBlockMarker.test(t.slice(n))&&g.search(this.rules.other.nonSpaceChar)>=e+n&&this.rules.other.listInterruptsParagraph.test(g.slice(e+n))&&(s=`    ${g}`)}a+=`
`+s,d=a.length+1,c=!0}ee=!p.trim(),e=e.substring(h.length+1),f=g.slice(m)}}let h=n.slice(l,r());o.loose||(c?o.loose=!0:this.rules.other.doubleBlankLine.test(h)&&(c=!0)),o.items.push({type:`list_item`,raw:h,task:!!this.options.gfm&&this.rules.other.listIsTask.test(a),loose:!1,text:a,tokens:[]})}let l=o.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;o.raw=n.slice(0,r()).trimEnd();let u=[],d=this.lexer.state.top;for(let e of o.items)if(this.lexer.state.top=!1,u.push(this.lexer.inlineQueue.length),e.tokens=this.lexer.blockTokens(e.text,[]),!o.loose){let t=e.tokens.filter(e=>e.type===`space`);o.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}this.lexer.state.top=d;for(let e=0;e<o.items.length;e++){let t=o.items[e],n=t.tokens[0];if(t.task&&(n?.type===`text`||n?.type===`paragraph`)){t.text=t.text.replace(this.rules.other.listReplaceTask,``),n.raw=n.raw.replace(this.rules.other.listReplaceTask,``),n.text=n.text.replace(this.rules.other.listReplaceTask,``);let r=this.lexer.inlineQueue;for(let t=u[e];t<r.length;t++)if(r[t].tokens===n.tokens){r[t].src=r[t].src.replace(this.rules.other.listReplaceTask,``);break}let i=this.rules.other.listTaskCheckbox.exec(t.raw);if(i){let e={type:`checkbox`,raw:i[0]+` `,checked:i[0]!==`[ ]`};t.checked=e.checked,o.loose?t.tokens[0]&&[`paragraph`,`text`].includes(t.tokens[0].type)&&`tokens`in t.tokens[0]&&t.tokens[0].tokens?(t.tokens[0].raw=e.raw+t.tokens[0].raw,t.tokens[0].text=e.raw+t.tokens[0].text,t.tokens[0].tokens.unshift(e)):t.tokens.unshift({type:`paragraph`,raw:e.raw,text:e.raw,tokens:[e]}):t.tokens.unshift(e)}}else t.task&&=!1}if(o.loose)for(let e of o.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return o}}html(e){let t=this.rules.block.html.exec(e);if(t){let n=this.lexer.state.lastToken?.type;if(!this.options.pedantic&&(n===`paragraph`||n===`text`)&&!this.rules.other.htmlBeginRegex(4).test(e))return;let r=aa(t[0]);return{type:`html`,block:!0,raw:r,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:r}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&sa(t[2],`()`)!==-1)return;let e=oa(t[1],this.options.pedantic),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:ia(t[0],`
`),href:n,title:r}}}table(e){let t,n;if(this.options.gfm&&!this.options.pedantic){let r=this.rules.other.tableHeader.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2])||(t=ra(r[1]),n=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`),t.length!==n.length))return}let r=this.rules.block.table.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;t??=ra(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`);let i=this.rules.other.tableContent.test(r[3]??``)?r[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:ia(r[0],`
`),header:[],align:[],rows:[]};if(t.length===n.length){for(let e of n)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<t.length;e++)a.header.push({text:t[e],tokens:this.lexer.inline(t[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(ra(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=(!this.options.pedantic&&this.lexer?.state.lastToken?.type===`def`?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:ia(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t){let n=t[0],r=t[0],i=this.rules.other.textIndentedContinuation.exec(e.slice(n.length));return i&&(n+=i[0],r+=i[0].replace(this.rules.other.codeRemoveIndent,``)),{type:`text`,raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(e){if(e.charCodeAt(0)!==92)return;let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=e.charCodeAt(0);if(t!==91&&t!==33)return;let n=this.rules.inline.link.exec(e);if(n){let t=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&Sa(e,n[1],t,this.rules))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=ia(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=sa(n[2],`()`);if(e===-2)return;if(e>-1){let t=(n[0].indexOf(`!`)===0?5:4)+n[1].length+e;n[2]=n[2].substring(0,e),n[0]=n[0].substring(0,t).trim(),n[3]=``}}let i=ia(n[0].slice(0,-1),`\\`);if((n[0].length-i.length)%2==0)return;let a=n[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=n[3]?n[3].slice(1,-1):``;return this.options.pedantic&&(a=a.trim()),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),ya(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},n[0],this.lexer,this.rules)}}reflink(e,t){let n=e.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e))){let n=r[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&Sa(e,r[1],n,this.rules))return;let i=t[oa(r[2]||r[1],this.options.pedantic)];if(!i){let e=r[0].charAt(0);return{type:`text`,raw:e,text:e}}return ya(r,i,r[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let i=r[0][0],a=n===i,o=t.length-e.length,s=o;for(;!this.options.pedantic&&s>0&&t[s-1]===i;)s--;let c=[...t.slice(Math.max(0,s-2),s)].at(-1)??``,l=c===`*`||c===`_`||!!this.rules.inline.punctuation.exec(c);s<o&&(n=c);let u=s<o?l:n===`*`||n===`_`||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=r[1]||r[3]||``;if(!d||!n||u){let n=[...r[0]].length-1,u,f,p=n,ee=0,m=o-s+n,h=!this.options.pedantic&&!!c.trim()&&(!!d||i===`*`&&!l);if(i!==`*`&&i!==`_`)return;let g=i===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,te=fa(this,t,i),_=t.length-e.length+n;if(te<_)return;t=t.slice(-1*e.length+n);let v=te-_;for(g.lastIndex=0;(r=g.exec(t))!==null&&!(r.index>v);){if(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!u)continue;f=[...u].length;let t=f>p-n;if(r[3]||r[4]){p+=f;continue}if((r[5]||r[6]||h&&t)&&m%3&&!((m+f)%3)){if(a&&(r[5]||r[6]))break;ee+=f;continue}if(p-=f,p>0)continue;f=Math.min(f,f+p+ee);let i=[...r[0]][0].length,o=e.slice(0,n+r.index+i+f);if(Math.min(n,f)%2){let e=o.slice(1,-1);return{type:`em`,raw:o,text:e,tokens:this.lexer.inlineTokens(e)}}let s=o.slice(2,-2);return{type:`strong`,raw:o,text:s,tokens:this.lexer.inlineTokens(s)}}}}codespan(e){if(e.charCodeAt(0)!==96)return;let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=e.charCodeAt(0);if(t!==32&&t!==92&&t!==10)return;let n=this.rules.inline.br.exec(e);if(n)return{type:`br`,raw:n[0]}}del(e,t,n=``){if(e.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim,c=pa(this,t),l=t.length-e.length+n;if(c<l)return;t=t.slice(-1*e.length+n);let u=c-l;for(s.lastIndex=0;(r=s.exec(t))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:e?t[0]:ta(t[0]),escaped:e}}}},wa=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||_r,this.options.tokenizer=this.options.tokenizer||new Ca,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:K,block:Xi.normal,inline:Zi.normal};this.options.pedantic?(t.block=Xi.pedantic,t.inline=Zi.pedantic):this.options.gfm&&(t.block=Xi.gfm,t.inline=this.options.breaks?Zi.breaks:Zi.gfm),this.tokenizer.rules=t}static get rules(){return{block:Xi,inline:Zi}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){let r=new e(n);return t.includes(`\r`)&&(t=t.replace(K.carriageReturn,`
`)),r.inlineTokens(t)}lex(e){e=e.replace(K.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(K.tabCharGlobal,`    `).replace(K.spaceLine,``));let i=1/0,a,o=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===Ca.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let s=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(s))){let i=t.at(-1);(n||i===a&&o)&&i?.type===`paragraph`?(i.raw+=(i.raw.endsWith(`
`)?``:`
`)+r.raw,i.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text,a=i):(t.push(r),a=r),n=s.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,oa(e.slice(n+1,-1),this.options.pedantic))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(`)`);try{return this.#e(e,t)}finally{this.state.linkParenPossible=n}}#e(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`),r=n||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==Ca.prototype.emStrong||this.tokenizer.del!==Ca.prototype.del?this.#r(e):e;if(!n)return this.#t(e,r,t);ua(this.tokenizer,r);try{return this.#t(e,r,t)}finally{da(this.tokenizer)}}#t(e,t,n){let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(t=>(o=t.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if((o=this.tokenizer.escape(e))||(o=this.tokenizer.tag(e))||(o=this.tokenizer.link(e))){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let t=n.at(-1);o.type===`text`&&t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o);continue}let s=e[0];if(s===`*`||s===`_`){let a=t.length-e.length;if(fa(this.tokenizer,t,s)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===s.charCodeAt(0);)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!!o.escaped===this.state.inRawBlock?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:this.state.inRawBlock}),e=e.substring(t),i=s,r=!0;continue}}else if(s===`~`){let a=t.length-e.length;if(pa(this.tokenizer,t)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===126;)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!!o.escaped===this.state.inRawBlock?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:this.state.inRawBlock}),e=e.substring(t),i=s,r=!0;continue}}if((o=this.tokenizer.emStrong(e,t,i))||(o=this.tokenizer.codespan(e))||(o=this.tokenizer.br(e))||(o=this.tokenizer.del(e,t,i))||(o=this.tokenizer.autolink(e))||!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),n.push(o);continue}let c=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(c=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(c)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n}#n(e,t){let{blockSkip:n,tag:r,autolink:i}=this.tokenizer.rules.inline,a=``,o=0,s;for(n.lastIndex=0;s=n.exec(e);){let c=s.index+(s[2]?s[2].length:0),l=s.index+s[0].length;if(e.charAt(c)===`<`){let e=t.slice(c),a=r.exec(e)||i.exec(e);if(!a){n.lastIndex=c+1;continue}l=c+a[0].length,n.lastIndex=l}a+=e.slice(o,c)+`[`+`a`.repeat(l-c-2)+`]`,o=l}return a+e.slice(o)}#r(e){let t=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,n=t=>{let r=t.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,oa(t.slice(r+1,-1),this.options.pedantic)))return t;if(r>1&&t.charAt(0)!==`!`){let i=t.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,n)+`][`+`a`.repeat(t.length-r-2)+`]`}return`[`+`a`.repeat(t.length-2)+`]`};t=t.replace(e,n)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replace(/`/g,`+`)+t:e),t=this.#n(t,e),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t,t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}};function Ta(e,t=!1){let n;for(let r=0;r<e.length;r++){let i=e[r],a=i;if(i.type===`codespan`||i.type===`escape`||t&&i.type===`text`){let e=ea(i.text,!0);e!==i.text&&(a={...i,text:e})}else if(i.type===`link`&&i.autolink){let e=ea(i.text,!0),t=i.tokens,n=t&&(t.length===1&&t[0].type===`text`&&t[0].text===i.text?e===i.text?t:[{...t[0],text:e}]:Ta(t,!0));(e!==i.text||n!==t)&&(a=n===t?{...i,text:e}:{...i,text:e,tokens:n})}else if(`tokens`in i&&i.tokens){let e=Ta(i.tokens,t);e!==i.tokens&&(a={...i,tokens:e})}a===i?n&&n.push(i):(n||=e.slice(0,r),n.push(a))}return n||e}var Ea=class{options;parser;constructor(e){this.options=e||_r}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).trim().match(K.notSpaceStart)?.[0],i=e?e.replace(K.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+ea(r)+`">`+(n?i:ea(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:ea(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${ea(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?ea(n,!0):this.parser.parseInline(r),o=na(e);if(o===null)return a;e=ea(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+ea(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(Ta(r),this.parser.textRenderer));let i=na(e);if(i===null)return ea(n);e=i;let a=`<img src="${ea(e)}" alt="${ea(n)}"`;return t&&(a+=` title="${ea(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:ea(e.text)}},Da=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},Oa=class e{options;renderer;textRenderer;constructor(e){this.options=e||_r,this.options.renderer=this.options.renderer||new Ea,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Da,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,r.type)&&i[r.type]){let e=r,n=i[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n===!1?``:n??``;continue}}let a=r;switch(a.type){case`space`:t+=this.renderer.space(a);break;case`hr`:t+=this.renderer.hr(a);break;case`heading`:t+=this.renderer.heading(a);break;case`code`:t+=this.renderer.code(a);break;case`table`:t+=this.renderer.table(a);break;case`blockquote`:t+=this.renderer.blockquote(a);break;case`list`:t+=this.renderer.list(a);break;case`checkbox`:t+=this.renderer.checkbox(a);break;case`html`:t+=this.renderer.html(a);break;case`def`:t+=this.renderer.def(a);break;case`paragraph`:t+=this.renderer.paragraph(a);break;case`text`:t+=this.renderer.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){t.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let e=a[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}let o=i;switch(o.type){case`escape`:n+=t.text(o);break;case`html`:n+=t.html(o);break;case`link`:n+=t.link(o);break;case`image`:n+=t.image(o);break;case`checkbox`:n+=t.checkbox(o);break;case`strong`:n+=t.strong(o);break;case`em`:n+=t.em(o);break;case`codespan`:n+=t.codespan(o);break;case`br`:n+=t.br(o);break;case`del`:n+=t.del(o);break;case`text`:n+=t.text(o);break;default:{let e=`Token with "`+o.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},ka=class{options;block;constructor(e){this.options=e||_r}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?wa.lex:wa.lexInline}provideParser(e=this.block){return e?Oa.parse:Oa.parseInline}};function Aa(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}var ja=new class{defaults=gr();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Oa;Renderer=Ea;TextRenderer=Da;Lexer=wa;Tokenizer=Ca;Hooks=ka;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(Aa(n,t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)Aa(n,this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)Aa(n,this.walkTokens(e.tokens,t));break}case`list`:{let e=r;Aa(n,this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{if(e[r]){let i=e[r].flat(1/0);Aa(n,this.walkTokens(i,t))}}):e.tokens&&Aa(n,this.walkTokens(e.tokens,t))}}return n}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e&&e.renderer){let n=e.renderer,r=t.renderers[e.name];r?t.renderers[e.name]=function(...e){let t=n.apply(this,e);return t===!1&&(t=r.apply(this,e)),t}:t.renderers[e.name]=n}if(`tokenizer`in e&&e.tokenizer){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new Ea(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new Ca(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new ka;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r];if(i===void 0)continue;let a=t[r];if(ka.passThroughHooks.has(n)){let e=ka.passThroughHooksRespectAsync.has(n);t[r]=function(n){let r=(this&&typeof this==`object`?`options`in this&&this.options?this:`lexer`in this?this.lexer?.options?.hooks:void 0:void 0)??t;if(e&&r.options.async)return(async()=>{let e=await i.call(r,n);return a.call(r,e)})();let o=i.call(r,n);return a.call(r,o)}}else t[r]=function(...e){let n=this&&typeof this==`object`&&this.options?this:t;if(n.options.async)return(async()=>{let t=await i.apply(n,e);return t===!1&&(t=await a.apply(n,e)),t})();let r=i.apply(n,e);return r===!1&&(r=a.apply(n,e)),r}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return Aa(n,r.call(this,e)),t&&Aa(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return wa.lex(e,t??this.defaults)}parser(e,t){return Oa.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&((i.async||i.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(i.hooks)===ka.prototype&&(i.hooks=Object.assign(Object.create(ka.prototype),i.hooks)),i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?wa.lex:wa.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?Oa.parse:Oa.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?wa.lex:wa.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?Oa.parse:Oa.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{let r=n instanceof Error?n:Error(String(n)),i=r.message+`
Please report this to https://github.com/markedjs/marked.`;if(e){let e=`<p>An error occurred:</p><pre>`+ea(i,!0)+`</pre>`;return t?Promise.resolve(e):e}try{r.message=i}catch{}if(t)return Promise.reject(r);throw r}}};function q(e,t){return ja.parse(e,t)}q.options=q.setOptions=function(e){return ja.setOptions(e),q.defaults=ja.defaults,vr(q.defaults),q},q.getDefaults=gr,q.defaults=_r,q.use=function(...e){return ja.use(...e),q.defaults=ja.defaults,vr(q.defaults),q},q.walkTokens=function(e,t){return ja.walkTokens(e,t)},q.parseInline=function(e,t){return ja.parseInline(e,t)},q.Parser=Oa,q.parser=Oa.parse,q.Renderer=Ea,q.TextRenderer=Da,q.Lexer=wa,q.lexer=wa.lex,q.Tokenizer=Ca,q.Hooks=ka,q.parse=q,q.options,q.setOptions,q.walkTokens,q.parseInline,Oa.parse,wa.lex;var Ma=`events/filesys/workspaceChanged`,Na=`events/filesys/workspaceConnected`,Pa=he(`WorkspaceService`),Fa=class{constructor(){this.state={}}getWorkspacePath(){let e=[],t=this,n;for(;t;){e.push(t.getName());let r=t.getParent();r||(n=t),t=r}e.reverse();let r=typeof X?.getWorkspaceSync==`function`?X.getWorkspaceSync():void 0;if(r&&n&&`isDirectChild`in r&&typeof r.isDirectChild==`function`&&r.isDirectChild(n)){let t=r.getFolderNameForDirectory(n);if(t&&e.length>0)return e.length>1?t+`/`+e.slice(1).join(`/`):t}return e.shift(),e.join(`/`)}getWorkspace(){let e=this;for(;e;){let t=e.getParent();if(t)e=t;else break}return e}},Ia=function(e){return e[e.TEXT=0]=`TEXT`,e[e.BINARY=1]=`BINARY`,e}({}),La=function(e){return e[e.BASE64=0]=`BASE64`,e}({}),J=class extends Fa{},Y=class extends Fa{},Ra=class extends J{constructor(e,t){super(),this.contents=e,this.name=t}async getContents(e){return this.contents}async saveContents(e,t){this.contents=e}async size(){return this.contents.length||null}async copyTo(e){throw Error(`Not supported`)}delete(e,t){throw Error(`Not supported`)}async rename(e){throw Error(`Not supported`)}getName(){return this.name}getParent(){}},za=class extends Y{constructor(e,t=`/`){super(),this.displayName=t,this.entriesByName=new Map(e.map(e=>[e.getName(),e]))}getFolderNameForDirectory(e){for(let[t,n]of this.entriesByName)if(n===e)return t}isDirectChild(e){return this.getFolderNameForDirectory(e)!==void 0}getName(){return this.displayName}getParent(){}async listChildren(e){return Array.from(this.entriesByName.values())}async getResource(e,t){let n=e?.replace(/^\/+/,``).trim();if(!n)return null;let r=n.indexOf(`/`),i=r>=0?n.slice(0,r).trim():n.trim(),a=r>=0?n.slice(r+1).trim():``,o=this.entriesByName.get(i);return o?a?o.getResource(a,t):o:null}touch(){for(let e of this.entriesByName.values())e.touch()}async delete(e,t){throw Error(`Delete not supported on workspace root`)}async copyTo(e){throw Error(`Copy not supported on workspace root`)}async rename(e){throw Error(`Rename not supported on workspace root`)}getFolderByName(e){return this.entriesByName.get(e)}},Ba=class extends Y{constructor(e){super(),this.backendType=e.backendType,this.persistedData=e.data,this.name=e.name}getName(){return this.name}getParent(){}async listChildren(e){return[]}async getResource(e,t){throw Error(`Workspace backend "${this.backendType}" is not available in this environment.`)}touch(){}async delete(e,t){throw Error(`Cannot modify workspace folder for missing backend "${this.backendType}".`)}async copyTo(e){throw Error(`Cannot copy from workspace folder for missing backend "${this.backendType}".`)}async rename(e){throw Error(`Cannot rename workspace folder for missing backend "${this.backendType}".`)}};function Va(e){let t=e.data&&typeof e.data==`object`&&e.data.name;return typeof t==`string`&&t.length>0?t:e.type}function Ha(e){return e instanceof Error&&e.message.trim()?e.message:`Could not connect to this workspace folder.`}var Ua=`Could not restore this workspace folder.`,Wa=class extends Y{constructor(e){super(),this.backendType=e.backendType,this.name=e.name,this.reason=e.reason}getFailureReason(){return this.reason}getName(){return this.name}getParent(){}async listChildren(e){return[]}async getResource(e,t){throw Error(`Workspace folder "${this.name}" (${this.backendType}) is unavailable: ${this.reason}`)}touch(){}async delete(e,t){throw Error(`Cannot modify unavailable workspace folder "${this.name}" (${this.backendType}).`)}async copyTo(e){throw Error(`Cannot copy from unavailable workspace folder "${this.name}" (${this.backendType}).`)}async rename(e){throw Error(`Cannot rename unavailable workspace folder "${this.name}" (${this.backendType}).`)}};function Ga(e){return e instanceof Ba||e instanceof Wa}async function Ka(e,t,n,r){let i=Va({type:e,data:t});try{return await n(t)||new Wa({backendType:e,name:i,data:t,reason:Ua})}catch(n){return r?.(n),new Wa({backendType:e,name:i,data:t,reason:Ha(n)})}}var qa=`workspace_data`,Ja=class e{getWorkspaceSync(){return this._currentWorkspace}constructor(){this._currentWorkspace=void 0,this.folders=[],this.contributions=new Map,this.restoredTypes=new Set;let e;this.initPromise=new Promise(t=>{e=t}),this.loadPersistedWorkspace(e)}registerContribution(e){this.contributions.set(e.type,e),this.tryRestoreForContribution(e)}getContributions(){return Array.from(this.contributions.values())}static{this.DEFAULT_INDEXEDDB_FOLDER_NAME=`My Folder`}async tryRestoreForContribution(e){if(await this.initPromise,this.restoredTypes.has(e.type))return;if(this.folders.filter(t=>t.type===e.type).some(e=>!Ga(e.directory))){this.restoredTypes.add(e.type);return}let t=await xe.getObject(qa);if(!t?.folders||!Array.isArray(t.folders)){this.restoredTypes.add(e.type);return}let n=t.folders.filter(t=>t.type===e.type);if(n.length===0){this.restoredTypes.add(e.type);return}this.folders=this.folders.filter(t=>!(t.type===e.type&&Ga(t.directory)));for(let t of n){if(!e.restore)continue;let n=await Ka(e.type,t.data,e.restore,t=>Pa.warn(`Failed to restore folder (${e.type}) on contribution registration:`,t));this.folders.push({type:e.type,data:t.data,directory:n})}if(this.folders.length===0){this.restoredTypes.add(e.type);return}let r=this.buildComposite();this.workspace=Promise.resolve(r),this._currentWorkspace=r??void 0,await this.persistFolders(),r&&(f(Na,r),Pa.debug(`Workspace folders restored for contribution type: ${e.type}`)),this.restoredTypes.add(e.type)}async loadPersistedWorkspace(t){Pa.debug(`Restoring workspace from persistence`);try{let e=await xe.getObject(qa);if(e||(this.workspace=Promise.resolve(void 0),this._currentWorkspace=void 0),e?.folders&&Array.isArray(e.folders)&&e.folders.length>0){let n=e.folders.map(e=>({type:e.type,data:e.data}));await this.resolveFolders(n);let r=this.buildComposite();this.workspace=Promise.resolve(r),this._currentWorkspace=r??void 0,r&&(f(Na,r),Pa.debug(`Workspace restored from persisted folders`)),t();return}if(e&&e.type&&e.data!==void 0){let t=this.contributions.get(e.type);if(t?.restore)try{let n=await t.restore(e.data);if(n){this.folders=[{type:e.type,data:e.data,directory:n}];let t=this.buildComposite();this.workspace=Promise.resolve(t),this._currentWorkspace=t??void 0,this.currentType=e.type,await this.persistFolders(),f(Na,t),Pa.debug(`Workspace restored from legacy format`)}}catch(e){Pa.error(`Failed to restore legacy workspace:`,e)}}this.workspace||(this.workspace=Promise.resolve(void 0),this._currentWorkspace=void 0),t()}finally{if(this.folders.length===0)try{await this.connectFolder({indexeddb:!0,name:e.DEFAULT_INDEXEDDB_FOLDER_NAME}),Pa.debug(`Connected default IndexedDB workspace`)}catch(e){Pa.warn(`Failed to connect default IndexedDB folder`,e)}}}async resolveFolders(e){this.folders=[];for(let t of e){let e=this.contributions.get(t.type);if(!e?.restore){let e=t.data&&typeof t.data==`object`&&t.data.name||`${t.type} (missing)`,n=new Ba({backendType:t.type,name:e,data:t.data});this.folders.push({type:t.type,data:t.data,directory:n});continue}let n=await Ka(t.type,t.data,e.restore,e=>Pa.warn(`Failed to restore folder (${t.type}):`,e));this.folders.push({type:t.type,data:t.data,directory:n})}}buildComposite(){if(this.folders.length!==0)return new za(this.folders.map(e=>e.directory))}async persistFolders(){let e=this.folders.filter(e=>e.type!==`in-memory`&&!this.contributions.get(e.type)?.ephemeral),t=e.length>0?{folders:e.map(e=>({type:e.type,data:e.data}))}:null;await xe.persistObject(qa,t),await xe.persistObject(`workspace`,null),Pa.debug(`Persisted ${e.length} folder(s) (${this.folders.length} connected)`)}async getFolders(){return await this.initPromise,this.folders.map(e=>({name:e.directory.getName(),type:e.type}))}async getFolderInfoForDirectory(e){await this.initPromise;let t=this.folders.find(t=>t.directory===e);if(!t)return;let n=t.data&&typeof t.data==`object`&&t.data.name||t.directory.getName(),r=this.contributions.get(t.type),i=r?.name??t.type;return{name:n,type:t.type,backendName:i,removable:r?.removable!==!1}}async isResourceInCurrentWorkspace(e){await this.initPromise;let t=e;for(;t;){let e=t.getParent();if(!e)return t instanceof Y&&this.folders.some(e=>e.directory===t);t=e}return!1}async updateFolderName(e,t){await this.initPromise;let n=this.folders.find(t=>t.directory===e);if(!n)return;n.data=n.data&&typeof n.data==`object`?{...n.data,name:t}:{name:t},await this.persistFolders();let r=this.buildComposite();this.workspace=Promise.resolve(r),this._currentWorkspace=r??void 0,f(Na,r),Pa.debug(`Updated folder name: ${t}`)}async connectFolder(e){await this.initPromise;let t=Array.from(this.contributions.values()).find(t=>t.canHandle(e));if(!t)throw Error(`No workspace contribution can handle this input`);let n=e?.name??t.type;if(t.singleton&&this.folders.some(e=>e.type===t.type))return Pa.debug(`Workspace already has ${t.type}; reusing`),this.buildComposite();Pa.debug(`Connecting workspace: ${t.type}, ${n}`);let r=await t.connect(e),i=t.persist?await t.persist(r):e;this.folders.push({type:t.type,data:i,directory:r}),await this.persistFolders(),this.currentType=this.folders.length===1?t.type:void 0;let a=this.buildComposite();this.workspace=Promise.resolve(a),this._currentWorkspace=a,f(Na,a);let o=r.getName();return Pa.info(`Workspace connected: ${t.type} (${o})`),a}async disconnectFolder(e){await this.initPromise;let t=this.folders.findIndex(t=>t.directory===e);if(t<0)return;let n=this.folders[t];Pa.debug(`Disconnecting folder: ${n.directory.getName()} (${n.type})`),this.folders.splice(t,1),await this.persistFolders(),this.folders.length>0?this.currentType=this.folders[0].type:(this.currentType=void 0,Pa.info(`Workspace disconnected`));let r=this.buildComposite();this.workspace=Promise.resolve(r),this._currentWorkspace=r??void 0,f(Na,r)}async connectWorkspace(e){return this.connectFolder(e)}async getWorkspace(){if(await this.initPromise,!this.workspace)throw Error(`No workspace connected.`);return await this.workspace}isConnected(){return this.folders.length>0}getWorkspaceType(){return this.currentType}async disconnectWorkspace(){await this.initPromise,this.workspace=Promise.resolve(void 0),this._currentWorkspace=void 0,this.folders=[],this.currentType=void 0,await this.persistFolders(),f(Na,void 0),Pa.info(`Workspace disconnected`)}async copyResource(e,t,n){await this.initPromise;let r=this._currentWorkspace;if(!r)throw Error(`No workspace connected.`);let i=n?.newName??e.getName(),a=t.getWorkspacePath(),o=a?`${a}/${i}`:i,s=async(e,t)=>{n?.onFile?.(t);let i=await e.getContents({blob:!0}),a=await r.getResource(t,{create:!0});if(!a)throw Error(`Failed to create target file: ${t}`);await a.saveContents(i)},c=async(e,t)=>{for(let n of await e.listChildren(!1)){let e=`${t}/${n.getName()}`;n instanceof J?await s(n,e):n instanceof Y&&await c(n,e)}};if(e instanceof J)await s(e,o);else if(e instanceof Y)await c(e,o);else throw Error(`Unsupported resource type for copy operation.`);n?.move&&await e.delete(void 0,!0)}},X=new Ja;x.put(`workspaceService`,X);var Ya=class extends J{constructor(e,t){super(),this.fileHandle=e,this.parent=t}getName(){return this.fileHandle.name}getParent(){return this.parent}async delete(){return this.getParent().delete(this.getName())}async getContents(e){let t=await this.fileHandle.getFile();return!e||e?.contentType==Ia.TEXT?await t.text():e?.encoding==La.BASE64||e?.uri?URL.createObjectURL(t):e?.blob?t:t.stream()}async size(){try{return(await this.fileHandle.getFile()).size}catch{return null}}async saveContents(e,t){let n=await this.fileHandle.createWritable();if(e&&typeof e.pipeTo==`function`)await e.pipeTo(n);else{let t=n.getWriter();try{await t.write(e)}finally{await t.close()}}f(Ma,X.getWorkspaceSync()??this.getWorkspace())}async copyTo(e){let t=await this.getContents({blob:!0});await(await this.getWorkspace().getResource(e,{create:!0})).saveContents(t)}async rename(e){let t=this.getParent();if(!t)throw Error(`Cannot rename root resource`);if(this.getName()!==e){if(!(`move`in this.fileHandle)||typeof this.fileHandle.move!=`function`)throw Error(`File rename not supported in this browser. Please use a browser with File System Access API move() support.`);try{await this.fileHandle.move(e)}catch(e){throw e.name===`NotAllowedError`||e.message?.includes(`not allowed`)||e.message?.includes(`user agent`)?Error(`File rename failed: The operation took too long and user activation expired. Please try again.`):e}await t.listChildren(!0),f(Ma,X.getWorkspaceSync()??this.getWorkspace())}}},Xa=class e extends Y{constructor(e,t){super(),this.dirHandle=e,this.parent=t}getHandle(){return this.dirHandle}getParent(){return this.parent}getName(){return this.dirHandle.name}async listChildren(t=!1){return t||!this.files?(this.loadingPromise||=(async()=>{try{let t={};try{for await(let n of this.dirHandle.values()){let r=n.kind===`file`?new Ya(n,this):new e(n,this);t[r.getName()]=r}}catch(e){if(e.name===`NotFoundError`)return this.files={},[];throw e}return this.files=t,Object.values(this.files)}finally{this.loadingPromise=void 0}})(),this.loadingPromise):Object.values(this.files)}async getResource(t,n){if(!t)throw Error(`No path provided`);let r=t.split(`/`).filter(e=>e.trim()),i=this,a=!1;try{for(let t=0;t<r.length;t++){let o=r[t].trim();if(i instanceof e){if(await i.listChildren(),!i.files)return null;let s=i.files[o];if(s)i=s;else{if(n?.create){if(a=!0,t<r.length-1)try{let t=await i.dirHandle.getDirectoryHandle(o,{create:!0}),n=new e(t,i);i.files[o]=n,i=n,i instanceof e&&await i.listChildren();continue}catch(e){throw e.name===`NotFoundError`?Error(`Directory not found or not accessible: ${r.slice(0,t+1).join(`/`)}`):e}try{let e=new Ya(await i.dirHandle.getFileHandle(o,{create:!0}),i);return i.files[o]=e,e}catch(e){throw e.name===`NotFoundError`?Error(`File not found or not accessible: ${r.join(`/`)}`):e}}return null}}else return null}}finally{a&&f(Ma,X.getWorkspaceSync()??this.getWorkspace())}return i}touch(){f(Ma,X.getWorkspaceSync()??this.getWorkspace())}async delete(t,n=!0){if(!t){let t=this.getParent();return t instanceof e&&(await t.listChildren(),t.files&&delete t.files[this.getName()]),this.files=void 0,this.loadingPromise=void 0,t?.delete(this.getName())}return this.dirHandle.removeEntry(t,{recursive:n}).then(async()=>{this.files&&delete this.files[t],f(Ma,X.getWorkspaceSync()??this.getWorkspace())})}async copyTo(e){for(let t of await this.listChildren()){let n=[e,t.getName()].join(`/`);await t.copyTo(n)}}async rename(e){let t=this.getParent();if(!t)throw Error(`Cannot rename workspace root`);if(this.getName()!==e){if(!(`move`in this.dirHandle)||typeof this.dirHandle.move!=`function`)throw Error(`Directory rename not supported in this browser. Please use a browser with File System Access API move() support.`);try{await this.dirHandle.move(e)}catch(e){throw e.name===`NotAllowedError`||e.message?.includes(`not allowed`)||e.message?.includes(`user agent`)?Error(`Directory rename failed: The operation took too long and user activation expired. Please try again.`):e}await t.listChildren(!0),f(Ma,X.getWorkspaceSync()??this.getWorkspace())}}};X.registerContribution({type:`filesystem`,name:`fs`,canHandle(e){return e&&`kind`in e&&e.kind===`directory`},async connect(e){return new Xa(e)},async restore(e){if(e&&`kind`in e&&e.kind===`directory`)return new Xa(e,void 0)},async persist(e){return e instanceof Xa?e.getHandle():null}});var Za=`app-toolbars-main`,Qa=`app-toolbars-main-right`,$a=`app-toolbars-main-center`,eo=`app-toolbars-bottom`,to=`app-toolbars-bottom-center`,no=`app-toolbars-bottom-end`,ro=`sidebar-main-toolbar`,io=`system-views`,ao=`system.layouts`,oo=`system.attributions`,so=`about.tabs`,co=`editor-area-main`;function lo(e){return`tabsmenu:${e}`}var uo=`sidebar-main`,fo=`sidebar-main-bottom`,po=`sidebar-auxiliary`,mo=`sidebar-auxiliary-bottom`,ho=`panel-bottom`,go=Ce({ABOUT_TABS:()=>so,COMMAND_SAVE:()=>_o,EDITOR_AREA_MAIN:()=>co,HIDE_DOT_RESOURCE:()=>!1,MouseButton:()=>vo,PANEL_BOTTOM:()=>ho,SIDEBAR_AUXILIARY:()=>po,SIDEBAR_AUXILIARY_BOTTOM:()=>mo,SIDEBAR_MAIN:()=>uo,SIDEBAR_MAIN_BOTTOM:()=>fo,SIDEBAR_MAIN_TOOLBAR:()=>ro,SYSTEM_ATTRIBUTIONS:()=>oo,SYSTEM_LAYOUTS:()=>ao,SYSTEM_VIEWS:()=>io,TOOLBAR_BOTTOM:()=>eo,TOOLBAR_BOTTOM_CENTER:()=>to,TOOLBAR_BOTTOM_END:()=>no,TOOLBAR_MAIN:()=>Za,TOOLBAR_MAIN_CENTER:()=>$a,TOOLBAR_MAIN_RIGHT:()=>Qa,tabsMenuTarget:()=>lo}),_o=`command-save`,vo=function(e){return e[e.LEFT=0]=`LEFT`,e[e.MIDDLE=1]=`MIDDLE`,e[e.RIGHT=2]=`RIGHT`,e[e.BACK=3]=`BACK`,e[e.FORWARD=4]=`FORWARD`,e}({}),yo=new class{constructor(){this.tasks=[],this.updateCounter=0}notifyUpdate(){this.updateCounter++,tt.set(this.updateCounter)}run(e,t){let n=this.createProgressMonitor(e);try{this.tasks.push(n),this.notifyUpdate(),t(n)}finally{this.tasks.splice(this.tasks.indexOf(n),1),this.notifyUpdate()}}async runAsync(e,t){let n=this.createProgressMonitor(e);return this.tasks.push(n),this.notifyUpdate(),t(n).finally(()=>{this.tasks.splice(this.tasks.indexOf(n),1),this.notifyUpdate()})}createProgressMonitor(e){return new Proxy({name:e,message:``,currentStep:0,totalSteps:-1,progress:-1},{set:(e,t,n)=>(e[t]=n,this.notifyUpdate(),!0)})}getActiveTasks(){return this.tasks}};x.put(`taskService`,yo);var bo=`language`;function xo(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:t[n]):e}var So=new Set([`en`]),Co=m(So),wo=null;function To(e){let t=!1;for(let n of e){let e=n.toLowerCase().replace(`-`,`_`);So.has(e)||(So.add(e),t=!0)}if(t&&(Co.set(new Set(So)),wo===null)){let e=Eo();e!==Do.get()&&Do.set(e)}}function Eo(){let e=navigator.languages?.length?navigator.languages:[navigator.language||`en`],t=Co.get();for(let n of e){let e=n.split(`-`)[0].toLowerCase();if(t.has(e))return e}return`en`}var Do=m(Eo());async function Oo(){let e=await k.get(bo);wo=e??null,Do.set(e||Eo())}_(Ve,e=>{wo=e?.language??null,Do.set(e?.language||Eo())}),Oo();function ko(e){return{toString:()=>e(),valueOf:()=>e(),[Symbol.toPrimitive]:()=>e(),toJSON:()=>e()}}async function Ao(e,t=!1){let n={};await Promise.all(Object.entries(e).map(async([e,t])=>{let r=await t(),i=r&&`default`in r?r.default:r,a=(e.match(/\.([a-zA-Z-_]+)\.json$/)?.[1]??`en`).toLowerCase().replace(`-`,`_`);n[a]=i})),To(Object.keys(n));let r=e=>{let[t,r]=Do.get().toLowerCase().replace(`-`,`_`).split(`_`),i=r?[`${t}_${r}`,t]:[t];i.push(`en`);for(let t of i){let r=n[t];if(r&&e in r)return r[e]}return e},i=Object.assign({},{then:void 0,catch:void 0,finally:void 0});return new Proxy(i,{get(e,n){if(n in e)return e[n];let i=r(n),a=(e=>xo(r(n),e));return a.toString=()=>t?r(n):i,a.valueOf=()=>t?r(n):i,a[Symbol.toPrimitive]=()=>t?r(n):i,t&&(a.toJSON=()=>r(n)),a}})}var jo=he(`EsmShService`),Mo=new class e{static{this.ESM_SH_BASE=`https://esm.sh`}static{this.GITHUB_PREFIX=`gh/`}static{this.JSR_PREFIX=`jsr/`}static{this.PR_PREFIX=`pr/`}isEsmShUrl(e){try{let t=new URL(e);return t.hostname===`esm.sh`||t.hostname===`raw.esm.sh`}catch{return!1}}isSourceIdentifier(e){return this.isEsmShUrl(e)||this.isHttpUrl(e)?!1:this.parseSource(e)!==null}isHttpUrl(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}parseSource(t){return!t||typeof t!=`string`||(t=t.trim(),this.isHttpUrl(t))?null:t.startsWith(e.GITHUB_PREFIX)?this.parseGitHubSource(t):t.startsWith(e.JSR_PREFIX)?this.parseJsrSource(t):t.startsWith(e.PR_PREFIX)?this.parsePrSource(t):this.parseNpmSource(t)}parseGitHubSource(t){let n=t.substring(e.GITHUB_PREFIX.length).split(`/`);if(n.length<2)return null;let r=n[0],i=n[1],a,o,s,c=i.match(/^(.+?)(@(.+))?$/);return c?(a=c[1],o=c[3],n.length>2&&(s=n.slice(2).join(`/`)),{type:`github`,owner:r,repo:a,version:o,path:s}):null}parseJsrSource(t){let n=t.substring(e.JSR_PREFIX.length);if(!n.startsWith(`@`))return null;let r=n.split(`/`);if(r.length<2)return null;let i=r[0],a=r[1],o,s,c,l=a.match(/^(.+?)(@(.+))?$/);return l?(o=`${i}/${l[1]}`,s=l[3],r.length>2&&(c=r.slice(2).join(`/`)),{type:`jsr`,package:o,version:s,path:c}):null}parsePrSource(t){let n=t.substring(e.PR_PREFIX.length).split(`/`);if(n.length<2)return null;let r=n[0],i=n[1],a,o,s=i.match(/^(.+?)@(.+)$/);return s?(a=s[1],o=s[2]):a=i,{type:`pr`,owner:r,repo:a,commit:o}}parseNpmSource(e){let t=e.split(`/`),n=t[0],r,i,a,o=n.match(/^(.+?)(@(.+))?$/);return o?(r=o[1],i=o[3],t.length>1&&(a=t.slice(1).join(`/`)),{type:`npm`,package:r,version:i,path:a}):null}buildEsmShUrl(t,n){let r=e.ESM_SH_BASE;switch(t.type){case`npm`:r+=`/${t.package}`,t.version&&(r+=`@${t.version}`),t.path&&(r+=`/${t.path}`);break;case`github`:r+=`/${e.GITHUB_PREFIX}${t.owner}/${t.repo}`,t.version&&(r+=`@${t.version}`),t.path&&(r+=`/${t.path}`);break;case`jsr`:r+=`/${e.JSR_PREFIX}${t.package}`,t.version&&(r+=`@${t.version}`),t.path&&(r+=`/${t.path}`);break;case`pr`:r+=`/${e.PR_PREFIX}${t.owner}/${t.repo}`,t.commit&&(r+=`@${t.commit}`)}let i=[];if(n?.deps){let e=Object.entries(n.deps).map(([e,t])=>`${e}@${t}`).join(`,`);i.push(`deps=${encodeURIComponent(e)}`)}return n?.target&&i.push(`target=${encodeURIComponent(n.target)}`),n?.dev&&i.push(`dev`),n?.bundle===!1?i.push(`bundle=false`):n?.bundle===!0&&i.push(`bundle`),i.length>0&&(r+=`?${i.join(`&`)}`),r}normalizeToEsmSh(e,t){if(this.isEsmShUrl(e)||this.isHttpUrl(e))return e;let n=this.parseSource(e);return n?this.buildEsmShUrl(n,t):(jo.warn(`Could not parse source identifier: ${e}`),e)}extractPackageName(e){let t=this.parseSource(e);if(!t)return null;switch(t.type){case`npm`:return t.package||null;case`github`:return`${t.owner}/${t.repo}`;case`jsr`:return t.package||null;case`pr`:return`${t.owner}/${t.repo}`}}isGitHubUrl(e){try{let t=new URL(e);return t.hostname===`github.com`||t.hostname===`www.github.com`}catch{return e.startsWith(`https://github.com/`)||e.startsWith(`http://github.com/`)}}convertGitHubUrlToSource(t){try{let n=new URL(t).pathname.split(`/`).filter(e=>e);if(n.length<2)throw Error(`Invalid GitHub URL format`);let r=n[0],i=n[1].replace(/\.git$/,``),a,o;n.length>2&&(n[2]===`blob`||n[2]===`tree`?(a=n[3]||`main`,n[2]===`blob`&&n.length>4&&(o=n.slice(4).join(`/`))):n[2]===`commit`?a=n[3]:o=n.slice(2).join(`/`));let s=`${e.GITHUB_PREFIX}${r}/${i}`;return a&&(s+=`@${a}`),o&&(s+=`/${o}`),s}catch{let n=t.match(/github\.com\/([^\/]+)\/([^\/]+)/);return n?`${e.GITHUB_PREFIX}${n[1]}/${n[2].replace(/\.git$/,``)}`:t}}async fetchGitHubPackageJson(e){if(e.type!==`github`)throw Error(`Source must be a GitHub source`);let t=`https://raw.githubusercontent.com/${e.owner}/${e.repo}/${e.version||`main`}/package.json`,n=await fetch(t);if(!n.ok)throw Error(`Failed to fetch package.json: ${n.statusText}`);return await n.json()}};x.put(`esmShService`,Mo);var No=`events/extensionsregistry/extensionsConfigChanged`,Po=`extensions`,Fo=`extensions.external`,Z=new class{constructor(){this.extensions={},this.loadedExtensions=new Set,this.loadingPromises=new Map,_(Ve,()=>{this.extensionsSettings=void 0,this.checkExtensionsConfig().then()}),this.loadPersistedExternalExtensions().then(()=>{this.checkExtensionsConfig().then()})}async loadPersistedExternalExtensions(){try{let e=await k.get(Fo);e&&Array.isArray(e)&&e.forEach(e=>{this.extensions[e.id]=e})}catch(e){C.error(`Failed to load persisted external extensions: ${e}`)}}async savePersistedExternalExtensions(){try{let e=Object.values(this.extensions).filter(e=>e.external);await k.set(Fo,e)}catch(e){C.error(`Failed to save persisted external extensions: ${e}`)}}async checkExtensionsConfig(){this.extensionsSettings||(this.extensionsSettings=await k.get(Po),this.extensionsSettings||=(await k.set(Po,[]),await k.get(Po)),f(No,this.extensionsSettings))}registerExtension(e){this.extensions[e.id]=e,C.debug(`Registered extension: ${e.id}`),e.external&&this.savePersistedExternalExtensions().catch(e=>{C.error(`Failed to persist external extension: ${e}`)}),f(No,this.extensionsSettings)}async loadExtensionFromUrl(e,t){C.info(`Loading extension from URL: ${e}...`);try{let n=e,r=`Extension from ${e}`;if(Mo.isSourceIdentifier(e)){let t=Mo.extractPackageName(e);t&&(r=`Extension: ${t}`),n=Mo.normalizeToEsmSh(e),C.debug(`Converted source identifier to esm.sh URL: ${e} -> ${n}`)}let i=t||`url:${n}`;if(this.isEnabled(i))return C.info(`Extension from URL ${n} is already enabled`),i;if(!this.extensions[i]){let t={id:i,name:r,description:`Extension loaded from: ${e}`,url:n};this.registerExtension(t),C.info(`Registered extension from URL: ${i}`)}return await this.enableAsync(i,!1),C.info(`Successfully enabled extension from URL: ${n}`),i}catch(t){throw C.error(`Failed to load extension from URL ${e}: ${t}`),t}}getExtensions(){return Object.values(this.extensions)}async loadEnabledExtensions(){await this.checkExtensionsConfig();let e=(this.extensionsSettings??[]).filter(e=>this.isEnabled(e.id)&&this.extensions[e.id]).map(e=>this.load(e.id).catch(e=>{O(`Extension could not be loaded: `+e.message)}));await Promise.all(e)}isEnabled(e){return this.checkExtensionsConfig(),!!this.extensionsSettings?.find(t=>t.id===e&&t.enabled)}isLoaded(e){return this.loadedExtensions.has(e)}enable(e,t=!1){this.isEnabled(e)||(C.debug(`Loading extension: ${e}`),this.load(e).then(()=>this.updateEnablementAsync(e,!0,t)).catch(t=>{C.error(`Could not load extension: ${e}: ${t}`)}))}async enableAsync(e,t=!1){if(this.isEnabled(e)){if(!this.isLoaded(e)){C.debug(`Extension ${e} is enabled in settings but not loaded; loading now`);try{await this.load(e)}catch(t){throw C.error(`Could not load extension: ${e}: ${t}`),t}}}else{C.debug(`Loading extension: ${e}`);try{await this.load(e),await this.updateEnablementAsync(e,!0,t)}catch(t){throw C.error(`Could not load extension: ${e}: ${t}`),t}}}async ensureExtensionRegistered(e){if(!this.extensions[e]){try{await import(e)}catch(t){C.debug(`Could not side-effect import extension package ${e}: ${t}`)}if(!this.extensions[e])throw Error(`Extension not found: `+e)}}async load(e,t=[]){if(this.loadedExtensions.has(e))return;let n=this.loadingPromises.get(e);if(n)return n;if(t.includes(e)){let n=[...t,e].join(` → `);throw Error(`Circular dependency detected: ${n}`)}this.extensions[e]||await this.ensureExtensionRegistered(e);let r=this.extensions[e];if(!r)throw Error(`Extension not found: `+e);let i=(async()=>{try{if(C.debug(`Loading extension: ${e}`),r.dependencies&&r.dependencies.length>0){let n=[...t,e];for(let e of r.dependencies)await this.load(e,n),this.isEnabled(e)||(await this.updateEnablementAsync(e,!0,!1),C.debug(`Auto-enabled dependency: ${e}`))}let n=await yo.runAsync(`Loading extension: `+r.name,async()=>{if(r.loader)return r.loader();if(r.url){let e=r.url;return Mo.isSourceIdentifier(r.url)&&(e=Mo.normalizeToEsmSh(r.url),C.debug(`Normalized extension URL: ${r.url} -> ${e}`)),import(e)}});if(n?.default instanceof Function)try{let e=n.default(S.getProxy());await Promise.resolve(e)}catch(t){throw C.error(`Error executing extension function for ${e}: ${t}`),t}this.loadedExtensions.add(e)}catch(t){throw this.loadedExtensions.delete(e),t}finally{this.loadingPromises.delete(e)}})();return this.loadingPromises.set(e,i),i}disable(e,t=!1){this.isEnabled(e)&&this.updateEnablementAsync(e,!1,t).catch(t=>{C.error(`Could not persist disable for extension ${e}: ${t}`)})}async updateEnablementAsync(e,t,n){await this.checkExtensionsConfig();let r=this.extensionsSettings?.find(t=>t.id==e);if(r?r.enabled=t:this.extensionsSettings?.push({id:e,enabled:t}),await k.set(Po,this.extensionsSettings),n){let n=this.extensions[e];Le(t?n.name+` enabled.`:n.name+` disabled  - Please restart to take effect`)}f(No,this.extensionsSettings)}};x.put(`extensionRegistry`,Z);var Io=[`alt`,`ctrl`,`meta`,`shift`],Lo={CTRL:`ctrl`,CONTROL:`ctrl`,ALT:`alt`,OPTION:`alt`,SHIFT:`shift`,META:`meta`,CMD:`meta`,COMMAND:`meta`,WIN:`meta`,WINDOWS:`meta`},Ro={ctrl:`Ctrl`,alt:`Alt`,shift:`Shift`,meta:`Cmd`},zo={SPACE:` `,ESC:`ESCAPE`,RETURN:`ENTER`,LEFT:`ARROWLEFT`,RIGHT:`ARROWRIGHT`,UP:`ARROWUP`,DOWN:`ARROWDOWN`,DEL:`DELETE`,INS:`INSERT`,PAGEUP:`PAGEUP`,PAGEDOWN:`PAGEDOWN`},Bo=new Set(Object.keys(Lo));function Vo(e){return zo[e]??e}var Ho=new class{constructor(){this.bindings=new Map,this.enabled=!0,document.addEventListener(`keydown`,this.handleKeyDown.bind(this),!0),this.registerExistingCommandBindings(),_(rt,e=>{e.keyBinding&&this.registerKeyBinding(e.id,e.keyBinding)})}registerExistingCommandBindings(){let e=P.listCommands();Object.values(e).forEach(e=>{e.keyBinding&&this.registerKeyBinding(e.id,e.keyBinding)})}parseKeyBinding(e){if(!e||e.trim()===``)return null;let t=e.toUpperCase().split(`+`).map(e=>e.trim());if(t.length===0)return null;let n=t[t.length-1],r=t.slice(0,-1);if(t.length===1&&Bo.has(n))return null;let i={ctrl:!1,alt:!1,shift:!1,meta:!1};for(let e of r){let t=Lo[e];if(t===void 0)return null;i[t]=!0}return i.key=Vo(n),i}getBindingKey(e){return[...Io.filter(t=>e[t]),e.key.toUpperCase()].join(`+`)}registerKeyBinding(e,t){let n=this.parseKeyBinding(t);if(!n)return C.error(`Invalid key binding: ${t}`),!1;n.commandId=e;let r=this.getBindingKey(n);this.bindings.has(r)||this.bindings.set(r,[]);let i=this.bindings.get(r);if(i.find(t=>t.commandId===e))return C.error(`Key binding ${t} already registered for command ${e}`),!1;let a=i.find(t=>t.commandId!==e);return a?(C.warn(`Key binding ${t} already used by command ${a.commandId}; refusing for ${e}`),!1):(i.push(n),!0)}unregisterKeyBinding(e,t){if(t){let n=this.parseKeyBinding(t);if(n){let t=this.getBindingKey(n),r=this.bindings.get(t);if(r){let n=r.filter(t=>t.commandId!==e);n.length===0?this.bindings.delete(t):this.bindings.set(t,n)}}}else for(let[t,n]of this.bindings.entries()){let r=n.filter(t=>t.commandId!==e);r.length===0?this.bindings.delete(t):this.bindings.set(t,r)}}getKeyBindingsForCommand(e){let t=[];for(let n of this.bindings.values())for(let r of n)r.commandId===e&&t.push(this.formatKeyBinding(r));return t.sort()}formatKeyBinding(e){let t=Io.filter(t=>e[t]).map(e=>Ro[e]),n=e.key.length===1?e.key.toUpperCase():e.key.charAt(0).toUpperCase()+e.key.slice(1).toLowerCase();return t.push(n),t.join(`+`)}handleKeyDown(e){if(!this.enabled)return;let t={commandId:``,key:Vo(e.key.toUpperCase()),ctrl:e.ctrlKey,alt:e.altKey,shift:e.shiftKey,meta:e.metaKey},n=this.getBindingKey(t),r=this.bindings.get(n);if(r&&r.length>0){let t=r[0];e.preventDefault(),e.stopPropagation();let n=P.createExecutionContext({});P.execute(t.commandId,n).then(()=>{C.debug(`Executed command via key binding: ${t.commandId}`)},e=>{let n=e instanceof Error?e.message:String(e);C.error(`Failed to execute command ${t.commandId}: ${n}`)})}}setEnabled(e){this.enabled=e}isEnabled(){return this.enabled}getAllBindings(){let e=new Map;for(let[t,n]of this.bindings)e.set(t,[...n]);return e}clearAll(){this.bindings.clear()}};x.put(`keyBindingManager`,Ho);function Uo(e){return hr.sanitize(e)}function Wo(e,t){return Uo(q.parse(e,{async:!1,...t}))}var Go=class extends yt{constructor(...e){super(...e),this.settingsKey=null}buildDOMTreePath(){let e=[],t=this;for(;t&&t!==document.body&&t!==document.documentElement;){let n=t.getAttribute(`id`);if(n){e.unshift(`#${n}`);break}let r=t.tagName.toLowerCase(),i=t.parentElement;if(!i)break;let a=Array.from(i.children).filter(e=>e.tagName.toLowerCase()===r).indexOf(t);a>=0?e.unshift(`${r}:${a}`):e.unshift(r),t=i}return e.length>0?e.join(` > `):null}initializeSettingsKey(){if(!this.settingsKey){let e=this.tagName.toLowerCase(),t=this.getAttribute(`id`);if(t){this.settingsKey=`${e}:${t}`;return}let n=this.buildDOMTreePath();n&&(this.settingsKey=`${e}:${n}`)}}async getDialogSetting(){if(this.initializeSettingsKey(),this.settingsKey)return await k.getDialogSetting(this.settingsKey)}async setDialogSetting(e){this.initializeSettingsKey(),this.settingsKey&&await k.setDialogSetting(this.settingsKey,e)}},Ko=class extends Go{static{this.styles=[r`
            .dialog-message {
                margin-bottom: 0.5rem;
                color: var(--wa-color-text-normal);
            }
        `]}dispose(){}getResult(){}renderMessage(e,t=!1){if(t){let t=Wo(e);return y`<div class="dialog-message" style="white-space: normal;">${p(t)}</div>`}return y`<div class="dialog-message" style="white-space: pre-line;">${e}</div>`}},qo=he(`DialogService`),Jo=`dialogs`,Yo={id:`ok`,label:`OK`,variant:`primary`},Xo={id:`cancel`,label:`Cancel`,variant:`default`},Zo={id:`close`,label:`Close`,variant:`default`},Qo=null;function $o(){return Qo&&document.body.contains(Qo)||(Qo=document.createElement(`div`),Qo.id=`global-dialog-container`,document.body.appendChild(Qo)),Qo}function es(e){if(e instanceof Element&&e.tagName.toLowerCase()===`wa-dialog`)return e;let t=e instanceof Document||e instanceof DocumentFragment||e instanceof Element||e instanceof ShadowRoot?Array.from(e.children):[];for(let e of t){if(e instanceof Element&&e.tagName.toLowerCase()===`wa-dialog`)return e;if(e instanceof Element&&e.shadowRoot){let t=es(e.shadowRoot);if(t)return t}let t=es(e);if(t)return t}return null}var ts=new class{constructor(){this.contributions=new Map,this.contributionsChangeScheduled=!1,this.loadContributions(),_(qe,e=>{e.target===`dialogs`&&(this.contributionsChangeScheduled||(this.contributionsChangeScheduled=!0,queueMicrotask(()=>{this.contributionsChangeScheduled=!1,this.loadContributions()})))})}loadContributions(){let e=A.getContributions(Jo);this.contributions.clear();for(let t of e)t.id?t.component?!t.onButton&&!t.selfContained?qo.warn(`Dialog contribution "${t.id}" has no onButton callback, skipping`):this.contributions.set(t.id,t):qo.warn(`Dialog contribution "${t.id}" has no component function, skipping`):qo.warn(`Dialog contribution missing id, skipping`)}async open(e,n){let r=this.contributions.get(e);if(!r)throw qo.error(`Dialog "${e}" not found`),Error(`Dialog "${e}" not found`);return new Promise(i=>{let a=$o(),o=!1,s=null,c=async()=>{if(!o){if(o=!0,s)try{await s.dispose()}catch(t){let n=t instanceof Error?t.message:String(t);qo.error(`Error disposing dialog content for "${e}": ${n}`)}try{let e=s?s.getResult():void 0;r.onButton&&await r.onButton(`close`,e,p)}catch(t){let n=t instanceof Error?t.message:String(t);qo.error(`Error executing close callback for dialog "${e}": ${n}`)}t(y``,a),i()}},l=()=>{if(o)return;let e=es(a);e&&e.open!==!1?e.open=!1:c()},u=()=>{c()},d=async t=>{if(r.onButton)try{let e=s?s.getResult():void 0;await r.onButton(t,e,p)!==!1&&l()}catch(t){let n=t instanceof Error?t.message:String(t);qo.error(`Error executing button callback for dialog "${e}": ${n}`),l()}},f=r.buttons&&r.buttons.length>0?r.buttons:[Yo],p={...n,close:l,onAfterHide:u};n&&typeof n==`object`&&(n.close=l,n.onAfterHide=u);let ee=n&&typeof n==`object`&&typeof n.label==`string`?n.label:r.label||e,m=r.selfContained?r.component(p):y`
                <wa-dialog label="${ee}" open @wa-after-hide=${u}>
                    <style>
                        .dialog-service-content {
                            display: flex;
                            flex-direction: column;
                            gap: 1rem;
                            padding: 1rem;
                            min-width: 400px;
                        }
                        
                        .dialog-service-footer {
                            display: flex;
                            gap: 0.5rem;
                            justify-content: flex-end;
                            margin-top: 1rem;
                            padding-top: 1rem;
                            border-top: 1px solid var(--wa-color-neutral-20);
                        }

                        :host-context(.wa-light) .dialog-service-footer {
                            border-top-color: var(--wa-color-neutral-80);
                        }
                    </style>
                    
                    <div class="dialog-service-content" 
                         @dialog-ok=${()=>{let e=f.find(e=>e.id===`ok`);e&&d(e.id)}}
                         @dialog-cancel=${()=>{let e=f.find(e=>e.id===`cancel`);e?d(e.id):l()}}>
                        ${r.component(n)}
                        
                        <div class="dialog-service-footer">
                            ${f.map(e=>y`
                                <wa-button 
                                    data-dialog-button="${e.id}"
                                    variant="${e.variant||`default`}"
                                    ?disabled=${e.disabled}
                                    @click=${()=>d(e.id)}
                                >
                                    ${e.label}
                                </wa-button>
                            `)}
                        </div>
                    </div>
                </wa-dialog>
            `;t(m,a),(async()=>{let e=Array.from(a.querySelectorAll(`*`));for(let t of e)if(t instanceof Ko){await t.updateComplete,s=t;break}})()})}getDialogIds(){return Array.from(this.contributions.keys())}hasDialog(e){return this.contributions.has(e)}};x.put(`dialogService`,ts);var ns=he(`FloatingPanelService`),rs=`floating-panels`,is=480,as=360;function os(e){if(!e.endsWith(`px`))return null;let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:null}var ss=new class{constructor(){this.contributions=new Map,this.floatedParts=new Map,this.rememberedGeometry=new WeakMap,this.contributionsChangeScheduled=!1,this.loadContributions(),_(qe,e=>{e.target===`floating-panels`&&(this.contributionsChangeScheduled||(this.contributionsChangeScheduled=!0,queueMicrotask(()=>{this.contributionsChangeScheduled=!1,this.loadContributions()})))})}loadContributions(){let e=A.getContributions(rs);this.contributions.clear();for(let t of e)t.id?t.component?this.contributions.set(t.id,t):ns.warn(`Floating panel contribution "${t.id}" has no component function, skipping`):ns.warn(`Floating panel contribution missing id, skipping`)}open(e,n){let r=typeof e==`string`?this.contributions.get(e):e;if(!r){let t=typeof e==`string`?e:e.id;throw ns.error(`Floating panel "${t}" not found`),Error(`Floating panel "${t}" not found`)}if(!r.component)throw Error(`Floating panel "${r.id}" has no component`);let i=this.createPanel(r.label,r.persistKey,r.icon),a=()=>this.closeRendered(i),o={...n&&typeof n==`object`?n:{},close:a};return t(r.component(o),i),i.addEventListener(`floating-close`,a,{once:!0}),document.body.appendChild(i),i}toPanel(e,t){let n=this.floatedParts.get(e);if(n?.panel.isConnected)return n.panel.parentNode?.appendChild(n.panel),n.panel;let r={panel:this.createPanel(e.tabContribution?.label||e.id||`View`,void 0,e.tabContribution?.icon),parent:e.parentNode,next:e.nextSibling,width:e.style.width,height:e.style.height,restore:t},i=this.rememberedGeometry.get(e);return r.panel.size(i?.width??os(r.width)??is,i?.height??os(r.height)??as),i&&r.panel.place(i.x,i.y),e.style.width=`100%`,e.style.height=`100%`,this.floatedParts.set(e,r),r.panel.appendChild(e),r.panel.addEventListener(`floating-close`,()=>{this.restorePart(e)},{once:!0}),document.body.appendChild(r.panel),r.panel}getPanelIds(){return Array.from(this.contributions.keys())}hasPanel(e){return this.contributions.has(e)}createPanel(e,t,n){let r=new R;return r.label=e,t&&(r.persistKey=t),n&&(r.icon=n),r}closeRendered(e){e.isConnected&&(t(y``,e),e.remove())}async restorePart(e){let t=this.floatedParts.get(e);if(!t)return;this.floatedParts.delete(e);let n=t.panel.geometry();n.width>0&&n.height>0&&this.rememberedGeometry.set(e,n),e.style.width=t.width,e.style.height=t.height;try{t.restore?await t.restore(e):this.reparent(e,t)}finally{e.parentNode===t.panel&&t.panel.removeChild(e),t.panel.remove()}}reparent(e,t){let{parent:n,next:r,panel:i}=t;n&&r&&r.parentNode===n?n.insertBefore(e,r):n?n.appendChild(e):e.parentNode===i&&i.removeChild(e)}};x.put(`floatingPanelService`,ss);var cs=`.opfs`;async function ls(){if(typeof navigator>`u`||!navigator.storage?.getDirectory)throw Error(`OPFS is not available in this environment`);return await navigator.storage.getDirectory()}var us=class extends Y{constructor(e){super(),this.inner=e}getName(){return cs}getParent(){return this.inner.getParent()}async listChildren(e){return this.inner.listChildren(e)}async getResource(e,t){return this.inner.getResource(e,t)}touch(){this.inner.touch()}async delete(e,t){return this.inner.delete(e,t)}async copyTo(e){return this.inner.copyTo(e)}async rename(e){return this.inner.rename(e)}};X.registerContribution({type:`opfs`,name:`opfs`,singleton:!0,canHandle(e){return e&&typeof e==`object`&&e.opfs===!0},async connect(e){let t=await ls();return new us(new(await(c(async()=>{let{FileSysDirHandleResource:e}=await import(`./fs-access-CyQiKkw6-Z4sXPtJq.js`);return{FileSysDirHandleResource:e}},[]))).FileSysDirHandleResource(t))},async restore(e){if(e&&typeof e==`object`&&e.opfs===!0){let e=await ls();return new us(new(await(c(async()=>{let{FileSysDirHandleResource:e}=await import(`./fs-access-CyQiKkw6-Z4sXPtJq.js`);return{FileSysDirHandleResource:e}},[]))).FileSysDirHandleResource(e))}},async persist(e){return e instanceof us?{opfs:!0}:null}});var ds=`eclipse-docks-workspace-idb`,fs=`files`,ps=null;async function ms(){if(typeof indexedDB>`u`)throw Error(`IndexedDB is not available in this environment`);return ps||=new Promise((e,t)=>{let n=indexedDB.open(ds,1);n.onerror=()=>t(n.error),n.onsuccess=()=>e(n.result),n.onupgradeneeded=e=>{let t=e.target.result;t.objectStoreNames.contains(fs)||t.createObjectStore(fs)}})}async function hs(){let e=`IndexedDB`,t=await X.getFolders(),n=new Set(t.filter(e=>e.type===`indexeddb`).map(e=>e.name));if(!n.has(e))return e;let r=1;for(;n.has(`${e} (${r})`);)r+=1;return`${e} (${r})`}function gs(e){return e?e.split(`/`).filter(Boolean).join(`/`):``}function _s(e,t){let n=gs(e),r=gs(t);return n?r?`${n}/${r}`:n:r}function vs(e,t){let n=gs(t);return n?`${e}/${n}`:e}function ys(e,t){let n=gs(t);return n?`${e}/${n}/`:`${e}/`}async function bs(e,t){let n=(await ms()).transaction(fs,`readonly`).objectStore(fs),r=t?vs(e,t):e;return await new Promise((e,t)=>{let i=n.get(r);i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}async function xs(e,t,n){let r=(await ms()).transaction(fs,`readwrite`).objectStore(fs),i=t?vs(e,t):e;await new Promise((e,t)=>{let a=r.put(n,i);a.onsuccess=()=>e(),a.onerror=()=>t(a.error)})}async function Ss(e,t){let n=(await ms()).transaction(fs,`readwrite`).objectStore(fs),r=t?vs(e,t):e;await new Promise((e,t)=>{let i=n.delete(r);i.onsuccess=()=>e(),i.onerror=()=>t(i.error)})}async function Cs(e,t){let n=(await ms()).transaction(fs,`readwrite`).objectStore(fs),r=vs(e,t),i=r+`/`,a=n.openCursor();await new Promise((e,t)=>{a.onerror=()=>t(a.error),a.onsuccess=t=>{let n=t.target.result;if(!n){e();return}let a=String(n.key);(a===r||a.startsWith(i))&&n.delete(),n.continue()}})}async function ws(e){await Cs(e,``)}async function Ts(e,t,n){let r=(await ms()).transaction(fs,`readwrite`).objectStore(fs),i=vs(e,t),a=vs(e,n),o=r.openCursor(),s=[];await new Promise((e,t)=>{o.onerror=()=>t(o.error),o.onsuccess=t=>{let n=t.target.result;if(!n){e();return}let o=String(n.key);if(o===i||o.startsWith(i+`/`)){let e=o.slice(i.length),t=a+e,c=n.value;s.push(()=>{n.delete(),r.put(c,t)})}n.continue()}});for(let e of s)e()}async function Es(e,t){let n=(await ms()).transaction(fs,`readonly`).objectStore(fs),r=ys(e,t),i=n.openCursor(),a=new Set,o=new Map;await new Promise((e,t)=>{i.onerror=()=>t(i.error),i.onsuccess=t=>{let n=t.target.result;if(!n){e();return}let i=String(n.key),s=n.value;if(!i.startsWith(r)){n.continue();return}let c=i.slice(r.length);if(!c){n.continue();return}let l=c.indexOf(`/`),u=l===-1?c:c.slice(0,l);l===-1?s.type===`dir`?a.add(u):o.set(u,s):a.add(u),n.continue()}});let s=[];for(let e of a)s.push({name:e,entry:{type:`dir`},type:`dir`});for(let[e,t]of o)a.has(e)||s.push({name:e,entry:t,type:`file`});return s}function Ds(e){return e instanceof ks?e.getRootId():``}var Os=class extends J{constructor(e,t){super(),this.path=gs(e),this.parent=t}getName(){let e=this.path.split(`/`);return e[e.length-1]||``}getParent(){return this.parent}getRootId(){return Ds(this.parent)}async delete(){await Ss(this.getRootId(),this.path),f(Ma,X.getWorkspaceSync()??this.getWorkspace())}async getContents(e){let t=await bs(this.getRootId(),this.path),n=t?.content;if(typeof n==`string`){let e=new Blob([n],{type:t?.mimeType||`text/plain`});n=e,t&&(t.content=e,await xs(this.getRootId(),this.path,t))}if(!e||e.contentType===Ia.TEXT)return n?await n.text():``;let r;return r=n||new Blob([],{type:t?.mimeType}),e.blob?r:e.uri?URL.createObjectURL(r):r.stream()}async saveContents(e,t){let n,r;if(e instanceof Blob)n=e,r=e.type||void 0;else if(typeof e==`string`)r=`text/plain`,n=new Blob([e],{type:r});else if(e instanceof ReadableStream){let t=new Response(e);n=await t.blob(),r=t.headers.get(`content-type`)??void 0}else{let t=String(e??``);r=`text/plain`,n=new Blob([t],{type:r})}await xs(this.getRootId(),this.path,{type:`file`,content:n,mimeType:r}),f(Ma,X.getWorkspaceSync()??this.getWorkspace())}async size(){let e=(await bs(this.getRootId(),this.path))?.content;return e?e.size:null}async copyTo(e){let t=await this.getContents({blob:!0}),n=await this.getWorkspace().getResource(e,{create:!0});if(!n)throw Error(`Failed to create target file: ${e}`);await n.saveContents(t)}async rename(e){if(this.getName()===e)return;let t=this.getParent(),n=_s(t instanceof ks?t.getPath():``,e),r=this.getRootId(),i=await bs(r,this.path);if(!i)throw Error(`File not found in IndexedDB`);await Ss(r,this.path),await xs(r,n,i),f(Ma,X.getWorkspaceSync()??this.getWorkspace())}},ks=class e extends Y{constructor(e,t){super(),this.path=gs(e),this.parent=t}getPath(){return this.path}getName(){if(!this.path)return``;let e=this.path.split(`/`);return e[e.length-1]}getParent(){return this.parent}getRoot(){let e=this.getParent();return e?e.getRoot():this}getRootId(){let e=this.getRoot();return e instanceof As?e.getRootId():``}async listChildren(t){let n=await Es(this.getRootId(),this.path),r=[];for(let t of n){let n=_s(this.path,t.name);t.type===`dir`?r.push(new e(n,this)):r.push(new Os(n,this))}return r}async getResource(t,n){if(!t)throw Error(`No path provided`);let r=t.endsWith(`/`),i=t.split(`/`).filter(e=>e.trim()),a=this,o=!1;for(let t=0;t<i.length;t++){let s=i[t],c=t===i.length-1,l=_s(a.getPath(),s),u=this.getRootId(),d=await bs(u,l);if(d){if(c)return r?d.type===`dir`?new e(l,a):null:d.type===`dir`?new e(l,a):new Os(l,a);if(d.type!==`dir`)return null;a=new e(l,a)}else{if(!n?.create)return null;if(c&&!r)return await xs(u,l,{type:`file`,content:new Blob([])}),o=!0,f(Ma,X.getWorkspaceSync()??this.getWorkspace()),new Os(l,a);await xs(u,l,{type:`dir`}),o=!0,a=new e(l,a)}}return o&&f(Ma,X.getWorkspaceSync()??this.getWorkspace()),a}touch(){f(Ma,X.getWorkspaceSync()??this.getWorkspace())}async delete(t,n=!0){if(!t){let t=this.getParent();if(t instanceof e){await t.delete(this.getName());return}return}let r=_s(this.path,t);await Cs(this.getRootId(),r),f(Ma,X.getWorkspaceSync()??this.getWorkspace())}async copyTo(e){for(let t of await this.listChildren(!1)){let n=[e,t.getName()].join(`/`);await t.copyTo(n)}}async rename(t){if(this.getName()===t)return;let n=this.getParent();if(!(n instanceof e))throw Error(`Cannot rename IndexedDB root directory`);let r=this.getPath(),i=_s(n.getPath(),t);await Ts(this.getRootId(),r,i),f(Ma,X.getWorkspaceSync()??this.getWorkspace())}},As=class extends ks{constructor(e,t){super(``),this.displayName=e||`IndexedDB`,this.rootId=t}getRootId(){return this.rootId}getName(){return this.displayName}getParent(){}async rename(e){let t=String(e??``).trim();t&&t!==this.displayName&&(this.displayName=t,await X.updateFolderName(this,t))}};function js(e,t){return new As(e,t)}function Ms(){return typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():`default-`+Math.random().toString(36).slice(2)+Date.now().toString(36)}X.registerContribution({type:`indexeddb`,name:`idb`,canHandle(e){return e&&typeof e==`object`&&e.indexeddb===!0},async connect(e){await ms();let t=e.name&&String(e.name).trim();return new As(t&&t.length>0?t:await hs(),Ms())},async restore(e){if(e&&typeof e==`object`&&e.indexeddb===!0&&e.rootId)return await ms(),new As(e.name&&String(e.name).trim()||`IndexedDB`,String(e.rootId))},async persist(e){return e instanceof As?{indexeddb:!0,name:e.getName(),rootId:e.getRootId()}:null}});async function Ns(e){return e instanceof As&&(await ws(e.getRootId()),!0)}var Ps=`in-memory`,Fs=`in-memory`;function Is(e){return e?e.split(`/`).filter(Boolean).join(`/`):``}function Ls(e,t){let n=Is(e),r=Is(t);return n?r?`${n}/${r}`:n:r}function Rs(){return{kind:`dir`,children:new Map}}function zs(e,t){let n=e.children.get(t);if(!n)return n=Rs(),e.children.set(t,n),n;if(n.kind!==`dir`)throw Error(`Path conflict: ${t} is a file`);return n}function Bs(){f(Ma,X.getWorkspaceSync())}var Vs=class{constructor(){this.tree=Rs()}lookup(e){let t=Is(e);if(!t)return this.tree;let n=this.tree;for(let e of t.split(`/`)){if(!n||n.kind!==`dir`)return;n=n.children.get(e)}return n}ensureDirectory(e){let t=Is(e);if(!t)return;let n=this.tree;for(let e of t.split(`/`))n=zs(n,e)}ensureFileParent(e){let t=Is(e);if(!t)throw Error(`Invalid file path`);let n=t.split(`/`),r=n.pop(),i=this.tree;for(let e of n)i=zs(i,e);return{parent:i,fileName:r}}writeFile(e,t,n){let{parent:r,fileName:i}=this.ensureFileParent(e);r.children.set(i,{kind:`file`,contents:t,mimeType:n})}writeLiveFile(e,t){let{parent:n,fileName:r}=this.ensureFileParent(e);n.children.set(r,{kind:`live`,source:t})}remove(e){let t=Is(e);if(!t){this.clear();return}let n=t.split(`/`),r=n.pop(),i=this.tree;for(let e of n){if(!i||i.kind!==`dir`)return;i=i.children.get(e)}i&&i.kind===`dir`&&i.children.delete(r)}renameTree(e,t){let n=this.lookup(e);if(!n)throw Error(`Missing path: ${e}`);this.remove(e);let r=Is(t).split(`/`),i=r.pop(),a=r.join(`/`);a&&this.ensureDirectory(a);let o=a?this.lookup(a):this.tree;if(!o||o.kind!==`dir`)throw Error(`Invalid rename target`);o.children.set(i,n)}clear(){this.tree.kind===`dir`&&this.tree.children.clear()}},Hs=class extends J{constructor(e,t,n){super(),this.store=e,this.path=t,this.parentDir=n}getRelativePath(){return this.path}getName(){let e=this.path.split(`/`);return e[e.length-1]||this.path}getParent(){return this.parentDir}getWorkspacePath(){return this.path?`${Ps}/${this.path}`:Ps}node(){let e=this.store.lookup(this.path);if(!e||e.kind!==`file`&&e.kind!==`live`)throw Error(`File not found: ${this.path}`);return e}isLive(){return this.store.lookup(this.path)?.kind===`live`}async getContents(e){let t=this.node();if(t.kind===`live`){let n=await t.source.getContents(e);return e?.blob&&!(n instanceof Blob)?new Blob([String(n??``)],{type:t.source.mimeType||`text/plain`}):n}if(e?.blob)return t.contents instanceof Blob?t.contents:new Blob([t.contents],{type:t.mimeType||`text/plain`});if(e?.uri){if(typeof t.contents==`string`&&t.contents.startsWith(`data:`))return t.contents;if(t.contents instanceof Blob)return URL.createObjectURL(t.contents)}return t.contents instanceof Blob?await t.contents.text():t.contents}async saveContents(e,t){if(this.isLive())throw Error(`Live in-memory files are read-only references`);let n=e instanceof Blob&&e.type||this.getMimeType();this.store.writeFile(this.path,e,n),Bs()}async size(){let e=this.node();return e.kind===`live`?await e.source.size():e.contents instanceof Blob?e.contents.size:e.contents.length}getMimeType(){let e=this.node();return e.kind===`live`?e.source.mimeType:e.mimeType}async copyTo(e){let t=X.getWorkspaceSync();if(!t)throw Error(`No workspace`);let n=await t.getResource(e,{create:!0});if(!(n instanceof J))throw Error(`Copy target is not a file`);let r=await this.getContents();await n.saveContents(r)}async delete(e,t){this.parentDir&&await this.parentDir.delete(this.getName())}async rename(e){if(!this.parentDir)throw Error(`Cannot rename without parent`);let t=this.path,n=Ls(this.parentDir.getPath(),e);this.store.renameTree(t,n),Bs()}},Us=class e extends Y{constructor(e,t,n,r=Ps){super(),this.store=e,this.path=t,this.parentDir=n,this.rootName=r}getName(){if(!this.path)return this.rootName;let e=this.path.split(`/`);return e[e.length-1]}getParent(){return this.parentDir}getPath(){return this.path}getWorkspacePath(){return this.path?`${Ps}/${this.path}`:Ps}async listChildren(t){let n=this.store.lookup(this.path);if(!n||n.kind!==`dir`)return[];let r=[];for(let[t,i]of n.children){let n=Ls(this.path,t);i.kind===`dir`?r.push(new e(this.store,n,this,this.rootName)):r.push(new Hs(this.store,n,this))}return r}async getResource(t,n){if(!t)throw Error(`No path provided`);let r=t.endsWith(`/`),i=t.split(`/`).filter(e=>e.trim()),a=this.path,o=this,s=!1;for(let t=0;t<i.length;t++){let c=i[t],l=t===i.length-1,u=Ls(a,c),d=this.store.lookup(u);if(d){if(l)return r||d.kind===`dir`?d.kind===`dir`?new e(this.store,u,o,this.rootName):null:new Hs(this.store,u,o);if(d.kind!==`dir`)return null;o=new e(this.store,u,o,this.rootName),a=u}else{if(!n?.create)return null;if(l&&!r)return this.store.writeFile(u,``,void 0),s=!0,Bs(),new Hs(this.store,u,o);this.store.ensureDirectory(u),s=!0,o=new e(this.store,u,o,this.rootName),a=u}}return s&&Bs(),o}touch(){Bs()}async delete(e,t=!0){e?(this.store.remove(Ls(this.path,e)),Bs()):this.parentDir?await this.parentDir.delete(this.getName()):(this.store.clear(),Bs())}async copyTo(e){for(let t of await this.listChildren(!1))await t.copyTo([e,t.getName()].join(`/`))}async rename(e){if(!this.parentDir)throw Error(`Cannot rename in-memory root`);if(this.getName()===e)return;let t=Ls(this.parentDir.getPath(),e);this.store.renameTree(this.path,t),Bs()}},Ws=class extends Us{constructor(e=Ps){super(new Vs,``,void 0,e||`in-memory`)}getParent(){}ensureDirectoryEntry(e){let t=String(e??``).trim();if(!t||t.includes(`/`))throw Error(`Directory name required (no slashes)`);return this.store.ensureDirectory(t),new Us(this.store,t,void 0,this.getName())}writeLiveFile(e,t){this.store.writeLiveFile(e,t),Bs()}},Gs,Ks,qs=null;function Js(){return Gs||=new Ws(Ps)}function Ys(e){qs=e,Bs()}function Xs(){return qs}var Zs=class extends Y{getName(){return Ps}getParent(){}getWorkspacePath(){return Ps}async listChildren(e){let t=Js();return qs?qs.listChildren(t,e):t.listChildren(e)}async getResource(e,t){let n=Js();return qs?qs.getResource(n,e,t):n.getResource(e,t)}touch(){Bs()}async delete(e,t){e&&(await Js().delete(e,t),Bs())}async copyTo(e){for(let t of await this.listChildren(!1))await t.copyTo([e,t.getName()].join(`/`))}async rename(e){throw Error(`Cannot rename the in-memory mount`)}};function Qs(){return Ks||=new Zs}X.registerContribution({type:Fs,name:`memory`,singleton:!0,canHandle(e){return!(!e||typeof e!=`object`||e.memory!==!0&&e[`in-memory`]!==!0)},async connect(e){return Js(),Qs()},async restore(e){!e||typeof e!=`object`||e.memory!==!0&&e[`in-memory`]},async persist(e){return e instanceof Zs||e instanceof Ws?{memory:!0,name:Ps}:null}});var $s=he(`MarketplaceRegistry`),ec=`events/marketplaceregistry/changed`,tc=`marketplace.catalogUrls`,nc=new class{constructor(){this.catalogUrls=[],this.loadingPromises=new Map,this.loadCatalogUrls().then(()=>{this.refreshCatalogs().catch(e=>{$s.error(`Failed to refresh catalogs on init: ${e.message}`)})})}async loadCatalogUrls(){try{let e=await k.get(tc);this.catalogUrls=Array.isArray(e)?e:[]}catch(e){$s.error(`Failed to load catalog URLs: ${e}`),this.catalogUrls=[]}}async saveCatalogUrls(){await k.set(tc,this.catalogUrls),f(ec,{type:`catalogs`,urls:this.catalogUrls})}async addCatalogUrl(e){if(!this.isValidUrl(e))throw Error(`Invalid catalog URL: ${e}`);if(this.catalogUrls.includes(e))$s.debug(`Catalog URL already exists: ${e}`);else{this.catalogUrls.push(e),await this.saveCatalogUrls(),$s.debug(`Added catalog URL: ${e}`);try{await this.refreshCatalogs()}catch(e){$s.warn(`Failed to refresh catalogs immediately after adding: ${e}`)}}}async addCatalogUrls(e){let t=0;for(let n of e)this.isValidUrl(n)?this.catalogUrls.includes(n)||(this.catalogUrls.push(n),$s.debug(`Added catalog URL: ${n}`),t++):$s.warn(`Skipping invalid catalog URL: ${n}`);if(t!==0){await this.saveCatalogUrls();try{await this.refreshCatalogs()}catch(e){$s.warn(`Failed to refresh catalogs after adding URLs: ${e}`)}}}async removeCatalogUrl(e){let t=this.catalogUrls.indexOf(e);t!==-1&&(this.catalogUrls.splice(t,1),await this.saveCatalogUrls(),$s.info(`Removed catalog URL: ${e}`))}getCatalogUrls(){return[...this.catalogUrls]}isValidUrl(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}async fetchCatalog(e){let t=this.loadingPromises.get(e);if(t)return t;let n=(async()=>{try{let t=await fetch(e,{method:`GET`,headers:{Accept:`application/json`}});if(!t.ok)throw Error(`HTTP ${t.status}: ${t.statusText}`);let n=await t.json();if(!n.extensions||!Array.isArray(n.extensions))throw Error(`Invalid catalog format: extensions array is required`);return{name:n.name,description:n.description,extensions:n.extensions||[]}}catch(t){throw $s.error(`Failed to fetch catalog from ${e}: ${t}`),t}finally{this.loadingPromises.delete(e)}})();return this.loadingPromises.set(e,n),n}async refreshCatalogs(){let e=this.catalogUrls.map(e=>this.fetchCatalog(e).catch(t=>($s.warn(`Failed to refresh catalog ${e}: ${t.message}`),null))),t=await Promise.allSettled(e),n=0;t.forEach(e=>{if(e.status===`fulfilled`&&e.value){let t=e.value;t.extensions&&t.extensions.forEach(e=>{if(!Z.getExtensions().find(t=>t.id===e.id)){let t={...e,external:!0};Z.registerExtension(t),n++}})}}),$s.debug(`Refreshed ${this.catalogUrls.length} catalogs, ${n} extensions registered`),n>0&&$s.info(`Marketplace: ${n} new extension(s) available`),f(ec,{type:`refreshed`})}getMarketplaceExtension(e){let t=Z.getExtensions().find(t=>t.id===e);if(t&&t.external)return t}isMarketplaceExtension(e){let t=Z.getExtensions().find(t=>t.id===e);return t!==void 0&&t.external===!0}};x.put(`marketplaceRegistry`,nc);var Q=he(`AppLoader`);function rc(e){let t=e?.layout??`standard`;return typeof t==`object`?t.id:t}function ic(e){return e instanceof Error?e.message:String(e)}function ac(){let e=window.location.pathname.split(`/`).filter(Boolean);if(e.length===0)return;let t=e[0];if(t&&t!==`index.html`&&!t.endsWith(`.html`))return t}var oc=new class e{constructor(){this.apps=new Map,this.started=!1,this.container=document.body,this.systemRequiredExtensions=new Set}static{this.PREFERRED_APP_KEY=`preferredAppName`}registerApp(e,t){if(t?.hostConfig===!0){let t={name:`@eclipse-docks/app`,version:`0.8.26`,description:`Default app template built on Eclipse Docks. Use as a starting point for downstream applications.`,dependencies:{"@eclipse-docks/core":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Eclipse Docks platform core: registries, services, parts, widgets, and API`},"@eclipse-docks/extension-ai-system":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`AI assistants, chat, and tool execution`},"@eclipse-docks/extension-canvas":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Compile and open workspace canvas.js views, and list canvases registered by extensions`},"@eclipse-docks/extension-catalog":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Browse and checkout resources from a catalog`},"@eclipse-docks/extension-command-palette":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`VS Code-style command palette at the top center for quick command execution (Ctrl+Shift+P)`},"@eclipse-docks/extension-terminal":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`VS Code-style terminal panel with pluggable profiles.`},"@eclipse-docks/extension-unkernel":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Boot Alpine or Debian with unkernel and attach a terminal.`},"@eclipse-docks/extension-cereusdb":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Spatial SQL in the browser (SedonaDB / Apache DataFusion)`},"@eclipse-docks/extension-dataviewer":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Tabular data views, persistence, and CSV/TSV/DuckDB integration`},"@eclipse-docks/extension-duckdb":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`In-browser SQL engine (DuckDB-WASM) for advanced queries, analytics, and Parquet/CSV/JSON.`},"@eclipse-docks/extension-github-service":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`GitHub API integration for releases and repository information`},"@eclipse-docks/extension-howto-system":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Step-by-step workflow system with pre and post condition checks`},"@eclipse-docks/extension-in-browser-ml":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`In-browser machine learning service using transformers.js for specialized tasks (zero-shot classification, embeddings, etc.)`},"@eclipse-docks/extension-md-editor":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`View, edit, and render Markdown (.md) files`},"@eclipse-docks/extension-media-viewer":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`View PDF, image, and HTML files in the browser`},"@eclipse-docks/extension-memory-usage":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Displays JavaScript heap memory usage in the bottom toolbar`},"@eclipse-docks/extension-monaco-editor":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Code editor with syntax highlighting, code completion, and Python execution support`},"@eclipse-docks/extension-notebook":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`View and execute Jupyter-like notebooks (.ipynb) with Python code execution and markdown rendering`},"@eclipse-docks/extension-pglite":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`In-browser PostgreSQL via PGlite`},"@eclipse-docks/extension-plain-editor":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Default lightweight text and hex editor for workspace files`},"@eclipse-docks/extension-pwa":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Service worker update indicator on the main toolbar and install prompt in the center toolbar when the browser supports them.`},"@eclipse-docks/extension-python-runtime":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Pyodide runtime, Python package management, and Run Python Script command`},"@eclipse-docks/extension-rag-system":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Retrieval-Augmented Generation system for document indexing, search and retrieval`},"@eclipse-docks/extension-settings-tree":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Tree-based editor for settings with in-place editing`},"@eclipse-docks/extension-sqleditor":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Generic SQL editor with pluggable backends`},"@eclipse-docks/extension-utils":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Utility commands such as wget, unzip and certificate tools.`},"@eclipse-docks/extension-webdav":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Connect to WebDAV servers (Nextcloud, ownCloud) as workspace folders for cloud storage integration`},"@eclipse-docks/extension-webllm":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`In-Browser LLM inference`},"@eclipse-docks/extension-webmcp":{license:`EPL-2.0`,repository:`https://github.com/eclipse-docks/core`,description:`Exposes app commands as WebMCP tools for browser agents and MCP clients`},"@awesome.me/webawesome":{license:`MIT`,homepage:`https://webawesome.com/`,repository:`https://github.com/shoelace-style/webawesome`,description:`A forward-thinking library of web components.`},"@fortawesome/fontawesome-free":{license:`(CC-BY-4.0 AND OFL-1.1 AND MIT)`,homepage:`https://fontawesome.com`,repository:`https://github.com/FortAwesome/Font-Awesome`,description:`The iconic font, CSS, and SVG framework`},"@fortawesome/fontawesome-svg-core":{license:`MIT`,homepage:`https://fontawesome.com`,repository:`https://github.com/FortAwesome/Font-Awesome`,description:`The iconic font, CSS, and SVG framework`},"@fortawesome/free-solid-svg-icons":{license:`(CC-BY-4.0 AND MIT)`,homepage:`https://fontawesome.com`,repository:`https://github.com/FortAwesome/Font-Awesome`,description:`The iconic font, CSS, and SVG framework`},"@lit-labs/signals":{license:`BSD-3-Clause`,homepage:`https://lit.dev/`,repository:`https://github.com/lit/lit`,description:`JavaScript Signals proposal integration for Lit`},dompurify:{license:`(MPL-2.0 OR Apache-2.0)`,homepage:`https://github.com/cure53/DOMPurify`,repository:`https://github.com/cure53/DOMPurify`,description:`DOMPurify is a DOM-only, super-fast, uber-tolerant XSS sanitizer for HTML, MathML and SVG. It runs as JavaScript and works in all modern browsers, as well as in Node.js (via jsdom). DOMPurify is written by security people who have vast background in web attacks and XSS. Fear not.`},lit:{license:`BSD-3-Clause`,homepage:`https://lit.dev/`,repository:`https://github.com/lit/lit`,description:`A library for building fast, lightweight web components`},marked:{license:`MIT`,homepage:`https://marked.js.org`,repository:`https://github.com/markedjs/marked`,description:`A markdown parser built for speed`},"@agentclientprotocol/sdk":{license:`Apache-2.0`,homepage:`https://github.com/agentclientprotocol/typescript-sdk#readme`,repository:`https://github.com/agentclientprotocol/typescript-sdk`,description:`The Agent Client Protocol (ACP) is a protocol that standardizes communication between *code editors* (interactive programs for viewing and editing source code) and *coding agents* (programs that use generative AI to autonomously modify code).`},"@modelcontextprotocol/client":{license:`Apache-2.0`,homepage:`https://modelcontextprotocol.io`,repository:`https://github.com/modelcontextprotocol/typescript-sdk`,description:`Model Context Protocol implementation for TypeScript - Client package`},"@opencode-ai/models":{license:`MIT`,homepage:`https://models.dev`,repository:`https://github.com/anomalyco/models.dev`,description:`Official typed client for the models.dev API — an open database of AI model capabilities, pricing, and limits`},"@opentelemetry/api":{license:`Apache-2.0`,homepage:`https://github.com/open-telemetry/opentelemetry-js/tree/main/api`,repository:`open-telemetry/opentelemetry-js`,description:`Public API for OpenTelemetry`},"@strands-agents/sdk":{license:`Apache-2.0`,homepage:`https://github.com/strands-agents/harness-sdk#readme`,repository:`https://github.com/strands-agents/harness-sdk`,description:`TypeScript SDK for Strands Agents framework`},openai:{license:`Apache-2.0`,repository:`github:openai/openai-node`,description:`The official TypeScript library for the OpenAI API`},zod:{license:`MIT`,homepage:`https://zod.dev`,repository:`https://github.com/colinhacks/zod`,description:`TypeScript-first schema declaration and validation library with static type inference`},"modern-screenshot":{license:`MIT`,homepage:`https://github.com/qq15725/modern-screenshot`,repository:`https://github.com/qq15725/modern-screenshot`,description:`Quickly generate image from DOM node using HTML5 canvas and SVG`},"@xterm/addon-fit":{license:`MIT`,repository:`https://github.com/xtermjs/xterm.js/tree/master/addons/addon-fit`},"@xterm/xterm":{license:`MIT`,repository:`https://github.com/xtermjs/xterm.js`,description:`Full xterm terminal, in your browser`},unkernel:{license:`MIT AND GPL-2.0-only`,repository:`https://github.com/pithings/unkernel`,description:`Linux on WebAssembly: boot Alpine, Debian or your own aarch64 Linux userland in Node or the browser`},"@cereusdb/full":{license:`Apache-2.0`,homepage:`https://github.com/tobilg/cereusdb#readme`,repository:`https://github.com/tobilg/cereusdb`,description:`Full CereusDB browser package with GEOS, PROJ, GDAL, and S2 geography support`},"@cereusdb/global":{license:`Apache-2.0`,homepage:`https://github.com/tobilg/cereusdb#readme`,repository:`https://github.com/tobilg/cereusdb`,description:`Global CereusDB browser package with GEOS, PROJ, and S2 geography support`},"@cereusdb/minimal":{license:`Apache-2.0`,homepage:`https://github.com/tobilg/cereusdb#readme`,repository:`https://github.com/tobilg/cereusdb`,description:`Minimal CereusDB browser package with GEOS-backed spatial SQL`},"@cereusdb/standard":{license:`Apache-2.0`,homepage:`https://github.com/tobilg/cereusdb#readme`,repository:`https://github.com/tobilg/cereusdb`,description:`Standard CereusDB browser package with GEOS and PROJ support`},papaparse:{license:`MIT`,homepage:`https://www.papaparse.com/`,repository:`https://github.com/mholt/PapaParse`,description:`Fast and powerful CSV parser for the browser that supports web workers and streaming large files. Converts CSV to JSON and JSON to CSV.`},"@duckdb/duckdb-wasm":{license:`MIT`,repository:`https://github.com/duckdb/duckdb-wasm`,description:`DuckDB powered by WebAssembly`},"@huggingface/transformers":{license:`Apache-2.0`,homepage:`https://github.com/huggingface/transformers.js#readme`,repository:`https://github.com/huggingface/transformers.js`,description:`State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!`},"monaco-editor":{license:`MIT`,homepage:`https://github.com/microsoft/monaco-editor`,repository:`https://github.com/microsoft/monaco-editor`,description:`A browser based code editor`},"@electric-sql/pglite":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`PGlite is a WASM Postgres build packaged into a TypeScript client library that enables you to run Postgres in the browser, Node.js and Bun, with no need to install any other dependencies. It is only 3.7mb gzipped.`},"@electric-sql/pglite-age":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`AGE extension for PGlite`},"@electric-sql/pglite-pg_hashids":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`pg_hashids extension for PGlite`},"@electric-sql/pglite-pg_ivm":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`pg_ivm extension for PGlite`},"@electric-sql/pglite-pg_textsearch":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`pg_textsearch extension for PGlite`},"@electric-sql/pglite-pg_uuidv7":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`pg_uuidv7 extension for PGlite`},"@electric-sql/pglite-pgmq":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`pgmq extension for PGlite`},"@electric-sql/pglite-pgtap":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`pgtap extension for PGlite`},"@electric-sql/pglite-pgvector":{license:`Apache-2.0`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`pgvector extension for PGlite`},"@electric-sql/pglite-postgis":{license:`Apache-2.0 AND GPL-2.0-or-later`,homepage:`https://pglite.dev`,repository:`https://github.com/electric-sql/pglite`,description:`PostGIS extension for PGlite`},pyodide:{license:`MPL-2.0`,homepage:`https://github.com/pyodide/pyodide`,repository:`https://github.com/pyodide/pyodide`,description:`The Pyodide JavaScript package`},"@langchain/core":{license:`MIT`,homepage:`https://github.com/langchain-ai/langchainjs/tree/main/langchain-core/`,repository:`git@github.com:langchain-ai/langchainjs`,description:`Core LangChain.js abstractions and schemas`},"@langchain/textsplitters":{license:`MIT`,homepage:`https://github.com/langchain-ai/langchainjs/tree/main/libs/langchain-textsplitters/`,repository:`git@github.com:langchain-ai/langchainjs`,description:`Various implementations of LangChain.js text splitters`},"pdfjs-dist":{license:`Apache-2.0`,homepage:`https://mozilla.github.io/pdf.js/`,repository:`https://github.com/mozilla/pdf.js`,description:`Generic build of Mozilla's PDF.js library.`},rxdb:{license:`Apache-2.0`,homepage:`https://rxdb.info/`,repository:`https://github.com/pubkey/rxdb`,description:`A local-first realtime NoSQL Database for JavaScript applications - https://rxdb.info/`},rxjs:{license:`Apache-2.0`,homepage:`https://rxjs.dev`,repository:`https://github.com/reactivex/rxjs`,description:`Reactive Extensions for modern JavaScript`},jszip:{license:`(MIT OR GPL-3.0-or-later)`,repository:`https://github.com/Stuk/jszip`,description:`Create, read and edit .zip files with JavaScript http://stuartk.com/jszip`},"@mlc-ai/web-llm":{license:`Apache-2.0`,homepage:`https://github.com/mlc-ai/web-llm`,repository:`https://github.com/mlc-ai/web-llm`,description:`Hardware accelerated language model chats on browsers`}},directDependencies:`@eclipse-docks/core.@eclipse-docks/extension-ai-system.@eclipse-docks/extension-canvas.@eclipse-docks/extension-catalog.@eclipse-docks/extension-command-palette.@eclipse-docks/extension-terminal.@eclipse-docks/extension-unkernel.@eclipse-docks/extension-cereusdb.@eclipse-docks/extension-dataviewer.@eclipse-docks/extension-duckdb.@eclipse-docks/extension-github-service.@eclipse-docks/extension-howto-system.@eclipse-docks/extension-in-browser-ml.@eclipse-docks/extension-md-editor.@eclipse-docks/extension-media-viewer.@eclipse-docks/extension-memory-usage.@eclipse-docks/extension-monaco-editor.@eclipse-docks/extension-notebook.@eclipse-docks/extension-pglite.@eclipse-docks/extension-plain-editor.@eclipse-docks/extension-pwa.@eclipse-docks/extension-python-runtime.@eclipse-docks/extension-rag-system.@eclipse-docks/extension-settings-tree.@eclipse-docks/extension-sqleditor.@eclipse-docks/extension-utils.@eclipse-docks/extension-webdav.@eclipse-docks/extension-webllm.@eclipse-docks/extension-webmcp`.split(`.`),nestedDependencies:{"@eclipse-docks/core":[`@awesome.me/webawesome`,`@fortawesome/fontawesome-free`,`@fortawesome/fontawesome-svg-core`,`@fortawesome/free-solid-svg-icons`,`@lit-labs/signals`,`dompurify`,`lit`,`marked`],"@eclipse-docks/extension-ai-system":[`@agentclientprotocol/sdk`,`@modelcontextprotocol/client`,`@opencode-ai/models`,`@opentelemetry/api`,`@strands-agents/sdk`,`openai`,`zod`],"@eclipse-docks/extension-canvas":[`modern-screenshot`],"@eclipse-docks/extension-terminal":[`@xterm/addon-fit`,`@xterm/xterm`],"@eclipse-docks/extension-unkernel":[`unkernel`],"@eclipse-docks/extension-cereusdb":[`@cereusdb/full`,`@cereusdb/global`,`@cereusdb/minimal`,`@cereusdb/standard`],"@eclipse-docks/extension-dataviewer":[`papaparse`],"@eclipse-docks/extension-duckdb":[`@duckdb/duckdb-wasm`],"@eclipse-docks/extension-in-browser-ml":[`@huggingface/transformers`],"@eclipse-docks/extension-md-editor":[`marked`],"@eclipse-docks/extension-monaco-editor":[`monaco-editor`],"@eclipse-docks/extension-notebook":[`marked`],"@eclipse-docks/extension-pglite":[`@electric-sql/pglite`,`@electric-sql/pglite-age`,`@electric-sql/pglite-pg_hashids`,`@electric-sql/pglite-pg_ivm`,`@electric-sql/pglite-pg_textsearch`,`@electric-sql/pglite-pg_uuidv7`,`@electric-sql/pglite-pgmq`,`@electric-sql/pglite-pgtap`,`@electric-sql/pglite-pgvector`,`@electric-sql/pglite-postgis`],"@eclipse-docks/extension-python-runtime":[`pyodide`],"@eclipse-docks/extension-rag-system":[`@langchain/core`,`@langchain/textsplitters`,`pdfjs-dist`,`rxdb`,`rxjs`],"@eclipse-docks/extension-utils":[`jszip`],"@eclipse-docks/extension-webllm":[`@mlc-ai/web-llm`]},marketplaceCatalogUrls:[`https://raw.githubusercontent.com/kispace-io/appspace-marketplace/main/catalogs/extensions.json`,`https://raw.githubusercontent.com/kispace-io/appspace-marketplace/main/catalogs/apps.json`]};e.name===void 0&&(e.name=t.name),e.version===void 0&&(e.version=t.version),e.description===void 0&&(e.description=t.description),e.dependencies===void 0&&(e.dependencies=t.dependencies),e.directDependencies===void 0&&(e.directDependencies=t.directDependencies),e.nestedDependencies===void 0&&(e.nestedDependencies=t.nestedDependencies),e.marketplaceCatalogUrls===void 0&&(e.marketplaceCatalogUrls=t.marketplaceCatalogUrls)}e.name=e.name??`app`,e.version=e.version??`0.0.0`,e.layout=e.layout??`standard`,this.apps.has(e.name)&&Q.warn(`App '${e.name}' is already registered. Overwriting.`),e.marketplaceCatalogUrls?.length&&nc.addCatalogUrls(e.marketplaceCatalogUrls).catch(()=>{}),this.apps.set(e.name,e),t?.defaultAppName&&(this.defaultAppName=t.defaultAppName),t?.container&&(this.container=t.container),t?.autoStart&&!this.started&&this.start()}registerSystemRequiredExtension(e){this.systemRequiredExtensions.add(e)}async start(){if(this.started){Q.debug(`AppLoader already started`);return}this.started=!0;let e=new URLSearchParams(window.location.search).get(`appId`),t=ac();t&&Q.info(`Extracted app ID from current page path: ${t}`);let n=await this.selectAppToLoad({appIdFromUrl:e,appIdFromPath:t});if(!n)throw Error(`No apps registered`);await this.loadApp(n,this.container)}findAppNameBySegment(e){if(this.apps.has(e))return e;for(let t of this.apps.values())if(t.path===e||t.name&&t.name.endsWith(`/`+e))return t.name??void 0}dispatchLoadProgress(e){window.dispatchEvent(new CustomEvent(`app-load-progress`,{detail:{message:e}}))}async loadApp(e,t){let n=this.apps.get(e);if(!n)throw Error(`App '${e}' not found. Make sure it's registered.`);if(this.dispatchLoadProgress(`Starting…`),this.currentApp&&(Q.info(`Disposing current app: ${this.currentApp.name}`),this.currentApp.dispose&&await this.currentApp.dispose(),this.currentApp.extensions&&this.currentApp.extensions.length>0&&(Q.info(`Disabling ${this.currentApp.extensions.length} extensions...`),this.currentApp.extensions.forEach(e=>{Z.disable(e)}))),Ue.applyAppNameRemaps(n.remaps),n.remaps?.length){let e=new Set;for(let t of n.remaps)for(let n of t.targets)e.add(n);for(let t of e){let e=A.getContributions(t);f(qe,{target:t,contributions:e})}}n.contributions&&(Q.info(`Registering app contributions...`),n.contributions.ui&&(n.contributions.ui.forEach(e=>{let t=e.target;t&&A.registerContribution(t,e)}),Q.info(`Registered ${n.contributions.ui.length} UI contributions`)),n.contributions.extensions&&(n.contributions.extensions.forEach(e=>{Z.registerExtension(e)}),Q.info(`Registered ${n.contributions.extensions.length} app extensions`)));let r=new Set(n.extensions||[]);this.systemRequiredExtensions.forEach(e=>r.add(e)),n.extensions=Array.from(r),this.currentApp=n,this.updateDocumentMetadata(n),t&&(this.dispatchLoadProgress(`Rendering layout…`),this.renderApp(t),window.dispatchEvent(new CustomEvent(`app-loaded`,{detail:{appName:n.name}}))),n.extensions.length>0&&(this.dispatchLoadProgress(`Enabling extensions…`),await Promise.all(n.extensions.map(e=>Z.enableAsync(e).catch(t=>{Q.error(`Failed to load extension ${e}: ${ic(t)}`)})))),this.dispatchLoadProgress(`Loading extensions…`),await Z.loadEnabledExtensions(),n.initialize&&(this.dispatchLoadProgress(`Initializing…`),Q.info(`Initializing ${n.name}...`),await n.initialize()),Q.info(`App ${n.name} loaded successfully`),t||window.dispatchEvent(new CustomEvent(`app-loaded`,{detail:{appName:n.name}}))}updateDocumentMetadata(e){if(document.title=e.name??``,e.metadata?.favicon){let t=e.metadata.favicon,n=document.querySelector(`link[rel*='icon']`);n||(n=document.createElement(`link`),n.rel=`icon`,document.head.appendChild(n)),n.type=`image/svg+xml`,n.href=t}}renderApp(e){if(!this.currentApp)throw Error(`No app loaded. Call loadApp() first.`);let n=rc(this.currentApp),r=A.getContributions(ao),i=r.find(e=>e.id===n);if(i||=(Q.warn(`Layout '${n}' not found, falling back to 'standard'`),r.find(e=>e.id===`standard`)),!i)throw Error(`No layout found for layoutId '${n}' and no 'standard' layout registered.`);let a=i.component,o={};if(a&&typeof a==`object`&&`tag`in a&&a.attributes&&(o={...a.attributes}),e.innerHTML=``,typeof a==`string`){let t=document.createElement(a);for(let[e,n]of Object.entries(o))t.setAttribute(e,n);e.appendChild(t)}else if(a&&typeof a==`object`&&`tag`in a){let t=document.createElement(a.tag);for(let[e,n]of Object.entries(o))t.setAttribute(e,n);e.appendChild(t)}else if(typeof a==`function`)t(a(),e);else throw Error(`Layout '${i.id}' has invalid component.`);i.onShow&&requestAnimationFrame(()=>{Promise.resolve(i.onShow()).catch(e=>Q.error(`Layout onShow failed for '${i.id}': ${ic(e)}`))})}getCurrentApp(){return this.currentApp}getRegisteredApps(){return Array.from(this.apps.values())}async getPreferredAppId(){try{return await k.get(e.PREFERRED_APP_KEY)}catch(e){Q.debug(`Failed to get preferred app ID from settings: ${ic(e)}`);return}}async setPreferredAppId(t){if(!this.apps.has(t))throw Error(`App '${t}' not found. Make sure it's registered.`);try{await k.set(e.PREFERRED_APP_KEY,t),this.defaultAppName=t,Q.info(`Set preferred app to: ${t}`)}catch(e){throw Q.error(`Failed to persist preferred app: ${ic(e)}`),e}}getRegisteredLayouts(){return A.getContributions(ao)}getCurrentLayoutId(){return rc(this.currentApp)}async selectAppToLoad(e){let{appIdFromUrl:t,appIdFromPath:n}=e;if(t){let e=this.findAppNameBySegment(t)??t;if(this.apps.has(e))return Q.info(`Loading app specified by URL parameter 'appId': ${e}`),e;Q.warn(`App '${t}' from URL parameter not found`)}if(n){let e=this.findAppNameBySegment(n);if(e)return Q.info(`Loading app from URL path: ${n}`),e;Q.debug(`App for path '${n}' not found, continuing search`)}let r=await this.getPreferredAppId();if(r&&this.apps.has(r))return Q.info(`Loading preferred app from settings: ${r}`),r;if(this.defaultAppName&&this.apps.has(this.defaultAppName))return this.defaultAppName;this.defaultAppName&&Q.warn(`Default app '${this.defaultAppName}' not found`);let i=this.getRegisteredApps();if(i.length>0)return i[0].name}};x.put(`appLoaderService`,oc);var sc=class extends Ko{constructor(...e){super(...e),this.message=``,this.defaultValue=``,this.markdown=!1,this.inputValue=``}static{this.styles=[...Ko.styles,r`
            wa-input {
                width: 100%;
            }
        `]}async firstUpdated(e){super.firstUpdated(e),this.inputValue=this.defaultValue,await this.updateComplete;let t=this.shadowRoot?.querySelector(`wa-input`);if(t){let e=t.shadowRoot?.querySelector(`input`);e&&(e.focus(),e.select())}}getResult(){return this.inputValue}handleInput(e){this.inputValue=e.target.value}handleKeyDown(e){e.key===`Enter`?(e.preventDefault(),this.dispatchEvent(new CustomEvent(`dialog-ok`,{bubbles:!0,composed:!0}))):e.key===`Escape`&&(e.preventDefault(),this.dispatchEvent(new CustomEvent(`dialog-cancel`,{bubbles:!0,composed:!0})))}render(){return y`
            ${this.renderMessage(this.message,this.markdown)}
            <wa-input
                value="${this.inputValue}"
                @input=${this.handleInput}
                @keydown=${this.handleKeyDown}
                autofocus
            ></wa-input>
        `}};T([b({type:String})],sc.prototype,`message`,void 0),T([b({type:String,attribute:`default-value`})],sc.prototype,`defaultValue`,void 0),T([b({type:Boolean})],sc.prototype,`markdown`,void 0),T([v()],sc.prototype,`inputValue`,void 0),sc=T([a(`docks-prompt-dialog-content`)],sc),A.registerContribution(Jo,{id:`prompt`,label:`Input`,buttons:[Yo,Xo],component:e=>e?y`
            <docks-prompt-dialog-content 
                .message="${e.message}"
                .defaultValue="${e.defaultValue}"
                .markdown="${e.markdown}"
            ></docks-prompt-dialog-content>
        `:y`<div>Error: No prompt dialog state</div>`,onButton:async(e,t,n)=>(n&&(e===`ok`?n.resolve(t||``):n.resolve(null)),!0)});async function cc(e,t=``,n=!1){return new Promise(r=>{ts.open(`prompt`,{message:e,defaultValue:t,markdown:n,resolve:r})})}var lc=class extends Ko{constructor(...e){super(...e),this.fields=[],this.message=``,this.markdown=!1,this.values={},this.validationError=``}static{this.styles=[...Ko.styles,r`
            .form-fields {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                min-width: 22rem;
            }

            .field label {
                display: flex;
                flex-direction: column;
                gap: 0.25rem;
                font-size: var(--wa-font-size-s);
            }

            .field-label {
                font-weight: 500;
                color: var(--wa-color-text-normal);
            }

            wa-input {
                width: 100%;
            }

            .validation-error {
                color: var(--wa-color-danger-600, #dc2626);
                font-size: var(--wa-font-size-s);
            }
        `]}async firstUpdated(e){super.firstUpdated(e);let t={};for(let e of this.fields)t[e.name]=e.value??``;this.values=t,await this.updateComplete,((this.shadowRoot?.querySelector(`wa-input`))?.shadowRoot?.querySelector(`input`))?.focus()}getResult(){return{...this.values}}setValidationError(e){this.validationError=e}updateField(e,t){this.values={...this.values,[e]:t},this.validationError&&=``}handleKeyDown(e){e.key===`Enter`?(e.preventDefault(),this.dispatchEvent(new CustomEvent(`dialog-ok`,{bubbles:!0,composed:!0}))):e.key===`Escape`&&(e.preventDefault(),this.dispatchEvent(new CustomEvent(`dialog-cancel`,{bubbles:!0,composed:!0})))}render(){return y`
            ${this.message?this.renderMessage(this.message,this.markdown):null}
            <div class="form-fields" @keydown=${this.handleKeyDown}>
                ${this.fields.map(e=>y`
                        <div class="field">
                            <label>
                                <span class="field-label">${e.label}</span>
                                <wa-input
                                    type=${e.type??`text`}
                                    .value=${this.values[e.name]??``}
                                    placeholder=${e.placeholder??``}
                                    @input=${t=>this.updateField(e.name,t.target.value)}
                                ></wa-input>
                            </label>
                        </div>
                    `)}
                ${this.validationError?y`<div class="validation-error">${this.validationError}</div>`:null}
            </div>
        `}};T([b({attribute:!1})],lc.prototype,`fields`,void 0),T([b({type:String})],lc.prototype,`message`,void 0),T([b({type:Boolean})],lc.prototype,`markdown`,void 0),T([v()],lc.prototype,`values`,void 0),T([v()],lc.prototype,`validationError`,void 0),lc=T([a(`docks-form-dialog-content`)],lc);function uc(e){return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.trim()]))}function dc(){return document.querySelector(`docks-form-dialog-content`)}function fc(e,t){for(let n of e)if(n.required!==!1&&!t[n.name]?.trim())return`${n.label} is required.`;return null}A.registerContribution(Jo,{id:`form`,label:`Form`,buttons:[Yo,Xo],component:e=>e?y`
            <docks-form-dialog-content
                .message=${e.message??``}
                .markdown=${e.markdown??!1}
                .fields=${e.fields}
            ></docks-form-dialog-content>
        `:y`<div>Error: No form dialog state</div>`,onButton:async(e,t,n)=>{if(!n)return!0;if(e===`ok`){let e=uc(t??{}),r=fc(n.fields,e);if(r)return dc()?.setValidationError(r),!1;n.resolve(e)}else n.resolve(null);return!0}});function pc(e){return new Promise(t=>{ts.open(`form`,{...e,resolve:t})})}async function mc(e){let t=await pc(e);if(!t)throw Error(`Cancelled`);return t}var hc=class extends Ko{constructor(...e){super(...e),this.message=``,this.markdown=!1}render(){return y`
            ${this.renderMessage(this.message,this.markdown)}
        `}};T([b({type:String})],hc.prototype,`message`,void 0),T([b({type:Boolean})],hc.prototype,`markdown`,void 0),hc=T([a(`docks-info-dialog-content`)],hc),A.registerContribution(Jo,{id:`info`,label:`Information`,buttons:[Yo],component:e=>e?y`
            <docks-info-dialog-content 
                .message="${e.message}"
                .markdown="${e.markdown}"
            ></docks-info-dialog-content>
        `:y`<div>Error: No info dialog state</div>`,onButton:async(e,t,n)=>(n&&n.resolve&&n.resolve(),!0)});async function gc(e,t,n=!1){return new Promise(r=>{ts.open(`info`,{title:e,message:t,markdown:n,resolve:r})})}var _c=class extends Ko{constructor(...e){super(...e),this.message=``,this.markdown=!1}getResult(){return!1}render(){return y`
            ${this.renderMessage(this.message,this.markdown)}
        `}};T([b({type:String})],_c.prototype,`message`,void 0),T([b({type:Boolean})],_c.prototype,`markdown`,void 0),_c=T([a(`docks-confirm-dialog-content`)],_c),A.registerContribution(Jo,{id:`confirm`,label:`Confirm`,buttons:[Yo,Xo],component:e=>e?y`
            <docks-confirm-dialog-content 
                .message="${e.message}"
                .markdown="${e.markdown}"
            ></docks-confirm-dialog-content>
        `:y`<div>Error: No confirm dialog state</div>`,onButton:async(e,t,n)=>(n&&(e===`ok`?n.resolve(!0):n.resolve(!1)),!0)});async function vc(e,t=!1){return new Promise(n=>{ts.open(`confirm`,{message:e,markdown:t,resolve:n})})}var yc=class extends Ko{constructor(...e){super(...e),this.title=``,this.message=``,this.markdown=!1,this.actions=[],this.currentTitle=``,this.currentMessage=``,this.dialogElement=null}async firstUpdated(e){super.firstUpdated(e),this.currentTitle=this.title,this.currentMessage=this.message,await this.updateComplete;let t=this.closest(`wa-dialog`);t&&(this.dialogElement=t,this.updateDialogLabel());let n=this.closest(`.dialog-service-content`);if(n){let e=n.parentElement?.querySelector(`.dialog-service-footer`);e&&(e.style.display=`none`)}}updated(e){super.updated(e),e.has(`title`)&&(this.currentTitle=this.title,this.updateDialogLabel()),e.has(`message`)&&(this.currentMessage=this.message)}updateDialogLabel(){this.dialogElement&&this.dialogElement.setAttribute(`label`,this.currentTitle)}updateDialog(e,t,n){this.currentTitle=e,this.currentMessage=t,this.actions=[...n],this.updateDialogLabel(),this.requestUpdate()}handleActionClick(e){e.callback()}handleClose(){this.resolveCallback&&this.resolveCallback();let e=this.closest(`wa-dialog`);e&&e.open!==!1&&(e.open=!1)}static{this.styles=[...Ko.styles,r`
            :host {
                display: block;
            }

            :host-context(.dialog-service-content) {
                padding: 0;
            }
            
            .dialog-content {
                display: flex;
                flex-direction: column;
                gap: 1rem;
                min-width: 400px;
                max-width: 600px;
                height: 500px;
                padding: 1rem;
            }
            
            .dialog-scroller {
                flex: 1;
                overflow-y: auto;
            }
            
            .dialog-actions {
                display: flex;
                gap: 0.5rem;
                justify-content: space-between;
                margin-top: 0.5rem;
            }
            
            .dialog-actions-left,
            .dialog-actions-right {
                display: flex;
                gap: 0.5rem;
            }
        `]}render(){let e=this.actions.filter(e=>e.label!==`Close`),t=this.actions.filter(e=>e.label===`Close`);return y`
            <div class="dialog-content">
                <wa-scroller class="dialog-scroller">
                    ${this.renderMessage(this.currentMessage,this.markdown)}
                </wa-scroller>
                
                <div class="dialog-actions">
                    <div class="dialog-actions-left">
                        ${e.map(e=>y`
                            <wa-button 
                                variant="${e.variant||`default`}"
                                ?disabled=${e.disabled}
                                @click=${()=>this.handleActionClick(e)}
                            >
                                ${e.label}
                            </wa-button>
                        `)}
                    </div>
                    <div class="dialog-actions-right">
                        ${t.map(e=>y`
                            <wa-button 
                                variant="${e.variant||`primary`}"
                                @click=${()=>{this.handleActionClick(e),this.handleClose()}}
                            >
                                ${e.label}
                            </wa-button>
                        `)}
                    </div>
                </div>
            </div>
        `}};T([b({type:String})],yc.prototype,`title`,void 0),T([b({type:String})],yc.prototype,`message`,void 0),T([b({type:Boolean})],yc.prototype,`markdown`,void 0),T([v()],yc.prototype,`actions`,void 0),T([v()],yc.prototype,`currentTitle`,void 0),T([v()],yc.prototype,`currentMessage`,void 0),yc=T([a(`docks-navigable-info-dialog-content`)],yc),A.registerContribution(Jo,{id:`navigable-info`,label:`Information`,buttons:[Zo],component:e=>{if(!e)return y`<div>Error: No navigable info dialog state</div>`;let t=y`
            <docks-navigable-info-dialog-content 
                .title="${e.title}"
                .message="${e.message}"
                .markdown="${e.markdown}"
            ></docks-navigable-info-dialog-content>
        `;return(async()=>{let t=document.querySelector(`docks-navigable-info-dialog-content`);t&&(await t.updateComplete,t.actions=e.actions||[],t.resolveCallback=e.resolve,e.updateDialogRef&&(e.updateDialogRef.current=(e,n,r)=>{t.updateDialog(e,n,r)}))})(),t},onButton:async(e,t,n)=>n&&e===`close`&&n.resolve?(n.resolve(),!0):!1});async function bc(e,t,n,r=!1){return new Promise(i=>{let a={};ts.open(`navigable-info`,{title:e,message:t,actions:n,markdown:r,resolve:i,updateDialogRef:a}),n.updateDialog=(e,t,n)=>{a.current&&a.current(e,t,n)}})}var xc=class extends Ko{constructor(...e){super(...e),this.mode=`either`,this.selectedPath=null,this.rootNodes=[],this.loading=!1,this.loadError=null}static{this.styles=[...Ko.styles,r`
      :host {
        min-width: 0;
        overflow-x: hidden;
        display: block;
      }

      .dialog-body {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        min-width: 0;
        min-height: 320px;
        max-height: 600px;
        overflow-x: hidden;
      }

      .browser-container {
        flex: 1;
        min-height: 240px;
        min-width: 0;
        overflow: hidden;
        overflow-x: hidden;
      }

      .browser-container wa-tree {
        min-width: 0;
        overflow-x: hidden;
      }

      .tree-label {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }

      .selection-info {
        font-size: 0.85em;
        opacity: 0.8;
      }
    `]}async doInitUI(){await this.loadWorkspaceTree()}firstUpdated(e){super.firstUpdated?.(e);let t=this.closest(`wa-dialog`);t&&t.setAttribute(`label`,this.dialogTitle)}updated(e){if(super.updated?.(e),e.has(`mode`)){let e=this.closest(`wa-dialog`);e&&e.setAttribute(`label`,this.dialogTitle)}}get dialogTitle(){return this.mode===`file`?`Choose a file`:this.mode===`directory`?`Choose a directory`:`Choose a file or directory`}getResult(){return this.selectedPath==null?null:`/`+this.selectedPath}async loadWorkspaceTree(){this.loading=!0,this.loadError=null;try{let e=await X.getWorkspace();if(!e){this.rootNodes=[];return}let t=await e.listChildren(!1),n=[];for(let e of t)n.push(await this.resourceToTreeNode(e,!1));n.sort((e,t)=>e.label.localeCompare(t.label)),this.rootNodes=n}catch(e){let t=e instanceof Error?e.message:String(e);this.loadError=t,this.rootNodes=[]}finally{this.loading=!1,await this.selectFirstFolder()}}async resourceToTreeNode(e,t=!0){let n=e instanceof J,r={resource:e,label:e.getName(),leaf:n,children:[]};if(e instanceof Y&&t){for(let t of await e.listChildren(!1))r.children.push(await this.resourceToTreeNode(t,!1));r.children.sort((e,t)=>e.label.localeCompare(t.label))}return r}workspacePath(e){let t=e.getWorkspacePath();return typeof t==`string`?t:null}async selectFirstFolder(){if(this.mode!==`directory`||this.selectedPath)return;let e=this.rootNodes.find(e=>e.resource instanceof Y);if(!e)return;this.selectedPath=this.workspacePath(e.resource),await this.updateComplete;let t=this.renderRoot.querySelectorAll(`wa-tree-item`);for(let e of t){let t=e.model;if(t&&this.isSelected(t)){e.selected=!0;return}}}isSelected(e){return this.selectedPath!=null&&this.workspacePath(e.resource)===this.selectedPath}handleSelectionChange(e){let t=e.detail&&e.detail.selection||[];if(!t||t.length===0){this.selectedPath=null,this.requestUpdate();return}let n=t[0]?.model?.resource;if(!n){this.selectedPath=null,this.requestUpdate();return}let r=n instanceof Y,i=n instanceof J;if(this.mode===`file`&&!i)this.selectedPath=null,this.requestUpdate();else if(this.mode===`directory`&&i){let e=n.getParent?.();this.selectedPath=e?e.getWorkspacePath():null,this.requestUpdate()}else this.mode===`directory`&&!r?(this.selectedPath=null,this.requestUpdate()):(this.selectedPath=this.workspacePath(n),this.requestUpdate())}renderTreeNode(e){return y`
      <wa-tree-item .model=${e} ?leaf=${e.leaf} .selected=${this.isSelected(e)}>
        ${e.label}
        ${e.children.map(e=>this.renderTreeNode(e))}
      </wa-tree-item>
    `}render(){return y`
      <div class="dialog-body">
        ${this.loadError?this.renderMessage(this.loadError,!1):null}

        <div class="browser-container">
          ${this.loading?y`<div>Loading workspace…</div>`:this.rootNodes.length>0?y`
                    <wa-tree @wa-selection-change=${e=>this.handleSelectionChange(e)}>
                      ${this.rootNodes.map(e=>this.renderTreeNode(e))}
                    </wa-tree>
                  `:y`<div>No workspace folders.</div>`}
        </div>

        <div class="selection-info">
          ${this.selectedPath?`Selected path: ${this.selectedPath}`:`No path selected yet.`}
        </div>
      </div>
    `}};T([b({type:String})],xc.prototype,`mode`,void 0),T([v()],xc.prototype,`selectedPath`,void 0),T([v()],xc.prototype,`rootNodes`,void 0),T([v()],xc.prototype,`loading`,void 0),T([v()],xc.prototype,`loadError`,void 0),xc=T([a(`docks-filebrowser-dialog`)],xc),A.registerContribution(Jo,{id:`filebrowser-dialog`,label:`Select Path`,buttons:[Yo,Xo],component:e=>y`<docks-filebrowser-dialog .mode=${e?.mode??`either`}></docks-filebrowser-dialog>`,onButton:async(e,t,n)=>(n&&(e===`ok`?n.resolve(t||null):n.resolve(null)),!0)});function Sc(e=`either`){return new Promise(t=>{ts.open(`filebrowser-dialog`,{resolve:t,mode:e})})}var Cc=`view.filebrowser`,wc=`view.logTerminal`,Tc=`toolbar.info`,Ec=`toolbar.fastViews`,Dc=`toolbar.languageSelector`,Oc=`toolbar.layoutSwitcher`,kc=`toolbar.themeSwitcher`,Ac=`toolbar.fullscreen`,jc=`toolbar.activePartName`,Mc=`toolbar.tasks`,Nc=`toolbar.toasts`,Pc=`sidebar.toolbar.extensions`,Fc=`system.icons.default`,Ic=`about.tab.release`,Lc=`about.tab.packages`,Rc=`about.tab.attributions`,zc=`attribution.eclipse-docks`,Bc=`attribution.font-awesome`,Vc=`contextmenu.filebrowser.rename`,Hc=`contextmenu.filebrowser.delete`,Uc=class extends Go{},Wc=class e extends Uc{constructor(...e){super(...e),this.scrollMode=`scroller`,this.dirty=!1,this.isEditor=!1,this.embedded=!1,this.autoSave=!1,this.autoSaveDelay=1e3,this.releaseOnDisconnect=!1,this.autoSaveRunning=!1,this.autoSaveEpoch=0,this.onContentContextMenu=async e=>{let t=this.renderRoot.querySelector(`docks-contextmenu`);t&&await t.show({x:e.clientX,y:e.clientY},e)&&e.preventDefault()}}getCommandStack(){return this.commandStack}renderToolbar(){return n}activateContainingTab(){let e=this,t=null,n=null;for(;e;){let r=e.tagName?.toLowerCase();if(r===`wa-tab-panel`&&(t=e.getAttribute(`name`)),r===`docks-tabs`){n=e;break}let i=e.parentElement;if(i)e=i;else{let t=e.getRootNode();e=t instanceof ShadowRoot?t.host:null}}n&&t!=null&&t!==``&&n.activate(t)}renderContextMenu(){return n}renderContent(){return n}getToolbarTarget(){let e=this.tabContribution?.editorId??this.id??this.tabContribution?.name;return e?`toolbar:${e}`:void 0}getContextMenuTarget(){let e=this.tabContribution?.editorId??this.id??this.tabContribution?.name;return e?`contextmenu:${e}`:void 0}syncIsEditorCapability(){let t=this.save!==e.prototype.save;t!==this.isEditor&&(this.isEditor=t)}maybeActivateForCoupledEditors(){let t=this.tabContribution?.coupledEditors;if(!t?.length)return;let n=$e.get();if(!(n instanceof e))return;let r=n.tabContribution?.editorId;r&&t.includes(r)&&this.activateContainingTab()}render(){let e=this.getToolbarTarget(),t=this.getContextMenuTarget(),r=this.tabContribution?.toolbar!==!1,i=this.tabContribution?.contextMenu!==!1,a=this.scrollMode,o=this.isEditor?[`system.editors`,`.system.editors`]:[],s=this.renderContent(),c=a===`scroller`?y`
                <wa-scroller class="part-content-scroll" orientation="vertical">
                    <div class="part-content-inner">${s}</div>
                </wa-scroller>
            `:y`<div class="part-content-inner">${s}</div>`;return y`
            <div class="part-shell">
                ${r?y`
                    <docks-toolbar
                        class="part-toolbar"
                        id=${u(e)}
                        .scopeTokens=${o}
                        .partToolbarRenderer=${()=>this.renderToolbar()}>
                    </docks-toolbar>
                `:n}
                <div class="part-content ${a===`native`?`native-scroll`:``}" @contextmenu=${i?this.onContentContextMenu:void 0}>
                    ${c}
                </div>
                ${i?y`
                    <docks-contextmenu
                        id=${u(t)}
                        .scopeTokens=${o}
                        .partContextMenuRenderer=${()=>this.renderContextMenu()}>
                    </docks-contextmenu>
                `:n}
            </div>
        `}updated(e){super.updated(e),this.syncIsEditorCapability(),e.has(`tabContribution`)&&this.maybeActivateForCoupledEditors(),e.has(`dirty`)&&e.get(`dirty`)!==void 0&&this.dispatchEvent(new CustomEvent(`dirty`,{detail:this.dirty,bubbles:!0}))}doClose(){}disconnectedCallback(){this.flushAutoSave(),super.disconnectedCallback()}close(){this.flushAutoSave(),this.doClose()}connectedCallback(){super.connectedCallback(),this.syncIsEditorCapability(),queueMicrotask(()=>this.syncIsEditorCapability()),this.watch($e,()=>this.maybeActivateForCoupledEditors())}save(){}isDirty(){return this.dirty}markDirty(e){this.dirty=e,et.set(null),et.set(this),j.set(null),j.set(this),e&&this.autoSaveEpoch++,this.queueAutoSave()}queueAutoSave(){this.autoSaveTimer!==void 0&&(clearTimeout(this.autoSaveTimer),this.autoSaveTimer=void 0),this.autoSave&&this.dirty&&(this.autoSaveTimer=setTimeout(()=>{this.autoSaveTimer=void 0,this.runAutoSave()},this.autoSaveDelay))}flushAutoSave(){this.autoSaveTimer!==void 0&&(clearTimeout(this.autoSaveTimer),this.autoSaveTimer=void 0),this.runAutoSave()}runAutoSave(){if(!this.autoSave||!this.dirty)return;if(this.autoSaveRunning){this.queueAutoSave();return}this.autoSaveRunning=!0;let e=this.autoSaveEpoch,t;try{t=this.save()}catch(t){console.error(t),this.finishAutoSave(e);return}Promise.resolve(t).catch(e=>console.error(e)).finally(()=>this.finishAutoSave(e))}finishAutoSave(e){this.autoSaveRunning=!1,this.autoSave&&this.dirty&&this.autoSaveEpoch!==e&&this.queueAutoSave()}static{this.baseStyles=r`
        :host {
            display: block;
        }

        .part-shell {
            display: grid;
            grid-template-rows: auto minmax(0, 1fr);
            height: 100%;
            width: 100%;
            position: relative;
            overflow: hidden;
        }

        .part-toolbar {
            grid-row: 1;
            min-height: 0;
            min-width: 0;
            max-width: 100%;
            overflow: hidden;
        }

        .part-content {
            grid-row: 2;
            min-height: 0;
            overflow: hidden;
            position: relative;
        }

        .part-content.native-scroll {
            overflow: auto;
        }

        .part-content-scroll {
            width: 100%;
            height: 100%;
        }

        .part-content-inner {
            height: 100%;
            min-height: 100%;
        }

        :host([embedded]) {
            height: auto;
        }

        :host([embedded]) .part-shell {
            height: auto;
            overflow: visible;
            grid-template-rows: auto;
        }

        :host([embedded]) .part-content {
            overflow: visible;
            min-height: 0;
        }

        :host([embedded]) .part-content-inner {
            height: auto;
            min-height: 0;
        }

    `}static finalizeStyles(t){let n=super.finalizeStyles(t);return[e.baseStyles,...n]}};T([b()],Wc.prototype,`dirty`,void 0),T([b({attribute:!1})],Wc.prototype,`tabContribution`,void 0),T([b({type:Boolean,attribute:!1})],Wc.prototype,`isEditor`,void 0),T([b({type:Boolean,reflect:!0})],Wc.prototype,`embedded`,void 0);var Gc=he(`ReleaseHistory`);async function Kc(e){if(!e)return[];if(typeof e!=`function`)return e;try{return await e()}catch(e){return Gc.error(`Failed to load release history from app: ${e instanceof Error?e.message:String(e)}`),[]}}function qc(e,t){return e.replace(/^v/i,``)===t.replace(/^v/i,``)}function Jc(e,t){let n=t.replace(/^v/i,``).split(`.`).map(Number),r=e.replace(/^v/i,``).split(`.`).map(Number);for(let e=0;e<Math.max(n.length,r.length);e++){let t=n[e]||0,i=r[e]||0;if(i>t)return!0;if(i<t)return!1}return!1}var Yc=class extends Wc{constructor(...e){super(...e),this.scrollMode=`none`,this.appVersion=`0.0.0`,this.releases=[],this.currentReleaseIndex=0}static{this.styles=[r`
            .release-panel {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                padding: 0.75rem;
                box-sizing: border-box;
            }

            .release-body {
                white-space: normal;
            }
        `]}doInitUI(){this.load()}async load(){let e=oc.getCurrentApp();this.appVersion=e?.version??`0.0.0`,this.releases=await Kc(e?.releaseHistory);let t=this.releases.findIndex(e=>qc(e.tag_name,this.appVersion));this.currentReleaseIndex=t>=0?t:0,this.notifyChanged()}getNavState(){return{hasMultiple:this.releases.length>1,atOldest:this.currentReleaseIndex>=this.releases.length-1,atNewest:this.currentReleaseIndex<=0}}showOlder(){this.currentReleaseIndex<this.releases.length-1&&(this.currentReleaseIndex+=1,this.notifyChanged())}showNewer(){this.currentReleaseIndex>0&&(--this.currentReleaseIndex,this.notifyChanged())}notifyChanged(){this.dispatchEvent(new CustomEvent(`release-history-changed`,{bubbles:!0,composed:!0}))}renderContent(){let e=this.releases[this.currentReleaseIndex];if(!e)return y`<div class="release-panel">No release history available.</div>`;let t=qc(e.tag_name,this.appVersion),n=!t&&Jc(e.tag_name,this.appVersion),r=e.body?Wo(e.body):``;return y`
            <div class="release-panel">
                <p>
                    <strong>Version:</strong> ${e.tag_name}${t?` (Current)`:``}
                </p>
                <p>
                    <strong>Released:</strong>
                    <wa-format-date
                        .date=${e.published_at}
                        month="short"
                        day="numeric"
                        year="numeric"
                    ></wa-format-date>
                </p>
                ${n?y`
                        <wa-callout variant="warning">
                            <wa-icon slot="icon" name="triangle-exclamation"></wa-icon>
                            A newer release is available than the version you are running.
                            Use <strong>Update Available</strong> in the toolbar when it appears.
                        </wa-callout>
                    `:``}
                ${r?y`<div class="release-body">${p(r)}</div>`:``}
            </div>
        `}};T([v()],Yc.prototype,`appVersion`,void 0),T([v()],Yc.prototype,`releases`,void 0),T([v()],Yc.prototype,`currentReleaseIndex`,void 0),Yc=T([a(`docks-release-history`)],Yc);var Xc={hasMultiple:!1,atOldest:!0,atNewest:!0},Zc=class extends Ko{constructor(...e){super(...e),this.label=``,this.activeTab=null,this.releaseNav=Xc,this.onReleaseHistoryChanged=()=>{this.syncReleaseNav()}}static{this.styles=[...Ko.styles,r`
            :host {
                display: block;
            }

            wa-dialog {
                --width: 600px;
            }

            wa-dialog::part(body) {
                display: flex;
                flex-direction: column;
                min-height: 0;
                overflow: hidden;
            }

            .dialog-body {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                min-width: 32rem;
                height: min(70vh, 36rem);
                min-height: min(70vh, 36rem);
                overflow: hidden;
            }

            .dialog-body docks-tabs {
                flex: 1 1 auto;
                min-height: 0;
                overflow: hidden;
            }

            .dialog-footer {
                display: flex;
                gap: 0.5rem;
                justify-content: flex-end;
                width: 100%;
            }
        `]}firstUpdated(e){super.firstUpdated(e),this.addEventListener(`release-history-changed`,this.onReleaseHistoryChanged),this.updateComplete.then(()=>{this.attachTabListener(),this.syncActiveTab(),this.syncReleaseNav()})}disconnectedCallback(){this.removeEventListener(`release-history-changed`,this.onReleaseHistoryChanged),super.disconnectedCallback()}attachTabListener(){let e=this.getAboutTabs()?.shadowRoot?.querySelector(`wa-tab-group`);e&&!e.hasAttribute(`data-version-info-listener`)&&(e.setAttribute(`data-version-info-listener`,``),e.addEventListener(`wa-tab-show`,e=>{let t=e.detail?.name;t&&(this.activeTab=t)}))}getAboutTabs(){return this.renderRoot.querySelector(`docks-tabs`)}getReleaseHistory(){let e=this.getAboutTabs()?.getTabPart(Ic);return e instanceof Yc?e:null}syncActiveTab(){let e=this.getAboutTabs()?.shadowRoot?.querySelector(`wa-tab-group`);this.activeTab=e?.getAttribute(`active`)||e?.active||null}syncReleaseNav(){this.releaseNav=this.getReleaseHistory()?.getNavState()??Xc}handleClose(){let e=this.renderRoot.querySelector(`wa-dialog`);e&&e.open!==!1?e.open=!1:this.close?.()}handleAfterHide(){this.onAfterHide?.()}showOlderRelease(){this.getReleaseHistory()?.showOlder()}showNewerRelease(){this.getReleaseHistory()?.showNewer()}render(){let e=oc.getCurrentApp(),t=this.activeTab===`about.tab.release`&&this.releaseNav.hasMultiple;return y`
            <wa-dialog
                label=${this.label}
                open
                light-dismiss
                with-footer
                @wa-after-hide=${this.handleAfterHide}
            >
                <div class="dialog-body">
                    ${e?.description?y`<small>${e.description}</small>`:``}
                    <docks-tabs id=${so} fill-height></docks-tabs>
                </div>
                <div slot="footer" class="dialog-footer">
                    ${t?y`
                            <wa-button
                                variant="default"
                                ?disabled=${this.releaseNav.atOldest}
                                @click=${this.showOlderRelease}
                            >
                                ← Previous
                            </wa-button>
                            <wa-button
                                variant="default"
                                ?disabled=${this.releaseNav.atNewest}
                                @click=${this.showNewerRelease}
                            >
                                Next →
                            </wa-button>
                        `:n}
                    <wa-button variant="primary" @click=${this.handleClose}>Close</wa-button>
                </div>
            </wa-dialog>
        `}};T([b({type:String})],Zc.prototype,`label`,void 0),T([b({attribute:!1})],Zc.prototype,`close`,void 0),T([b({attribute:!1})],Zc.prototype,`onAfterHide`,void 0),T([v()],Zc.prototype,`activeTab`,void 0),T([v()],Zc.prototype,`releaseNav`,void 0),Zc=T([a(`docks-version-info-dialog`)],Zc),A.registerContribution(Jo,{id:`version-info`,label:`About`,selfContained:!0,component:e=>y`
        <docks-version-info-dialog
            .label=${e?.label??``}
            .close=${e?.close}
            .onAfterHide=${e?.onAfterHide}
        ></docks-version-info-dialog>
    `});function Qc(){let e=oc.getCurrentApp();return ts.open(`version-info`,{label:`About ${e?.name??``} - ${e?.version??`0.0.0`}`})}function $c(e){if(e.localName!==`wa-dropdown`)return!1;let t=e;return t.open===!0||t.hasAttribute(`open`)}function el(e){let t=e.composedPath().filter(e=>e instanceof Element);if(t.length>0)return t;if(!(e.target instanceof Element))return[];let n=[],r=e.target;for(;r;){n.push(r);let e=r.getRootNode();r=e instanceof ShadowRoot?e.host:r.parentElement}return n}function tl(e){if($c(e))return!0;if(e.localName!==`wa-dropdown-item`)return!1;let t=e.closest(`wa-dropdown`);if(t&&$c(t))return!0;let n=e.getRootNode();return n instanceof ShadowRoot&&n.host instanceof Element&&$c(n.host)}function nl(e){return el(e).some(tl)}function rl(e){e.cancelable&&nl(e)&&e.preventDefault()}var il=!1;function al(){il||typeof document>`u`||(il=!0,document.addEventListener(`contextmenu`,rl,{capture:!0}))}function ol(e,t){if(e instanceof Element){t(e),e.shadowRoot&&ol(e.shadowRoot,t);for(let n of e.children)ol(n,t)}else if(e instanceof DocumentFragment)for(let n of e.children)ol(n,t)}function sl(e){let t=[];return ol(e,e=>{e.localName===`wa-dropdown-item`&&t.push(e)}),t}function cl(e,t){queueMicrotask(()=>{for(let n of sl(t))n!==e&&n.submenuOpen&&(n.submenuOpen=!1)})}var ll=150;function ul(e,t,n,r,i){let a=`Toolbar ${e??`default`}`,o=n.filter(t=>t.slot===e&&r(t)&&Ye(t)),s=e===`start`?y`<slot name="start"></slot>`:e===`end`?y`<slot name="end"></slot>`:y`<slot></slot>`;return y`
        <wa-button-group orientation=${t} label=${a}>
            ${s}
            ${o.map(i)}
        </wa-button-group>
    `}var dl=class extends Go{constructor(...e){super(...e),this.position=`start`,this.orientation=`horizontal`,this.align=`start`,this.size=`s`,this.scopeTokens=[],this.partToolbarContent=void 0,this.partToolbarRenderer=void 0,this.contributions=[],this.compact=!1,this.resizeObserver=null,this.resizeDebounceTimer=null,this.overflowCheckScheduled=!1,this.onResize=()=>{this.resizeDebounceTimer!==null&&clearTimeout(this.resizeDebounceTimer),this.resizeDebounceTimer=setTimeout(()=>{this.resizeDebounceTimer=null,this.updateCompactFromSpace()},ll)}}updateCompactFromSpace(){let e=this.shadowRoot?.querySelector(`.toolbar-items`);if(!e)return;let t=e.scrollWidth>e.clientWidth;this.compact!==t&&(this.compact=t)}scheduleOverflowCheck(){this.overflowCheckScheduled||(this.overflowCheckScheduled=!0,requestAnimationFrame(()=>{this.overflowCheckScheduled=!1,this.updateCompactFromSpace()}))}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(this.onResize),this.resizeObserver.observe(this)}disconnectedCallback(){this.resizeObserver?.disconnect(),this.resizeObserver=null,this.resizeDebounceTimer!==null&&(clearTimeout(this.resizeDebounceTimer),this.resizeDebounceTimer=null),super.disconnectedCallback()}updated(e){super.updated?.(e),this.compact||this.scheduleOverflowCheck()}willUpdate(e){super.willUpdate?.(e),e.has(`scopeTokens`)&&this.refreshContributions()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`id`&&t!==n&&this.refreshContributions()}doBeforeUI(){this.refreshContributions(),_(qe,e=>{let t=this.getAttribute(`id`);t&&this.matchesTarget(t,e.target)&&this.refreshContributions()})}refreshContributions(){let e=this.getAttribute(`id`);e?this.loadContributions(e):this.contributions=[]}matchesTarget(e,t){if(t===e)return!0;if(!e.includes(`:`))return!1;let[n]=e.split(`:`);if(t===`${n}:*`)return!0;let r=t.split(`:`);if(r.length===2){let t=r[1];if(this.scopeTokens.includes(t))return e.startsWith(`${n}:`)}return!1}loadContributions(e){let t=A.getContributions(e);if(!e.includes(`:`)){this.contributions=t;return}let[n]=e.split(`:`),r=`${n}:*`,i=A.getContributions(r),a=[];for(let e of this.scopeTokens){let t=`${n}:${e}`,r=A.getContributions(t);a.push(...r)}this.contributions=[...i,...a,...t]}isToolbarItem(e){return`command`in e||`component`in e}contributionCreator(e){if(`command`in e){let t=e,n=!this.compact&&!!t.showLabel;return y`
                <wa-button @click=${()=>void this.executeCommand(t.command,t.params||{})}
                           title=${t.label}
                           ?disabled="${Xe(t)}"
                           appearance="plain" size=${this.size}>
                    ${L(t.icon,{label:t.label})}
                    ${n?t.label:``}
                </wa-button>
            `}if(`component`in e){let t=e.component;return t instanceof Function?t():p(t)}return y`<span>unknown contribution type: ${typeof e}</span>`}render(){let e=this.partToolbarRenderer?this.partToolbarRenderer():this.partToolbarContent?this.partToolbarContent:``,t=this.orientation===`vertical`?`column`:`row`,n={start:`flex-start`,center:`center`,end:`flex-end`},r=this.contributionCreator.bind(this),i=this.isToolbarItem.bind(this);return y`
            <div class="toolbar-items" style=${l({"flex-direction":t,"align-items":n[this.align],"justify-content":this.position})}>
                ${ul(`start`,this.orientation,this.contributions,i,r)}
                ${e}
                ${ul(void 0,this.orientation,this.contributions,i,r)}
                ${ul(`end`,this.orientation,this.contributions,i,r)}
            </div>
        `}static{this.styles=r`
        :host {
            display: flex;
            flex-direction: row;
            min-width: 0;
            max-width: 100%;
            overflow: hidden;
            --wa-form-control-padding-inline: var(--wa-space-2xs);
        }

        :host([orientation="vertical"]) {
            flex-direction: column;
            min-height: 0;
            max-height: 100%;
        }

        .toolbar-items {
            display: flex;
            flex: 1;
            min-width: 0;
            max-width: 100%;
            overflow: hidden;
            gap: var(--wa-space-2xs);
        }

        /* Part-provided labels that should yield space to action buttons. */
        .toolbar-title {
            flex: 1 1 0;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-size: 0.875rem;
            font-weight: 500;
            padding: 0 0.25rem;
        }
    `}};T([b()],dl.prototype,`position`,void 0),T([b({reflect:!0})],dl.prototype,`orientation`,void 0),T([b({reflect:!0})],dl.prototype,`align`,void 0),T([b({reflect:!0})],dl.prototype,`size`,void 0),T([b({attribute:!1})],dl.prototype,`scopeTokens`,void 0),T([b({attribute:!1})],dl.prototype,`partToolbarContent`,void 0),T([b({attribute:!1})],dl.prototype,`partToolbarRenderer`,void 0),T([v()],dl.prototype,`contributions`,void 0),T([v()],dl.prototype,`compact`,void 0),dl=T([a(`docks-toolbar`)],dl);function fl(e){let t=e.getAttribute(`data-params`);if(!t)return{};try{return JSON.parse(t)}catch{return{}}}function pl(e){return e.getAttribute(`data-cmd`)||e.getAttribute(`value`)||void 0}function ml(e){let t=e.detail?.item;if(!t||t.disabled||t.hasAttribute(`disabled`))return;let n=pl(t);n&&P.execute(n,P.createExecutionContext(fl(t)))}function hl(e){return t=>{Je(e.disabled,!1)||(t.stopPropagation(),e.action?.(t))}}function gl(e){if(!e)return n;let t=Ho.getKeyBindingsForCommand(e);return t.length===0?n:y`<span slot="details">${t[0]}</span>`}function _l(e){let t=e.icon??``,r=e.params&&Object.keys(e.params).length>0?JSON.stringify(e.params):void 0;return y`
        <wa-dropdown-item
            slot=${e.slot??n}
            variant=${e.variant??`default`}
            value=${e.cmd??n}
            data-cmd=${e.cmd??n}
            data-params=${r??n}
            ?disabled=${Je(e.disabled,!1)}
            @click=${e.action?hl(e):n}>
            ${t?L(t,{label:e.title??e.label,slot:`icon`}):n}
            ${e.label}
            ${gl(e.cmd)}
        </wa-dropdown-item>
    `}function vl(e,t){return Ye(e)?_l({cmd:e.command,icon:e.icon,label:e.label,params:e.params,disabled:e.disabled,slot:t?.slot}):n}function yl(e,t){if(`command`in e)return vl(e,t);if(`component`in e){if(!Ye(e))return n;let t=e.component;return t instanceof Function?t():y`${p(t)}`}return n}function bl(e,t){let r=A.getContributions(e).map(e=>yl(e,t)).filter(e=>e!==n);return y`${r}`}function xl(e){return y`
        <wa-dropdown-item ?disabled=${Je(e.disabled,!1)}>
            ${e.icon?L(e.icon,{label:e.title??e.label,slot:`icon`}):n}
            ${e.label}
            ${bl(e.contributionTarget,{slot:`submenu`})}
        </wa-dropdown-item>
    `}var Sl=class extends Go{constructor(...e){super(...e),this.scopeTokens=[],this.partContextMenuRenderer=void 0,this.contributions=[],this.isOpen=!1,this.menuPosition={x:0,y:0},this.virtualAnchor={getBoundingClientRect:()=>{let{x:e,y:t}=this.menuPosition;return new DOMRect(e,t,0,0)}},this.dropdownRef=d(),this.boundHandleDocumentPointerDown=this.handleDocumentPointerDown.bind(this),this.handleSubmenuOpening=e=>{let t=this.dropdownRef.value,n=e.detail?.item;t&&n&&cl(n,t)}}handleDocumentPointerDown(e){if(!this.isOpen)return;let t=e.composedPath();this.dropdownRef.value&&t.includes(this.dropdownRef.value)||t.some(e=>e.getAttribute?.(`part`)===`submenu`)||this.onClose()}doBeforeUI(){this.refreshContributions(),_(qe,e=>{let t=this.getAttribute(`id`);t&&this.matchesTarget(t,e.target)&&(this.refreshContributions(),this.requestUpdate())})}willUpdate(e){super.willUpdate?.(e),e.has(`scopeTokens`)&&this.refreshContributions()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`id`&&t!==n&&this.refreshContributions()}refreshContributions(){let e=this.getAttribute(`id`);e?this.loadContributions(e):this.contributions=[]}matchesTarget(e,t){if(t===e)return!0;if(!e.includes(`:`))return!1;let[n]=e.split(`:`);if(t===`${n}:*`)return!0;let r=t.split(`:`);if(r.length===2){let t=r[1];if(this.scopeTokens.includes(t))return e.startsWith(`${n}:`)}return!1}loadContributions(e){let t=A.getContributions(e);if(!e.includes(`:`)){this.contributions=t;return}let[n]=e.split(`:`),r=`${n}:*`,i=A.getContributions(r),a=[];for(let e of this.scopeTokens){let t=`${n}:${e}`,r=A.getContributions(t);a.push(...r)}this.contributions=[...i,...a,...t]}hasMenuBody(){return this.refreshContributions(),this.contributions.length>0||(this.partContextMenuRenderer?this.partContextMenuRenderer():n)!==n}getElementFromPoint(e,t){let n=document.elementFromPoint(e,t);if(!n)return null;for(;n;){let r=n.shadowRoot;if(r){let i=r.elementFromPoint(e,t);if(i&&i!==n){n=i;continue}}break}return n}getHostPart(){let e=this.getRootNode();return e instanceof ShadowRoot&&e.host instanceof HTMLElement?e.host:null}triggerClickUnderCursor(e){let t=this.getElementFromPoint(e.clientX,e.clientY);if(t){let n=new MouseEvent(`click`,{bubbles:!0,cancelable:!0,view:window,clientX:e.clientX,clientY:e.clientY,screenX:e.screenX,screenY:e.screenY,button:0,buttons:0,detail:1,which:1});t.dispatchEvent(n)}}async show(e,t){return this.hasMenuBody()?(t&&(this.triggerClickUnderCursor(t),await this.getHostPart()?.updateComplete),this.isOpen&&(this.isOpen=!1,await this.updateComplete),this.menuPosition=e,this.isOpen=!0,await this.updateComplete,this.syncVirtualPopupAnchor(),document.addEventListener(`pointerdown`,this.boundHandleDocumentPointerDown,{capture:!0}),!0):!1}syncVirtualPopupAnchor(){let e=this.dropdownRef.value?.shadowRoot?.querySelector(`wa-popup`);e&&(e.anchor=this.virtualAnchor,e.reposition())}close(){this.onClose()}onClose(){this.isOpen&&(this.isOpen=!1,document.removeEventListener(`pointerdown`,this.boundHandleDocumentPointerDown,{capture:!0}))}updated(e){super.updated(e),e.has(`isOpen`)&&this.isOpen&&this.syncVirtualPopupAnchor()}renderContribution(e){return yl(e)}render(){let e=this.partContextMenuRenderer?this.partContextMenuRenderer():n;return y`
            <wa-dropdown
                ${i(this.dropdownRef)}
                ?open=${this.isOpen}
                @submenu-opening=${this.handleSubmenuOpening}
                @wa-select=${ml}
                @wa-after-hide=${this.onClose}>
                <span slot="trigger" hidden aria-hidden="true"></span>
                
                ${e}
                ${this.contributions.map(e=>this.renderContribution(e))}
            </wa-dropdown>
        `}static{this.styles=r`
        :host {
            position: fixed;
            top: 0;
            left: 0;
            width: 0;
            height: 0;
            pointer-events: none;
            z-index: 10000;
        }

        wa-dropdown {
            pointer-events: none;
            min-width: 200px;
        }

        wa-dropdown:state(open) {
            pointer-events: auto;
        }
        
        wa-dropdown::part(menu) {
            min-width: 200px;
        }
    `}};T([b({attribute:!1})],Sl.prototype,`scopeTokens`,void 0),T([b({attribute:!1})],Sl.prototype,`partContextMenuRenderer`,void 0),T([v()],Sl.prototype,`contributions`,void 0),T([v()],Sl.prototype,`isOpen`,void 0),Sl=T([a(`docks-contextmenu`)],Sl);var Cl,wl=await Ao(Object.assign({"./tabs.de.json":()=>c(()=>import(`./tabs.de-DoYBvifH-pWV3WfAy.js`),[]),"./tabs.en.json":()=>c(()=>import(`./tabs.en-DMKsrq9Y-uQ78kRcs.js`),[])})),Tl=class extends Uc{static{Cl=this}constructor(...e){super(...e),this.placement=`top`,this.iconOnly=!1,this.withToolbar=!1,this.hideTabs=!1,this.fitContent=!1,this.fillHeight=!1,this.itemSize=`m`,this.contributions=[],this.tabGroup=d(),this.containerId=null,this.tabGroupListenersAttached=!1,this.tabTitleMenu=d(),this.tabMenuPart=null,this.floatedTabs=new Map,this.hostedParts=new Map}doBeforeUI(){if(this.containerId=this.getAttribute(`id`),!this.containerId)throw Error(`docks-tabs requires an 'id' attribute to function`);this.loadAndResolveContributions()}doInitUI(){this.updateComplete.then(()=>this.ensureTabGroupListenersAndActivate()),_(qe,e=>{if(!this.containerId)return;let t=`${this.containerId}-toolbar`;e.target!==t&&e.target===this.containerId&&(this.loadAndResolveContributions(),this.requestUpdate(),this.updateComplete.then(()=>{this.activateNextAvailableTab()}))})}updated(e){super.updated(e),this.contributions.length>0&&this.tabGroup.value&&this.updateComplete.then(()=>this.ensureTabGroupListenersAndActivate()),e.has(`contributions`)&&(this.contributions.length===0&&(this.tabGroupListenersAttached=!1),this.contributions.forEach(e=>{let t=this.getTabPanel(e.name);if(!t)return;let n=this.getPartFromPanel(t);n&&(n.tabContribution=e)}))}has(e){return this.tabGroup.value?!!this.getTabPanel(e):!1}activate(e){if(!this.tabGroup.value)return;this.tabGroup.value.setAttribute(`active`,e);let t=this.getTabPanel(e);t&&this.syncActiveSignalsFromPanel(t)}getActiveEditor(){return this.tabGroup.value?this.tabGroup.value.getAttribute(`active`):null}getTabPart(e){let t=this.getTabPanel(e);return t?this.getPartFromPanel(t):null}open(e){this.contributions.find(t=>t.name===e.name)?this.activate(e.name):(this.contributions.push(e),this.requestUpdate(),this.updateComplete.then(()=>{requestAnimationFrame(()=>{let t=this.getTabPanel(e.name);if(!t)return;let n=this.getPartFromPanel(t);n&&(n.tabContribution=e),this.activate(e.name)})}))}handleTabAuxClick(e,t){e.button===vo.MIDDLE&&t.closable&&this.closeTab(e,t.name)}handleTabContextMenu(e,t){let n=this.getTabPanel(t.name),r=n?this.getPartFromPanel(n):null;r&&(e.preventDefault(),e.stopPropagation(),r.tabContribution??=t,this.tabMenuPart=r,this.tabTitleMenu.value?.show({x:e.clientX,y:e.clientY}))}renderTabTitleMenu(){let e=this.tabMenuPart,t=e?.tabContribution;if(!e||!t)return n;let r=this.contributions.filter(e=>e.closable),i=r.filter(e=>e.name!==t.name);return y`
            ${r.length===0?n:y`
                ${this.renderCloseItem(wl.CLOSE,!t.closable,()=>{this.tryCloseTab(t.name,!0)})}
                ${this.renderCloseItem(wl.CLOSE_OTHERS,i.length===0,()=>{this.closeNamedTabs(i.map(e=>e.name))})}
                ${this.renderCloseItem(wl.CLOSE_ALL,!1,()=>{this.closeNamedTabs(r.map(e=>e.name))})}
                <wa-divider></wa-divider>
            `}
            ${_l({icon:`up-right-from-square`,label:wl.POP_OUT,action:()=>{this.popOut(e,t),this.tabTitleMenu.value?.close()}})}
        `}renderCloseItem(e,t,n){return _l({icon:`xmark`,label:e,disabled:t,action:()=>{this.tabTitleMenu.value?.close(),n()}})}async closeNamedTabs(e){for(let t of e)if(!await this.tryCloseTab(t,!0))return}popOut(e,t){this.floatedTabs.set(t.name,t),this.contributions=this.contributions.filter(e=>e.name!==t.name),ss.toPanel(e,()=>this.restorePoppedOut(t.name,e)),this.updateComplete.then(()=>this.activateNextAvailableTab())}async restorePoppedOut(e,t){let n=this.floatedTabs.get(e);this.floatedTabs.delete(e),n&&(this.hostedParts.set(e,t),this.open(n),await this.updateComplete,t.isDirty()&&this.markDirty(e,!0))}async closeTab(e,t){e.stopPropagation(),await this.tryCloseTab(t,!0)}updateTabLabel(e,t){let n=this.contributions.find(t=>t.name===e);n&&(n.label=t,this.contributions=[...this.contributions],this.requestUpdate())}async closeAllTabs(){let e=[...this.contributions.map(e=>e.name)];for(let t of e)if(!await this.tryCloseTab(t,!0))return!1;return!0}async tryCloseTab(e,t){if(t&&this.isDirty(e)&&!await vc(`Unsaved changes will be lost: Do you really want to close?`))return!1;let n=this.getTabPanel(e);if(!n)return!0;let r=this.contributions.find(t=>t.name===e);if(!r)return!0;if(r.beforeClose&&!await r.beforeClose())return!1;this.hostedParts.delete(e),this.floatedTabs.delete(e),this.cleanupTabInstance(n),this.clearActiveSignalsIfPartInPanel(n);let i=this.contributions.indexOf(r);return i>-1&&this.contributions.splice(i,1),this.requestUpdate(),this.updateComplete.then(()=>{this.activateNextAvailableTab()}),!0}markDirty(e,t){let n=this.getTab(e);n&&n.classList.toggle(`part-dirty`,t)}isDirty(e){let t=this.getTab(e);return!!t&&t.classList.contains(`part-dirty`)}loadAndResolveContributions(){if(!this.containerId)return;let e=A.getContributions(this.containerId),t=new Set(e.map(e=>e.name)),n=this.contributions.filter(e=>!t.has(e.name)&&!this.floatedTabs.has(e.name));this.contributions=[...e.filter(e=>!this.floatedTabs.has(e.name)),...n],this.requestUpdate()}cleanupTabInstance(e){let t=this.getPartFromPanel(e);t&&`close`in t&&typeof t.close==`function`&&t.close()}ensureTabGroupListenersAndActivate(){if(!this.tabGroup.value||this.tabGroupListenersAttached)return;this.tabGroupListenersAttached=!0;let e=this.tabGroup.value;e.addEventListener(`wa-tab-show`,e=>{let t=this.getTabPanel(e.detail.name);t&&this.syncActiveSignalsFromPanel(t)}),e.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`wa-tab`);if(n){let e=n.getAttribute(`panel`);if(e){let t=this.getTabPanel(e);t&&this.syncActiveSignalsFromPanel(t)}return}let r=t.closest(`wa-tab-panel`);r&&this.syncActiveSignalsFromPanel(r)}),this.dirtySignalCleanup?.(),this.dirtySignalCleanup=_t(et,e=>{if(!e)return;let t=e.closest(`wa-tab-panel`);if(!t)return;let n=t.getAttribute(`name`);n&&this.markDirty(n,e.isDirty())}),this.activateNextAvailableTab()}disconnectedCallback(){this.dirtySignalCleanup?.(),this.dirtySignalCleanup=void 0,super.disconnectedCallback()}activateNextAvailableTab(){if(!this.tabGroup.value)return;let e=this.tabGroup.value.querySelectorAll(`wa-tab`);if(e.length>0){let t=e.item(0).getAttribute(`panel`);t&&this.tabGroup.value.setAttribute(`active`,t)}else this.tabGroup.value.removeAttribute(`active`)}getTabPanel(e){return this.tabGroup.value?this.tabGroup.value.querySelector(`wa-tab-panel[name='${e}']`):null}getTab(e){return this.tabGroup.value?this.tabGroup.value.querySelector(`wa-tab[panel='${e}']`):null}syncActiveSignalsFromPanel(e){let t=this.getPartFromPanel(e);t instanceof Wc&&(j.set(null),j.set(t),this.containerId===`editor-area-main`&&t.isEditor&&($e.set(null),$e.set(t)))}clearActiveSignalsIfPartInPanel(e){let t=Array.from(e.querySelectorAll(`*`)).filter(e=>e instanceof Wc);for(let e of t)j.get()===e&&j.set(null),$e.get()===e&&$e.set(null)}getPartFromPanel(e){let t=e.firstElementChild;return t instanceof Wc?t:null}static{this.MAX_TAB_LABEL=16}truncateTabLabel(e){if(!e||e.length<=Cl.MAX_TAB_LABEL)return e;let t=Cl.MAX_TAB_LABEL-1,n=Math.floor(t/2);return e.slice(0,n)+`…`+e.slice(-(t-n))}withToolbarOrientation(){return this.placement===`start`||this.placement===`end`?`vertical`:`horizontal`}renderNavToolbar(e){return!this.withToolbar||!e?n:y`
            <div class="nav-toolbar-spacer" slot="nav" aria-hidden="true"></div>
            <docks-toolbar
                slot="nav"
                id=${e}
                orientation=${this.withToolbarOrientation()}
                align="center"
                size=${this.itemSize}
            ></docks-toolbar>
        `}renderTabBody(e){let t=this.hostedParts.get(e.name);return t?y`${t}`:e.component?e.component(e.name):n}renderEmptyState(){let e=oc.getCurrentApp();return y`
            <div class="empty-state">
                ${h(e,()=>y`
                        <div class="empty-content">
                            <h2 class="empty-title">${e.name}</h2>
                            ${h(e.description,()=>y`<p class="empty-description">${e.description}</p>`)}
                        </div>
                    `,()=>y`<wa-icon name="folder-open" class="empty-icon"></wa-icon>`)}
            </div>
        `}render(){let e=this.containerId??this.getAttribute(`id`),t=e?`${e}-toolbar`:``,r=this.withToolbar&&!!t;return this.contributions.length===0&&!r?this.renderEmptyState():this.contributions.length===0?y`
                <wa-tab-group ${i(this.tabGroup)} placement=${this.placement}>
                    ${this.renderNavToolbar(t)}
                </wa-tab-group>
            `:y`
            <wa-tab-group ${i(this.tabGroup)} placement=${this.placement}>
                ${g(this.contributions,e=>e.name,e=>{let t=e.label??e.name,r=this.truncateTabLabel(t);return y`
                        <wa-tab panel="${e.name}"
                                title="${t}"
                                @auxclick="${t=>this.handleTabAuxClick(t,e)}"
                                @contextmenu="${t=>this.handleTabContextMenu(t,e)}">
                            ${L(e.icon,{label:t})}
                            ${this.iconOnly?n:r}
                            ${h(e.closable,()=>y`
                                <wa-icon name="xmark" label="Close"  @click="${t=>this.closeTab(t,e.name)}"></wa-icon>
                            `)}
                        </wa-tab>
                        <wa-tab-panel name="${e.name}">
                            ${this.renderTabBody(e)}
                        </wa-tab-panel>
                    `})}
                ${this.renderNavToolbar(t)}
            </wa-tab-group>
            <docks-contextmenu
                ${i(this.tabTitleMenu)}
                id=${e?lo(e):n}
                .partContextMenuRenderer=${()=>this.renderTabTitleMenu()}>
            </docks-contextmenu>
        `}static{this.styles=r`
        :host {
            height: 100%;
            width: 100%;
        }

        :host([fit-content]) {
            display: flex;
            flex-direction: column;
            height: auto;
            max-height: 100%;
            min-height: 0;
        }

        :host([fit-content]) wa-tab-group {
            display: flex;
            flex-direction: column;
            flex: 1 1 auto;
            min-height: 0;
            height: auto;
            max-height: 100%;
        }

        :host([fit-content]) wa-tab-group::part(base) {
            display: flex;
            flex-direction: column;
            flex: 1 1 auto;
            min-height: 0;
            max-height: 100%;
            height: auto;
        }

        :host([fit-content]) wa-tab-group::part(body) {
            flex: 1 1 auto;
            min-height: 0;
            height: auto;
            overflow-x: hidden;
            overflow-y: auto;
        }

        :host([fit-content]) wa-tab-panel[active] {
            display: block;
            height: auto;
            overflow: visible;
        }

        :host([fit-content]) wa-tab-panel > * {
            height: auto;
            min-height: 0;
        }

        :host([fill-height]) {
            display: flex;
            flex-direction: column;
            height: 100%;
            min-height: 0;
            max-height: 100%;
        }

        :host([fill-height]) wa-tab-group {
            display: flex;
            flex-direction: column;
            flex: 1 1 auto;
            min-height: 0;
            height: 100%;
            max-height: 100%;
        }

        :host([fill-height]) wa-tab-group::part(base) {
            display: flex;
            flex-direction: column;
            flex: 1 1 auto;
            min-height: 0;
            max-height: 100%;
            height: 100%;
        }

        :host([fill-height]) wa-tab-group::part(body) {
            flex: 1 1 auto;
            min-height: 0;
            overflow-x: hidden;
            overflow-y: auto;
        }

        :host([fill-height]) wa-tab-panel[active] {
            display: block;
            height: auto;
            overflow: visible;
        }

        :host([fill-height]) wa-tab-panel > * {
            height: auto;
            min-height: 0;
        }

        wa-tab-group {
            height: 100%;
            width: 100%;
            min-height: 0;
        }

        :host([hide-tabs]) wa-tab {
            display: none !important;
        }

        /* Tab strip (wa-tab-group part tabs, inside shadow .nav); hiding only wa-tab leaves an empty nav row. */
        :host([hide-tabs]) wa-tab-group::part(tabs) {
            display: none;
        }

        :host([hide-tabs]:not([with-toolbar])) wa-tab-group::part(nav) {
            display: none;
        }

        /* Single grid row so the body uses 1fr instead of the auto nav row when tabs are hidden. */
        :host([hide-tabs]:is([placement="top"], [placement="bottom"])) wa-tab-group::part(base) {
            grid-template-rows: minmax(0, 1fr);
        }

        :host([hide-tabs]) wa-tab-group::part(body) {
            min-height: 0;
            height: 100%;
            overflow: hidden;
        }

        /* Top: nav (order 0) → row 1 auto, body (order 2) → row 2 1fr. */
        :host([placement="top"]) wa-tab-group::part(base) {
            display: grid;
            grid-template-rows: auto minmax(0, 1fr);
            height: 100%;
            width: 100%;
        }

        /* Bottom: body (order 1) → row 1 1fr, nav (order 2) → row 2 auto. */
        :host([placement="bottom"]) wa-tab-group::part(base) {
            display: grid;
            grid-template-rows: minmax(0, 1fr) auto;
            height: 100%;
            width: 100%;
        }

        :host([placement="bottom"]) wa-tab-group::part(body) {
            min-height: 0;
            overflow: hidden;
        }

        :host(:is([placement="start"], [placement="end"])) wa-tab-group::part(base) {
            height: 100%;
            width: 100%;
            min-height: 0;
        }

        wa-tab-panel[active] {
            display: grid;
            grid-template-rows: minmax(0, 1fr);
            height: 100%;
            width: 100%;
            overflow: hidden;
            position: relative;
        }

        wa-tab-panel > * {
            width: 100%;
            height: 100%;
            min-height: 0;
        }

        wa-tab::part(base) {
            padding: 3px 0.5rem;
            font-size: var(--wa-font-size-s);
        }

        :host([item-size="s"]) wa-tab::part(base) {
            padding: 2px 0.375rem;
            font-size: var(--wa-font-size-xs);
        }

        :host([item-size="l"]) wa-tab::part(base) {
            padding: var(--wa-space-s) 0.75rem;
            font-size: var(--wa-font-size-m);
        }

        :host([icon-only]) wa-tab::part(base) {
            justify-content: center;
        }

        :host([icon-only]:is([placement="top"], [placement="bottom"])) wa-tab::part(base) {
            padding: var(--wa-space-s);
        }

        :host([icon-only][item-size="s"]:is([placement="top"], [placement="bottom"])) wa-tab::part(base) {
            padding: var(--wa-space-xs);
        }

        :host([icon-only][item-size="l"]:is([placement="top"], [placement="bottom"])) wa-tab::part(base) {
            padding: var(--wa-space-m);
        }

        :host([icon-only]:is([placement="start"], [placement="end"])) wa-tab::part(base) {
            padding-inline: 0;
            padding-block: var(--wa-space-s);
        }

        :host([icon-only][item-size="s"]:is([placement="start"], [placement="end"])) wa-tab::part(base) {
            padding-block: var(--wa-space-xs);
        }

        :host([icon-only][item-size="l"]:is([placement="start"], [placement="end"])) wa-tab::part(base) {
            padding-block: var(--wa-space-m);
        }

        :host([icon-only]) wa-tab wa-icon {
            font-size: var(--wa-font-size-l);
        }

        :host([icon-only][item-size="s"]) wa-tab wa-icon {
            font-size: var(--wa-font-size-m);
        }

        :host([icon-only][item-size="l"]) wa-tab wa-icon {
            font-size: var(--wa-font-size-xl);
        }

        :host([icon-only]:is([placement="start"], [placement="end"])) wa-tab-group::part(nav),
        :host([icon-only]:is([placement="start"], [placement="end"])) wa-tab-group::part(tabs) {
            padding: 0;
            margin: 0;
        }

        :host([icon-only]:is([placement="start"], [placement="end"])) wa-tab-group::part(nav) {
            flex: 0 0 auto;
        }

        :host([with-toolbar]) .nav-toolbar-spacer {
            flex: 1 1 auto;
            min-height: 0;
            min-width: 0;
            pointer-events: none;
        }

        :host([with-toolbar]:is([placement="start"], [placement="end"])) wa-tab-group::part(nav) {
            display: grid;
            grid-template-rows: 1fr;
            height: 100%;
            min-height: 0;
        }

        :host([with-toolbar]:is([placement="start"], [placement="end"])) wa-tab-group::part(tabs) {
            display: flex;
            flex-direction: column;
            min-height: 0;
            height: 100%;
            flex: 1 1 auto;
            align-self: stretch;
        }

        wa-tab-panel {
            --padding: 0px;
        }

        .part-dirty::part(base) {
            font-style: italic;
            color: var(--wa-color-danger-fill-loud)
        }

        .empty-state {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
        }

        .empty-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 2rem;
            gap: 0.75rem;
            opacity: 0.3;
        }

        .empty-title {
            margin: 0;
            font-size: 1.5rem;
            font-weight: 500;
            color: var(--wa-color-text-quiet);
        }

        .empty-description {
            margin: 0;
            font-size: 1rem;
            color: var(--wa-color-text-quiet);
            max-width: 500px;
        }

        .empty-icon {
            font-size: 6rem;
            opacity: 0.2;
            color: var(--wa-color-text-quiet);
        }
    `}};T([b({reflect:!0})],Tl.prototype,`placement`,void 0),T([b({type:Boolean,reflect:!0,attribute:`icon-only`})],Tl.prototype,`iconOnly`,void 0),T([b({type:Boolean,reflect:!0,attribute:`with-toolbar`})],Tl.prototype,`withToolbar`,void 0),T([b({type:Boolean,reflect:!0,attribute:`hide-tabs`})],Tl.prototype,`hideTabs`,void 0),T([b({type:Boolean,reflect:!0,attribute:`fit-content`})],Tl.prototype,`fitContent`,void 0),T([b({type:Boolean,reflect:!0,attribute:`fill-height`})],Tl.prototype,`fillHeight`,void 0),T([b({reflect:!0,attribute:`item-size`})],Tl.prototype,`itemSize`,void 0),T([v()],Tl.prototype,`contributions`,void 0),Tl=Cl=T([a(`docks-tabs`)],Tl);var El,Dl=class extends Go{static{El=this}constructor(...e){super(...e),this.orientation=`horizontal`,this.gridSizes=[],this.gridChildren=[],this.resizing=null,this.resizeOverlay=null,this.childStylesApplied=!1,this.refreshScheduled=!1,this.layoutGeneration=0,this.handleResize=e=>{if(!this.resizing)return;let t=(this.orientation===`horizontal`?e.clientX:e.clientY)-this.resizing.startPos,n=[...this.resizing.startSizes];n[this.resizing.handleIndex]+=t,n[this.resizing.handleIndex+1]-=t;let r=this.orientation===`horizontal`?this.offsetWidth:this.offsetHeight,i=r*.05;if(n[this.resizing.handleIndex]>=i&&n[this.resizing.handleIndex+1]>=i){this.resizing.currentSizes=n;let e=n.map((e,t)=>{let i=`${(e/r*100).toFixed(2)}%`;return t===n.length-1?i:`${i} ${El.HANDLE_VISUAL_SIZE_PX}px`}).join(` `);this.orientation===`horizontal`?this.style.gridTemplateColumns=e:this.style.gridTemplateRows=e}},this.stopResize=async()=>{if(this.resizing?.currentSizes){let e=this.orientation===`horizontal`?this.offsetWidth:this.offsetHeight;this.gridSizes=this.resizing.currentSizes.map(t=>`${(t/e*100).toFixed(2)}%`),await this.saveSizes(),this.requestUpdate()}this.resizeOverlay&&=(document.body.removeChild(this.resizeOverlay),null),this.resizing=null,document.removeEventListener(`mousemove`,this.handleResize),document.removeEventListener(`mouseup`,this.stopResize),document.body.style.cursor=``,document.body.style.userSelect=``}}static{this.HANDLE_VISUAL_SIZE_PX=1}static{this.HANDLE_HITBOX_PADDING_PX=4}createRenderRoot(){return this}doBeforeUI(){this.mutationObserver=new MutationObserver(()=>{this.scheduleRefreshGridLayout()}),this.mutationObserver.observe(this,{childList:!0,subtree:!1}),this.scheduleRefreshGridLayout()}scheduleRefreshGridLayout(){this.refreshScheduled||(this.refreshScheduled=!0,queueMicrotask(()=>{this.refreshScheduled=!1,this.refreshGridLayout()}))}getGridChildrenFromDom(){return Array.from(this.children).filter(e=>e.tagName!==`STYLE`&&e.tagName!==`SCRIPT`&&!e.classList.contains(`resize-handle`))}static isNestedResizableGrid(e){return e.tagName.toLowerCase()===`docks-resizable-grid`}applyChildLayoutStyles(){this.gridChildren.forEach((e,t)=>{e.style.overflow=`hidden`,e.style.height=`100%`,e.style.width=`100%`,e.style.gridColumn=this.orientation===`horizontal`?`${t*2+1}`:`1`,e.style.gridRow=this.orientation===`vertical`?`${t*2+1}`:`1`,El.isNestedResizableGrid(e)||(e.style.display=`flex`,e.style.flexDirection=`column`)})}resolveGridSizes(e){let t=this.sizes?.split(`,`).map(e=>e.trim()).filter(Boolean)??[];if(t.length===e)return t;let n=`${100/e}%`;return Array.from({length:e},()=>n)}resolvePersistedSizes(e,t){if(!e||typeof e!=`object`)return null;let n=e,r=n.sizesByCount?.[String(t)];return Array.isArray(r)&&r.length===t&&r.every(e=>typeof e==`string`)?r:Array.isArray(n.sizes)&&n.sizes.length===t&&n.sizes.every(e=>typeof e==`string`)?n.sizes:null}async refreshGridLayout(){let e=++this.layoutGeneration,t=this.getGridChildrenFromDom();if(t.length===0){this.gridChildren=[],this.gridSizes=[],this.childStylesApplied=!1,this.requestUpdate();return}let n=t.length!==this.gridChildren.length||t.some((e,t)=>e!==this.gridChildren[t]);this.gridChildren=t;let r=await this.getDialogSetting();if(e!==this.layoutGeneration)return;let i=this.resolvePersistedSizes(r,this.gridChildren.length);if(i){let e=i.join(`|`)!==this.gridSizes.join(`|`);this.gridSizes=i,(n||e)&&(this.childStylesApplied=!1),this.requestUpdate();return}let a=this.resolveGridSizes(this.gridChildren.length),o=a.join(`|`)!==this.gridSizes.join(`|`);this.gridSizes=a,(n||o)&&(this.childStylesApplied=!1),this.requestUpdate()}doInitUI(){this.scheduleRefreshGridLayout()}async saveSizes(){if(this.gridSizes.length===0)return;let e=await this.getDialogSetting(),t=e&&typeof e==`object`?e.sizesByCount??{}:{};await this.setDialogSetting({sizes:this.gridSizes,sizesByCount:{...t,[String(this.gridSizes.length)]:this.gridSizes},orientation:this.orientation})}updated(e){super.updated(e),e.has(`sizes`)&&this.scheduleRefreshGridLayout(),!this.childStylesApplied&&this.gridChildren.length>0&&(this.childStylesApplied=!0,this.applyChildLayoutStyles())}startResize(e,t){if(e.preventDefault(),t>=this.gridChildren.length-1)return;let n=this.orientation===`horizontal`?e.clientX:e.clientY,r=this.orientation===`horizontal`?this.offsetWidth:this.offsetHeight,i=this.gridSizes.map(e=>e.endsWith(`%`)?parseFloat(e)/100*r:(e.endsWith(`px`),parseFloat(e)));this.resizing={handleIndex:t,startPos:n,startSizes:i},this.resizeOverlay=document.createElement(`div`),this.resizeOverlay.style.position=`fixed`,this.resizeOverlay.style.top=`0`,this.resizeOverlay.style.left=`0`,this.resizeOverlay.style.width=`100%`,this.resizeOverlay.style.height=`100%`,this.resizeOverlay.style.zIndex=`9999`,this.resizeOverlay.style.cursor=this.orientation===`horizontal`?`col-resize`:`row-resize`,document.body.appendChild(this.resizeOverlay),document.addEventListener(`mousemove`,this.handleResize),document.addEventListener(`mouseup`,this.stopResize),document.body.style.cursor=this.orientation===`horizontal`?`col-resize`:`row-resize`,document.body.style.userSelect=`none`}render(){if(this.gridChildren.length===0||this.gridSizes.length===0)return n;let e=this.gridSizes.flatMap((e,t)=>t===this.gridSizes.length-1?[e]:[e,`${El.HANDLE_VISUAL_SIZE_PX}px`]).join(` `);return this.style.display=`grid`,this.orientation===`horizontal`?(this.style.gridTemplateColumns=e,this.style.gridTemplateRows=`100%`):(this.style.gridTemplateColumns=`100%`,this.style.gridTemplateRows=e),this.style.overflow=`hidden`,y`
            <style>
                .resize-handle {
                    position: relative;
                    z-index: 10;
                    background-color: var(--wa-color-neutral-border-quiet);
                    transition: background-color var(--wa-transition-fast);
                }

                .resize-handle::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                }

                .resize-handle.horizontal::before {
                    right: -${El.HANDLE_HITBOX_PADDING_PX}px;
                    left: -${El.HANDLE_HITBOX_PADDING_PX}px;
                }

                .resize-handle.vertical::before {
                    top: -${El.HANDLE_HITBOX_PADDING_PX}px;
                    bottom: -${El.HANDLE_HITBOX_PADDING_PX}px;
                }
                
                .resize-handle:hover {
                    background-color: var(--wa-color-brand-fill-normal);
                }
            </style>
            
            ${this.gridChildren.map((e,t)=>{if(t<this.gridChildren.length-1){let e=this.orientation===`horizontal`?`${t*2+2}`:`1`,n=this.orientation===`vertical`?`${t*2+2}`:`1`;return y`
                        <div 
                            class="resize-handle ${this.orientation===`horizontal`?`horizontal`:`vertical`}"
                            style="
                                cursor: ${this.orientation===`horizontal`?`col-resize`:`row-resize`};
                                grid-column: ${e};
                                grid-row: ${n};
                            "
                            @mousedown=${e=>this.startResize(e,t)}
                        ></div>
                    `}return n})}
        `}disconnectedCallback(){super.disconnectedCallback(),this.resizing&&this.stopResize(),this.mutationObserver&&=(this.mutationObserver.disconnect(),void 0)}connectedCallback(){super.connectedCallback(),this.style.height=`100%`,this.style.width=`100%`}};T([b()],Dl.prototype,`orientation`,void 0),T([b()],Dl.prototype,`sizes`,void 0),T([v()],Dl.prototype,`gridSizes`,void 0),T([v()],Dl.prototype,`gridChildren`,void 0),Dl=El=T([a(`docks-resizable-grid`)],Dl),al();var Ol=class extends yt{constructor(...e){super(...e),this.message=`No content.`,this.icon=`info-circle`}render(){return y`
            <div class="empty" role="status">
                <div class="empty-icon-wrap" aria-hidden="true">
                    <wa-icon name=${this.icon} label=""></wa-icon>
                </div>
                <p class="empty-message">${this.message}</p>
            </div>
        `}static{this.styles=r`
        :host {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            box-sizing: border-box;
            padding: var(--wa-space-xl) var(--wa-space-l);
        }

        .empty {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: var(--wa-space-m);
            max-width: min(28rem, 100%);
            text-align: center;
        }

        .empty-icon-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
            line-height: 1;
            color: var(--wa-color-neutral-40);
        }

        .empty-icon-wrap wa-icon {
            font-size: 2rem;
            opacity: 0.9;
        }

        .empty-message {
            margin: 0;
            font-size: var(--wa-font-size-s);
            font-weight: 400;
            line-height: 1.5;
            color: var(--wa-color-neutral-60);
        }
    `}};T([b()],Ol.prototype,`message`,void 0),T([b()],Ol.prototype,`icon`,void 0),Ol=T([a(`docks-no-content`)],Ol);var kl=new class{constructor(){this.editorInputHandlers=[],this.cachedIconContributions=null,_(Na,()=>{}),_(qe,e=>{e.target===`system.icons`&&(this.cachedIconContributions=null)})}getSortedIconContributions(){if(this.cachedIconContributions!==null)return this.cachedIconContributions;let e=A.getContributions(`system.icons`);return this.cachedIconContributions=[...e].sort((e,t)=>{let n=e.priority??0,r=t.priority??0;return r===n?e.label.localeCompare(t.label):r-n}),this.cachedIconContributions}registerEditorInputHandler(e){this.editorInputHandlers.push({definition:e,initialized:!1}),this.editorInputHandlers.sort((e,t)=>{let n=e.definition.ranking??0;return(t.definition.ranking??0)-n})}async ensureHandlerInitialized(e){let t=e.definition;t.lazyInit&&!e.initialized&&(e.lazyInitPromise||=Promise.resolve(t.lazyInit()).then(()=>{e.initialized=!0,e.lazyInitPromise=void 0}).catch(t=>{throw e.lazyInitPromise=void 0,t}),await e.lazyInitPromise)}getEditorOptionsForInput(e){let t=new Set,n=[];for(let r of this.editorInputHandlers){let i=r.definition;i.canHandle(e)&&!t.has(i.editorId)&&(t.add(i.editorId),n.push({editorId:i.editorId,title:i.label,icon:i.icon}))}return n}async handleInput(e,t){if(t!==void 0){let n=this.editorInputHandlers.find(e=>e.definition.editorId===t);if(n){await this.ensureHandlerInitialized(n);let t=await n.definition.handle(e);return t&&(t.editorId=n.definition.editorId),t}}else for(let t=0;t<this.editorInputHandlers.length;t++){let n=this.editorInputHandlers[t],r=n.definition;if(r.canHandle(e)){await this.ensureHandlerInitialized(n);let t=await r.handle(e);return t&&(t.editorId=r.editorId),t}}}getEditorArea(){return document.querySelector(`docks-tabs#${co}`)}tabLabelForEditorInput(e){return e.data instanceof J?e.data.getName():e.title}async loadEditor(e,t){if(!e||(`component`in e||(e=await this.handleInput(e,t)),!e||!(`component`in e)))return;let n=e.editorId??t;n&&(e.editorId=n);let r=e;await this.openTab({name:r.key,editorId:n,label:this.tabLabelForEditorInput(r),icon:r.icon,closable:!0,toolbar:r.toolbar,component:r.component})}async openTab(e,t){let n=this.getEditorArea();if(!n)console.error(`Editor area not found. The split pane system may not be initialized yet.`);else if(t?.singleTab){if(!await n.closeAllTabs())return;n.open(e)}else n.has(e.name)?n.activate(e.name):n.open(e)}getFileIcon(e){let t=e.includes(`.`)?e.split(`.`).pop()?.toLowerCase()||``:e.toLowerCase(),n=this.getSortedIconContributions();if(n.length===0)return`file`;for(let e of n)if(e.mappings&&e.mappings[t])return e.mappings[t];return`file`}};x.put(`editorRegistry`,kl),A.registerContribution(`system.icons`,{label:`Default File Icons`,mappings:{pdf:`file-pdf`,md:`book`,txt:`file-lines`,ts:`code`,tsx:`code`,js:`code`,jsx:`code`,json:`file-code`,geojson:`file-code`,py:`docks python`,ipynb:`docks jupyter`,html:`code`,htm:`code`,css:`code`,scss:`code`,sass:`code`,xml:`file-code`,yaml:`file-code`,yml:`file-code`,sql:`database`,kml:`file-code`,gpx:`file-code`,jpg:`image`,jpeg:`image`,png:`image`,gif:`image`,svg:`image`,webp:`image`,bmp:`image`,ico:`image`},priority:0});var Al=(e,t)=>!e.leaf&&t.leaf?-1:e.leaf&&!t.leaf?1:e.label.localeCompare(t.label),jl,Ml=he(`DocksFileBrowser`),$=await Ao(Object.assign({"./filebrowser.de.json":()=>c(()=>import(`./filebrowser.de-4l44GRkU-C89R925P.js`),[]),"./filebrowser.en.json":()=>c(()=>import(`./filebrowser.en-z1Nn5Qm--m5nqBB1G.js`),[])})),Nl=250;function Pl(e){return new Promise((t,n)=>e.file(t,n))}function Fl(e){return new Promise((t,n)=>{let r=[],i=()=>{e.readEntries(e=>{e.length===0?t(r):(r.push(...e),i())},n)};i()})}async function Il(e,t,n,r=``){let i=r?`${r}/${e.name}`:e.name;if(e.isFile){try{t.push({relativePath:i,file:await Pl(e)}),n?.(t.length)}catch(e){Ml.error(`Failed to read dropped file "${i}":`,e)}return}if(!e.isDirectory)return;let a;try{a=await Fl(e.createReader())}catch(e){Ml.error(`Failed to read dropped folder "${i}":`,e);return}for(let e of a)await Il(e,t,n,i)}async function Ll(e,t){let n=Array.from(e.items??[]).filter(e=>e.kind===`file`).map(e=>e.webkitGetAsEntry?.()??null).filter(e=>e!==null),r=Array.from(e.files??[]);if(n.length===0)return r.map(e=>({relativePath:e.webkitRelativePath||e.name,file:e}));let i=[];for(let e of n)await Il(e,i,t);return i}var Rl=class extends Wc{static{jl=this}constructor(...e){super(...e),this.settingsLoaded=!1,this.treeRef=d(),this.loadingNodes=new Set,this.treeBuildGeneration=0,this.syncContextMenuTarget=e=>{let t=e.target.closest(`wa-tree-item`)?.model?.data;t instanceof Fa&&M.set(t)}}static{this.SETTINGS_VERSION=1}static{this.SETTINGS_KEY_SELECTED_PATH=`selectedPath`}doBeforeUI(){this.initializeWorkspace(),_(qe,e=>{e.target===`system.icons`&&this.requestUpdate()}),this.subscribe(Ma,e=>this.onWorkspaceChanged(e)),this.subscribe(Na,e=>this.onWorkspaceConnected(e))}disconnectedCallback(){this.treeContextMenuAbort?.abort(),this.treeContextMenuAbort=void 0,this.workspaceChangedDebounceId!==void 0&&(clearTimeout(this.workspaceChangedDebounceId),this.workspaceChangedDebounceId=void 0),this.pendingWorkspaceDir=void 0,super.disconnectedCallback()}firstUpdated(e){super.firstUpdated(e),this.setupDragAndDrop()}updated(e){super.updated(e),e.has(`workspaceDir`)&&this.workspaceDir&&this.setupDragAndDrop()}async initializeWorkspace(){let e=await X.getWorkspace();await this.loadWorkspace(e??void 0)}renderToolbar(){return y`
            <docks-command icon="folder-open" title="${$.CONNECT_WORKSPACE}" dropdown="filebrowser.connections"></docks-command>
            <docks-command icon="docks file-plus" title="${$.CREATE_NEW}" dropdown="filebrowser.create"></docks-command>
        `}renderContextMenu(){let e=M.get(),t=e instanceof J?e:null,r=t?kl.getEditorOptionsForInput(t):[],i=r.length>0;return y`
            ${_l({cmd:`open_editor`,icon:`folder-open`,label:$.OPEN})}
            ${i?y`
                <wa-dropdown-item>
                    ${L(`folder-open`,{slot:`icon`})}
                    ${$.OPEN_WITH}
                    ${r.map(e=>_l({cmd:`open_editor`,icon:e.icon??`file`,label:e.title,params:{path:t.getWorkspacePath(),editorId:e.editorId},slot:`submenu`}))}
                </wa-dropdown-item>
            `:n}
            ${xl({icon:`docks file-plus`,label:$.CREATE_NEW,contributionTarget:`filebrowser.create`})}
            ${_l({cmd:`refresh_resource`,icon:`repeat`,label:$.REFRESH_RESOURCE})}
        `}onWorkspaceChanged(e){this.pendingWorkspaceDir=e,this.workspaceChangedDebounceId!==void 0&&clearTimeout(this.workspaceChangedDebounceId),this.workspaceChangedDebounceId=setTimeout(()=>{this.workspaceChangedDebounceId=void 0;let e=this.pendingWorkspaceDir;this.pendingWorkspaceDir=void 0,e?this.applyWorkspaceChange(e):this.loadWorkspace(void 0,!0)},Nl)}async applyWorkspaceChange(e){M.set(void 0),await this.loadWorkspace(e,!0),await this.syncTreeSelection()}async onWorkspaceConnected(e){M.set(void 0),await this.loadWorkspace(e,!0)}async loadWorkspace(e,t=!1){this.treeBuildGeneration+=1;let n=this.treeBuildGeneration;if(this.loadingNodes.clear(),this.workspaceDir=e,!e){this.root=void 0,this.settingsLoaded&&await this.persistSelectedPath(null);return}let r=await this.resourceToTreeNode(e,!0,t);n===this.treeBuildGeneration&&(this.root=r,await this.restoreSelectionFromSettings(),this.treeBuildGeneration)}async persistSelectedPath(e){await this.setDialogSetting({v:jl.SETTINGS_VERSION,[jl.SETTINGS_KEY_SELECTED_PATH]:e})}async restoreSelectionFromSettings(){if(this.settingsLoaded)return;this.settingsLoaded=!0;let e=(await this.getDialogSetting())?.[jl.SETTINGS_KEY_SELECTED_PATH];if(typeof e!=`string`||e.length===0)return;await this.updateComplete;let t=this.treeRef.value?.querySelector(`wa-tree`);if(t){if(typeof e==`string`&&e.length>0){let n=Array.from(t.querySelectorAll(`wa-tree-item`)).find(t=>{let n=(t?.model?.data)?.getWorkspacePath?.();return typeof n==`string`&&n===e});if(n){await this.selectTreeItem(n);return}}await this.selectFirstConnectedFolder(t)}}async selectTreeItem(e){let t=e.parentElement?.closest?.(`wa-tree-item`);for(;t;)t.expanded=!0,t=t.parentElement?.closest?.(`wa-tree-item`);e.selected=!0,await this.syncTreeSelection()}async selectFirstConnectedFolder(e){let t=Array.from(e.children).filter(e=>e instanceof HTMLElement&&e.tagName.toLowerCase()===`wa-tree-item`);if(t.length===0)return;let n=t.find(e=>e?.model?.data instanceof Y)??t[0];await this.selectTreeItem(n)}async syncTreeSelection(){await this.updateComplete;let e=this.treeRef.value?.querySelector(`wa-tree`)?.selectedItems||[];e.length>0&&M.set(e[0].model?.data)}async resourceToTreeNode(e,t=!1,n=!1){let r=this.treeBuildGeneration,i=e instanceof J,a={data:e,label:e.getName(),leaf:i,children:[]};if(e instanceof Y&&!e.getParent())try{let t=await X.getFolderInfoForDirectory(e);if(r!==this.treeBuildGeneration)return a.loaded=!a.leaf,a;t?.backendName&&(a.workspaceTag=t.backendName)}catch(e){Ml.debug(`Failed to get workspace info for directory`,e)}if(e instanceof Y&&t){try{let t=await e.listChildren(n);if(r!==this.treeBuildGeneration)return a.loaded=!0,a;for(let i of t){let t=e===this.workspaceDir,o=await this.resourceToTreeNode(i,t,t&&n);if(r!==this.treeBuildGeneration)return a.loaded=!0,a;a.children.push(o)}a.children.sort(Al)}catch(t){if(r!==this.treeBuildGeneration||!await X.isResourceInCurrentWorkspace(e))return a.loaded=!0,a;a.loadError=t instanceof Error?t.message:String(t),Ml.error(`Failed to load directory children:`,t)}a.loaded=!0}return e instanceof Wa&&(a.placeholderNotice=e.getFailureReason()),a}createTreeItems(e,t=!1){if(!e)return y``;let r=!e.leaf&&!e.loaded,i=e.data,a=i instanceof J,o=!!i.getParent(),s=a?kl.getFileIcon(i.getName()):e.icon||`folder-open`,c=e.workspaceTag,l=e.loadError,u=e.placeholderNotice,d=l?$.FOLDER_LOAD_FAILED({detail:l}):u?$.FOLDER_UNAVAILABLE({detail:u}):null;return y`
            <wa-tree-item 
                draggable=${o}
                @dragstart=${o?this.nobubble(e=>this.onDragStart(e,i)):void 0}
                @dblclick=${this.nobubble(this.onFileDoubleClicked)}
                @wa-lazy-load=${this.nobubble(t=>this.onLazyLoad(t,e))}
                .model=${e} 
                ?expanded=${t}
                ?lazy=${r}>
                <div class="tree-item-rows">
                    <div class="tree-item-label-row">
                        <span class="tree-label">
                            ${L(s,{label:e.leaf?$.FILE:$.FOLDER})}
                            <span class="tree-label-text">${e.label}</span>
                            ${!e.leaf&&c?y`<wa-badge appearance="outlined" variant="neutral" style="font-size: var(--wa-font-size-xs);">${c}</wa-badge>`:null}
                        </span>
                    </div>
                    ${d?y`<div class="tree-item-detail-row tree-item-error-text">${d}</div>`:n}
                </div>
                ${e.children.map(e=>this.createTreeItems(e,!1))}
            </wa-tree-item>`}onDragStart(e,t){if(!e.dataTransfer||!t.getParent())return;let n=e.currentTarget?.closest(`wa-tree`),r=Array.isArray(n?.selectedItems)?n.selectedItems:[],i=[];if(r.length>0)for(let e of r){let t=e.model?.data;t&&t.getParent()&&i.push(t)}i.length===0&&i.push(t);let a=i.map(e=>e.getWorkspacePath()),o=i.length===1?i[0].getName():`${i.length} items`;e.dataTransfer.effectAllowed=`copyMove`;let s=a.join(`
`);if(e.dataTransfer.setData(`text/plain`,s),e.dataTransfer.setData(`application/x-workspace-file`,s),e.dataTransfer.setData(`text/uri-list`,s),e.dataTransfer.setDragImage){let t=document.createElement(`div`);t.textContent=o,t.style.position=`absolute`,t.style.top=`-1000px`,t.style.padding=`4px 8px`,t.style.background=`var(--wa-color-neutral-10)`,t.style.border=`1px solid var(--wa-color-neutral-30)`,t.style.borderRadius=`4px`,document.body.appendChild(t),e.dataTransfer.setDragImage(t,0,0),setTimeout(()=>document.body.removeChild(t),0)}}async onLazyLoad(e,t){let n=t.data;n instanceof Y&&t.children.length===0&&await this.loadNodeChildren(t,n)}async loadNodeChildren(e,t){if(this.loadingNodes.has(e))return;let n=this.treeBuildGeneration;this.loadingNodes.add(e);try{let r=await t.listChildren(!1);if(n!==this.treeBuildGeneration)return;for(let t of r){let r=await this.resourceToTreeNode(t,!1);if(n!==this.treeBuildGeneration)return;e.children.push(r)}e.children.sort(Al),e.loaded=!0,this.requestUpdate()}catch(r){if(n!==this.treeBuildGeneration)return;if(!await X.isResourceInCurrentWorkspace(t)){e.loaded=!0,this.requestUpdate();return}e.loadError=r instanceof Error?r.message:String(r),Ml.error(`Failed to load directory children:`,r),this.requestUpdate()}finally{this.loadingNodes.delete(e)}}async onFileDoubleClicked(e){let t=e.currentTarget,n=t.model;if(!n)return;let r=n.data;r instanceof J?(M.set(r),this.executeCommand(`open_editor`,{})):!n.leaf&&`expanded`in t&&(t.expanded=!t.expanded)}onSelectionChanged(e){let t=e.detail.selection;if(t&&t.length>0){let e=t[0].model.data;M.set(e);let n=e?.getWorkspacePath?.();typeof n==`string`?this.persistSelectedPath(n):this.persistSelectedPath(null)}else M.set(void 0),this.persistSelectedPath(null)}getDirectoryDropTargetFromEvent(e){if(!this.workspaceDir)return;let t=e.target.closest(`wa-tree-item`);if(!t){let e=this.root?.children??[];if(e.length!==1)return;let t=e[0]?.data;return t instanceof Y?t:void 0}let n=t.model?.data;if(n instanceof Y)return n}attachTreeContextMenuSync(){this.treeContextMenuAbort?.abort();let e=this.treeRef.value?.querySelector(`wa-tree`);e&&(this.treeContextMenuAbort=new AbortController,e.addEventListener(`contextmenu`,this.syncContextMenuTarget,{capture:!0,signal:this.treeContextMenuAbort.signal}))}setupDragAndDrop(){let e=this.treeRef.value;if(!e)return;this.attachTreeContextMenuSync();let t=t=>{let n=t.dataTransfer?.types;if(!n)return;let r=n.includes(`Files`),i=n.includes(`application/x-workspace-file`);if(!r&&!i)return;if(!this.getDirectoryDropTargetFromEvent(t)){this.currentDropTarget?.classList.remove(`drop-target`),this.currentDropTarget=void 0,e.classList.remove(`drag-over`);return}t.preventDefault(),t.dataTransfer&&(i?t.dataTransfer.dropEffect=t.ctrlKey||t.metaKey?`copy`:`move`:t.dataTransfer.dropEffect=`copy`),e.classList.add(`drag-over`);let a=t.target.closest(`wa-tree-item`);a?a!==this.currentDropTarget&&(this.currentDropTarget?.classList.remove(`drop-target`),this.currentDropTarget=a,a.classList.add(`drop-target`)):(this.currentDropTarget?.classList.remove(`drop-target`),this.currentDropTarget=void 0)},n=t=>{let n=t.dataTransfer?.types;if(!n)return;let r=n.includes(`Files`),i=n.includes(`application/x-workspace-file`);(r||i)&&this.getDirectoryDropTargetFromEvent(t)&&(t.preventDefault(),e.classList.add(`drag-over`))},r=t=>{let n=e.getBoundingClientRect(),r=t.clientX,i=t.clientY;(r<=n.left||r>=n.right||i<=n.top||i>=n.bottom)&&(e.classList.remove(`drag-over`),this.currentDropTarget?.classList.remove(`drop-target`),this.currentDropTarget=void 0)},i=async t=>{if(t.preventDefault(),e.classList.remove(`drag-over`),this.currentDropTarget?.classList.remove(`drop-target`),this.currentDropTarget=void 0,!t.dataTransfer||!this.workspaceDir)return;let n=this.getDirectoryDropTargetFromEvent(t);if(!n)return;let r=t.dataTransfer.types;if(r.includes(`Files`)){let e=t.dataTransfer;await yo.runAsync($.DROP_UPLOAD_TASK,async t=>{let r=await Ll(e,e=>{t.message=$.DROP_SCANNING({count:String(e)})});r.length!==0&&await this.handleFilesDrop(r,n,t)})}else r.includes(`application/x-workspace-file`)&&await this.handleWorkspaceDrop(t,n)};e.removeEventListener(`dragover`,t),e.removeEventListener(`dragenter`,n),e.removeEventListener(`dragleave`,r),e.removeEventListener(`drop`,i),e.addEventListener(`dragover`,t),e.addEventListener(`dragenter`,n),e.addEventListener(`dragleave`,r),e.addEventListener(`drop`,i)}async handleWorkspaceDrop(e,t){if(!e.dataTransfer)return;let n=e.dataTransfer.getData(`application/x-workspace-file`);if(!n)return;let r=n.split(/\r?\n/).map(e=>e.trim()).filter(e=>!!e);if(r.length===0)return;let i=await X.getWorkspace();if(!i){Ml.warn(`Workspace drop ignored because no workspace is connected`);return}let a=async n=>{let r=n.getWorkspace(),i=t.getWorkspace();return!r||!i?!1:r===i&&!(e.ctrlKey||e.metaKey)},o=new Set,s=t.getWorkspace(),c=0,l=0,u=[];for(let e of r)try{let t=await i.getResource(e);if(!t){Ml.warn(`Workspace drop: source not found for path "${e}"`),l++;continue}u.push({path:e,resource:t});let n=t.getWorkspace();n&&o.add(n)}catch(t){Ml.error(`Failed to handle workspace drop for "${e}":`,t),l++}if(u.length===0){l>0&&Ml.info(`Workspace drop failed for ${l} item(s)`);return}let d=!1;if(s){for(let e of o)if(e!==s){d=!0;break}}if(d&&s)try{let e=Array.from(o),t=await X.getFolderInfoForDirectory(e[0]),n=await X.getFolderInfoForDirectory(s),r=t?.backendName??$.UNKNOWN_BACKEND,i=n?.backendName??$.UNKNOWN_BACKEND;if(!await vc($.DND_CROSS_CONNECTION_CONFIRM({count:String(u.length),srcBackend:r,destBackend:i})))return}catch(e){Ml.debug(`Failed to resolve cross-connection info for DnD`,e)}await yo.runAsync($.DROP_COPY_TASK,async e=>{let n=t=>{e.message=t};for(let{path:e,resource:r}of u)try{let e=await a(r);await X.copyResource(r,t,{move:e,onFile:n}),c++}catch(t){Ml.error(`Failed to handle workspace drop for "${e}":`,t),l++}}),Ml.info(`Workspace drop completed: ${c}/${u.length} items ${l>0?`, ${l} failed`:``}`),await this.loadWorkspace(this.workspaceDir,!0)}async handleFilesDrop(e,t,n){let r=e.length,i=0,a=0,o=0;n.totalSteps=r;for(let[r,{relativePath:s,file:c}]of e.entries()){n.currentStep=r+1,n.message=s;try{if(await t.getResource(s)&&!await vc($.FILE_EXISTS_OVERWRITE({fileName:s}))){o++;continue}await(await t.getResource(s,{create:!0})).saveContents(c),i++}catch(e){Ml.error(`Failed to upload ${s}:`,e),a++}}Ml.info(`Uploaded ${i}/${r} files${o>0?`, ${o} skipped`:``}${a>0?`, ${a} failed`:``}`),await this.loadWorkspace(this.workspaceDir)}renderContent(){return y`
            <div class="tree" ${i(this.treeRef)} style="--drop-files-text: '${$.DROP_FILES_HERE}'">
                ${h(!this.workspaceDir,()=>y`
                    <docks-no-content message="${$.SELECT_WORKSPACE}"></docks-no-content>`,()=>h(this.root,()=>y`
                <wa-tree @wa-selection-change=${this.nobubble(this.onSelectionChanged)}
                         style="--indent-guide-width: 1px;">
                    ${this.root.children.map(e=>this.createTreeItems(e,!0))}
                </wa-tree>`,()=>y``))}
            </div>
        `}static{this.styles=r`
        :host {
        }
        
        .tree {
            height: 100%;
            position: relative;
            transition: all 0.2s ease;
        }
        
        .tree.drag-over {
            background-color: var(--wa-color-brand-fill-quiet);
            outline: 2px dashed var(--wa-color-brand-border-normal);
            outline-offset: -4px;
            border-radius: var(--wa-border-radius-medium);
        }
        
        .tree.drag-over::before {
            content: var(--drop-files-text);
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--wa-color-brand-fill-loud);
            color: var(--wa-color-brand-on-loud);
            padding: var(--wa-spacing-large);
            border-radius: var(--wa-border-radius-large);
            font-weight: bold;
            pointer-events: none;
            z-index: 1000;
            opacity: 0.3;
        }

        .tree-item-rows {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: var(--wa-space-2xs);
            min-width: 0;
            width: 100%;
        }

        .tree-item-label-row {
            min-width: 0;
        }

        .tree-item-detail-row {
            width: 100%;
            min-width: 0;
            box-sizing: border-box;
            overflow-wrap: anywhere;
        }

        .tree-item-error-text {
            font-size: var(--wa-font-size-s);
            line-height: var(--wa-line-height-normal);
            color: var(--wa-color-danger-text, #c62828);
        }

        .tree-label {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }

        .tree-label-text {
            white-space: nowrap;
        }

        wa-tree-item.drop-target {
            background-color: var(--wa-color-brand-fill-loud);
            color: var(--wa-color-brand-on-loud);
            border-radius: var(--wa-border-radius-small);
            outline: 2px solid var(--wa-color-brand-border-loud);
            outline-offset: -2px;
        }
    `}};T([v()],Rl.prototype,`root`,void 0),Rl=jl=T([a(`docks-filebrowser`)],Rl);var zl=await Ao(Object.assign({"./tasks.de.json":()=>c(()=>import(`./tasks.de-CpYqKEKB-CJoB1HQt.js`),[]),"./tasks.en.json":()=>c(()=>import(`./tasks.en-D_OaDpAO-HYnsvR63.js`),[])}));A.registerContribution(to,{name:Mc,label:`Active Tasks`,component:`<docks-tasks></docks-tasks>`});var Bl=null;function Vl(e){if(e.progress>=0)return e.progress;if(e.totalSteps>0)return Math.round(e.currentStep/e.totalSteps*100)}function Hl(e,t=``){let n=e&&Vl(e);return n===void 0?y`<wa-progress-bar indeterminate></wa-progress-bar>`:y`<wa-progress-bar value="${n}">${t}</wa-progress-bar>`}function Ul(){return Bl||(Bl=document.createElement(`div`),Bl.id=`progress-dialog-container`,document.body.appendChild(Bl)),Bl}function Wl(){return Ul().querySelector(`wa-dialog`)}function Gl(){Kl(!0)}function Kl(e=!1){let n=Ul(),r=yo.getActiveTasks();if(r.length===0){t(y``,n);return}let i=Wl();if(!(e||i?.open===!0))return;let a=y`
        <wa-dialog 
            label="${zl.ACTIVE_TASKS}" 
            open
            light-dismiss
            style="--width: 600px;"
            @wa-after-hide=${()=>{t(y``,n)}}
        >
            <style>
                .progress-dialog-content {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                
                .tasitem {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                    padding: 1rem;
                    background: var(--wa-color-neutral-10);
                    border-radius: 8px;
                    border: 1px solid var(--wa-color-neutral-20);
                }
                
                :host-context(.wa-light) .tasitem {
                    background: var(--wa-color-neutral-95);
                    border: 1px solid var(--wa-color-neutral-85);
                }
                
                .tasheader {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                
                .tasname {
                    font-weight: 600;
                    font-size: 1rem;
                    color: var(--wa-color-neutral-90);
                }
                
                :host-context(.wa-light) .tasname {
                    color: var(--wa-color-neutral-10);
                }
                
                .tasmessage {
                    font-size: 0.875rem;
                    color: var(--wa-color-neutral-70);
                    margin-top: 0.25rem;
                }
                
                :host-context(.wa-light) .tasmessage {
                    color: var(--wa-color-neutral-30);
                }
                
                .tasprogress {
                    margin-top: 0.5rem;
                }
                
                wa-progress-bar {
                    --tracheight: 1.5rem;
                }
                
                wa-progress-bar::part(label) {
                    text-align: center;
                    width: 100%;
                    font-size: 0.875rem;
                }
                
                .no-tasks {
                    text-align: center;
                    padding: 2rem;
                    color: var(--wa-color-neutral-60);
                }
                
                :host-context(.wa-light) .no-tasks {
                    color: var(--wa-color-neutral-40);
                }
            </style>
            
            <div class="progress-dialog-content">
                ${r.map(e=>{let t=e.progress<0&&e.totalSteps>0?`${e.currentStep}/${e.totalSteps} - `:``;return y`
                        <div class="tasitem">
                            <div class="tasheader">
                                <wa-icon name="hourglass" style="color: var(--wa-color-warning-fill-loud);"></wa-icon>
                                <div style="flex: 1;">
                                    <div class="tasname">${e.name}</div>
                                    ${e.message?y`
                                        <div class="tasmessage">${e.message}</div>
                                    `:``}
                                </div>
                            </div>
                            <div class="tasprogress">
                                ${Hl(e,`${t}${Vl(e)}%`)}
                            </div>
                        </div>
                    `})}
            </div>
        </wa-dialog>
    `;t(a,n)}var ql=class extends Go{static{this.styles=r`
        :host {
            display: flex;
            align-items: center;
        }
        
        .tasindicator {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            transition: background-color 0.2s;
        }
        
        .tasindicator:hover {
            background: var(--wa-color-neutral-15);
        }
        
        :host-context(.wa-light) .tasindicator:hover {
            background: var(--wa-color-neutral-85);
        }
        
        .tascount {
            font-size: 0.875rem;
            color: var(--wa-color-neutral-70);
        }
        
        :host-context(.wa-light) .tascount {
            color: var(--wa-color-neutral-30);
        }
        
        .tasbar-wrap {
            width: 3rem;
        }
        
        .tasbar-wrap wa-progress-bar {
            --tracheight: 4px;
        }
    `}doBeforeUI(){this.watch(tt,()=>{Kl(),this.requestUpdate()})}handleIndicatorClick(){Gl()}render(){tt.get();let e=yo.getActiveTasks(),t=e.length;return t===0?y``:y`
            <div class="tasindicator" @click=${this.handleIndicatorClick} title="${zl.ACTIVE_TASKS_TITLE({taskCount:t.toString()})}">
                <wa-spinner
                    style="font-size: 1rem; --indicator-color: var(--wa-color-warning-fill-loud);"
                    label="${zl.ACTIVE_TASKS}"
                ></wa-spinner>
                <wa-badge appearance="outlined" variant="neutral" pill>${t}</wa-badge>
                <div class="tasbar-wrap">${Hl(t===1?e[0]:void 0)}</div>
            </div>
        `}};ql=T([a(`docks-tasks`)],ql);var Jl=await Ao(Object.assign({"./toasts.de.json":()=>c(()=>import(`./toasts.de-DAFgWwU0-DgoKdZ2M.js`),[]),"./toasts.en.json":()=>c(()=>import(`./toasts.en-Bv61fqek-zPLp6brR.js`),[])}));A.registerContribution(no,{name:Nc,label:`Toasts`,ranking:50,component:`<docks-toasts></docks-toasts>`});function Yl(e){return e.variant===`danger`?`circle-exclamation`:e.variant===`warning`?`triangle-exclamation`:`circle-info`}var Xl=class extends Go{static{this.styles=r`
        :host {
            display: flex;
            align-items: center;
        }

        wa-dropdown::part(menu) {
            max-width: 24rem;
            max-height: 18rem;
        }

        wa-dropdown-item {
            white-space: normal;
        }

        /* The trigger caret hides the button end slot, and the badge's corner placement is clipped by the toolbar. */
        wa-badge {
            position: static !important;
            translate: none !important;
            inset: auto !important;
            margin-inline-start: var(--wa-space-2xs);
        }
    `}doBeforeUI(){this.watch(D,()=>this.requestUpdate())}handleSelect(e){e.detail?.item?.value===`clear`&&Pe()}render(){D.get();let e=Me();if(!e.length)return y``;let t=e.filter(e=>e.state===`pending`).length,r=String(Jl.TOASTS_TITLE({pending:String(t),emitted:String(e.length-t)})),i=e.some(e=>e.state===`pending`&&e.variant===`danger`);return y`
            <wa-dropdown placement="top-end" distance="4" size="s" @wa-select=${this.handleSelect}>
                <wa-button slot="trigger" appearance="plain" size="s" with-caret title=${r}>
                    ${L(`bell`,{label:String(Jl.TOASTS),slot:`start`})}
                    ${t>0?y`<wa-badge variant=${i?`danger`:`warning`} pill>${t}</wa-badge>`:n}
                </wa-button>
                <wa-dropdown-item value="clear">
                    ${L(`trash`,{label:String(Jl.CLEAR),slot:`icon`})}
                    ${Jl.CLEAR}
                </wa-dropdown-item>
                ${e.map(e=>y`
                    <wa-dropdown-item>
                        ${L(Yl(e),{label:e.variant,slot:`icon`})}
                        ${e.message}
                        ${e.state===`pending`?y`<span slot="details">${Jl.PENDING}</span>`:n}
                    </wa-dropdown-item>
                `)}
            </wa-dropdown>
        `}};Xl=T([a(`docks-toasts`)],Xl);var Zl=await Ao(Object.assign({"./partname.de.json":()=>c(()=>import(`./partname.de-CasbDYIn-DwVjtktH.js`),[]),"./partname.en.json":()=>c(()=>import(`./partname.en-SwvsHalz-DX5-ex1_.js`),[])}));function Ql(){let e=j.get();return e&&(e.tabContribution?.label||e.getAttribute(`id`))||Zl.NO_PART}var $l=250,eu=null;function tu(){let e=oc.getCurrentApp()?.name??``,t=j.get();if(!t){document.title=e;return}let n=t.tabContribution?.label||t.getAttribute(`id`)||Zl.NO_PART;e?document.title=`${e} | ${n}`:document.title=n}function nu(){eu!==null&&clearTimeout(eu),eu=setTimeout(()=>{eu=null,tu()},$l)}_t(j,()=>nu()),window.addEventListener(`app-loaded`,()=>{eu!==null&&(clearTimeout(eu),eu=null),tu()});var ru=await Ao(Object.assign({"./partname.de.json":()=>c(()=>import(`./partname.de-CasbDYIn-DwVjtktH.js`),[]),"./partname.en.json":()=>c(()=>import(`./partname.en-SwvsHalz-DX5-ex1_.js`),[])}));A.registerContribution(to,{name:jc,label:`Active part`,component:`<docks-part-name></docks-part-name>`});var iu=class extends Go{doBeforeUI(){this.watch(j,()=>{this.requestUpdate()})}render(){let e=j.get()?.tabContribution?.icon||`box`;return y`
            <wa-button 
                appearance="plain"
                size="s"
                title="${ru.ACTIVE_PART}">
                ${L(e,{label:`Part`,slot:`start`})}
                ${Ql()}
            </wa-button>
        `}};iu=T([a(`docks-part-name`)],iu);var au=he(`DocksExtensions`),ou=await Ao(Object.assign({"./extensions.de.json":()=>c(()=>import(`./extensions.de-1qw2hcMd-CTIwMo45.js`),[]),"./extensions.en.json":()=>c(()=>import(`./extensions.en-eFo8vEqo-e9xsMyRg.js`),[])})),su=class extends Wc{constructor(...e){super(...e),this.filterText=``,this.showRegisterDialog=!1,this.registerExtensionData={},this.handleRegisterDialogAfterHide=()=>{this.finishRegisterDialogClose()}}doInitUI(){_(No,()=>{this.requestUpdate()})}onExtensionDblClick(){}enable(e){Z.enable(e.id,!0),this.requestUpdate()}disable(e){Z.disable(e.id,!0),this.requestUpdate()}isExtensionRequired(e){let t=oc.getCurrentApp();return!t||!t.extensions?!1:t.extensions.includes(e)}selectionChanged(e){let t=e.detail.selection||[];this.selectedExtension=t.length>0&&t[0].model?t[0].model:void 0}getFilteredExtensions(){if(!this.filterText.trim())return Z.getExtensions();let e=this.filterText.toLowerCase();return Z.getExtensions().filter(t=>String(t.name).toLowerCase().includes(e)||(t.description?String(t.description).toLowerCase().includes(e):!1)||t.id.toLowerCase().includes(e))}getGroupedExtensions(){let e=this.getFilteredExtensions(),t=[],n=[];return e.forEach(e=>{Z.isEnabled(e.id)?t.push(e):n.push(e)}),t.sort((e,t)=>String(e.name).localeCompare(String(t.name))),n.sort((e,t)=>String(e.name).localeCompare(String(t.name))),{enabled:t,available:n}}isExternalExtension(e){return e.external===!0}handleFilterInput(e){this.filterText=e.target.value,this.requestUpdate()}clearFilter(){this.filterText=``,this.requestUpdate()}async handleRegisterExtension(){try{let e=await cc(`Enter extension URL or source identifier:`,``,!1);if(!e)return;await yo.runAsync(`Registering extension`,async()=>{let t=e;Mo.isGitHubUrl(e)&&(t=Mo.convertGitHubUrlToSource(e));let n=Mo.parseSource(t);n?.type===`github`?await this.fetchGitHubMetadata(n,t):(this.registerExtensionData={url:t,id:``,name:``,description:``},this.showRegisterDialog=!0,this.requestUpdate())})}catch(e){O(`Failed to register extension: ${e}`)}}async fetchGitHubMetadata(e,t){try{let n=await Mo.fetchGitHubPackageJson(e),r=e.owner,i=e.repo,a=n.name||`ext.${r}-${i}`,o=n.name||`${r}/${i}`,s=n.description||``,c=n.version||``,l=n.author||(typeof n.author==`string`?n.author:n.author?.name)||``;this.registerExtensionData={id:a,name:o,description:s,url:t,version:c,author:l,icon:`puzzle-piece`,external:!0},this.showRegisterDialog=!0,this.requestUpdate()}catch(e){au.warn(`Could not fetch package.json, using defaults: ${e}`),this.registerExtensionData={url:t,id:``,name:``,description:``},this.showRegisterDialog=!0,this.requestUpdate()}}async confirmRegisterExtension(){if(!this.registerExtensionData.url)O(`URL is required`);else if(!this.registerExtensionData.id)O(`Extension ID is required`);else if(!this.registerExtensionData.name)O(`Extension name is required`);else try{await yo.runAsync(`Registering extension`,async()=>{let e={id:this.registerExtensionData.id,name:this.registerExtensionData.name,description:this.registerExtensionData.description,url:this.registerExtensionData.url,version:this.registerExtensionData.version,author:this.registerExtensionData.author,icon:this.registerExtensionData.icon||`puzzle-piece`,external:!0};Z.registerExtension(e),await Z.loadExtensionFromUrl(this.registerExtensionData.url,e.id),Le(`Extension ${e.name} registered successfully`),this.closeRegisterDialog(),this.registerExtensionData={},this.requestUpdate()})}catch(e){O(`Failed to register extension: ${e}`)}}closeRegisterDialog(){let e=this.renderRoot.querySelector(`wa-dialog`);e&&e.open!==!1?e.open=!1:this.finishRegisterDialogClose()}finishRegisterDialogClose(){this.showRegisterDialog=!1,this.registerExtensionData={},this.requestUpdate()}cancelRegisterExtension(){this.closeRegisterDialog()}renderToolbar(){return y`
            <wa-input
                placeholder="${ou.FILTER_PLACEHOLDER}"
                .value=${this.filterText}
                @input=${e=>this.handleFilterInput(e)}
                @wa-clear=${()=>this.clearFilter()}
                with-clear
                size="s"
                style="width: 300px;">
                <wa-icon slot="start" name="magnifying-glass" label="Filter"></wa-icon>
            </wa-input>
            <wa-button 
                variant="primary" 
                appearance="plain"
                @click=${()=>this.handleRegisterExtension()}
                title="Register a new extension">
                <wa-icon name="plus" label="Add"></wa-icon>
                Register Extension
            </wa-button>
        `}renderContent(){let e=this.getGroupedExtensions(),t=e.enabled.length>0||e.available.length>0;return y`
            ${h(this.showRegisterDialog,()=>y`
                <wa-dialog 
                    label="Register Extension"
                    open
                    @wa-after-hide=${this.handleRegisterDialogAfterHide}
                    style="--wa-dialog-width: 500px;">
                    <div style="display: flex; flex-direction: column; gap: 1rem; padding: 1rem;">
                        <wa-input
                            label="Extension ID *"
                            .value=${this.registerExtensionData.id||``}
                            @input=${e=>{this.registerExtensionData.id=e.target.value,this.requestUpdate()}}
                            required
                            hint="Unique identifier for the extension (e.g., 'ext.my-extension')">
                        </wa-input>
                        
                        <wa-input
                            label="Name *"
                            .value=${this.registerExtensionData.name||``}
                            @input=${e=>{this.registerExtensionData.name=e.target.value,this.requestUpdate()}}
                            required
                            hint="Display name of the extension">
                        </wa-input>
                        
                        <wa-input
                            label="Description"
                            .value=${this.registerExtensionData.description||``}
                            @input=${e=>{this.registerExtensionData.description=e.target.value,this.requestUpdate()}}
                            hint="Description of what the extension does">
                        </wa-input>
                        
                        <wa-input
                            label="URL *"
                            .value=${this.registerExtensionData.url||``}
                            @input=${e=>{this.registerExtensionData.url=e.target.value,this.requestUpdate()}}
                            required
                            readonly
                            hint="Extension source URL or identifier">
                        </wa-input>
                        
                        <div style="display: flex; gap: 0.5rem;">
                            <wa-input
                                label="Version"
                                .value=${this.registerExtensionData.version||``}
                                @input=${e=>{this.registerExtensionData.version=e.target.value,this.requestUpdate()}}
                                style="flex: 1;"
                                hint="Extension version">
                            </wa-input>
                            
                            <wa-input
                                label="Author"
                                .value=${this.registerExtensionData.author||``}
                                @input=${e=>{this.registerExtensionData.author=e.target.value,this.requestUpdate()}}
                                style="flex: 1;"
                                hint="Extension author">
                            </wa-input>
                        </div>
                        
                        <wa-input
                            label="Icon"
                            .value=${this.registerExtensionData.icon||`puzzle-piece`}
                            @input=${e=>{this.registerExtensionData.icon=e.target.value,this.requestUpdate()}}
                            hint="Icon name (FontAwesome icon)">
                        </wa-input>
                        
                        <div style="display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: 1rem;">
                            <wa-button 
                                variant="default" 
                                @click=${()=>this.cancelRegisterExtension()}>
                                Cancel
                            </wa-button>
                            <wa-button 
                                variant="primary" 
                                @click=${()=>this.confirmRegisterExtension()}
                                ?disabled=${!this.registerExtensionData.id||!this.registerExtensionData.name||!this.registerExtensionData.url}>
                                Register
                            </wa-button>
                        </div>
                    </div>
                </wa-dialog>
            `)}
            <wa-split-panel position="30" class="extensions-split-panel">
                <div slot="start" class="extensions-tree-panel">
                    <wa-scroller class="extensions-tree-scroller" orientation="vertical">
                        <wa-tree 
                            selection="leaf"
                            style="--indent-guide-width: 1px;" 
                            @wa-selection-change="${this.selectionChanged}">
                            ${t?y`
                                ${e.enabled.length>0?y`
                                    <wa-tree-item expanded>
                                        <span>
                                            <wa-icon name="check-circle" style="color: var(--wa-color-success-50);"></wa-icon>
                                            ${ou.INSTALLED} (${e.enabled.length})
                                        </span>
                                        ${e.enabled.map(e=>{let t=this.isExternalExtension(e);return y`
                                                <wa-tree-item @dblclick=${this.nobubble(this.onExtensionDblClick)} .model=${e}>
                                                    <span>${L(e.icon)}</span> ${e.name}${t?y` <span style="opacity: 0.6; font-size: 0.9em; margin-left: 0.5rem;">(External)</span>`:``}
                                                </wa-tree-item>
                                            `})}
                                    </wa-tree-item>
                                `:``}
                                ${e.available.length>0?y`
                                    <wa-tree-item expanded>
                                        <span>
                                            <wa-icon name="circle" style="color: var(--wa-color-neutral-50);"></wa-icon>
                                            ${ou.AVAILABLE} (${e.available.length})
                                        </span>
                                        ${e.available.map(e=>{let t=this.isExternalExtension(e);return y`
                                                <wa-tree-item @dblclick=${this.nobubble(this.onExtensionDblClick)} .model=${e}>
                                                    <span>${L(e.icon)}</span> ${e.name}${t?y` <span style="opacity: 0.6; font-size: 0.9em; margin-left: 0.5rem;">(External)</span>`:``}
                                                </wa-tree-item>
                                            `})}
                                    </wa-tree-item>
                                `:``}
                            `:``}
                            ${t?``:y`
                                <div style="padding: 1em; text-align: center; opacity: 0.7;">
                                    ${ou.NO_MATCHES({filterText:this.filterText})}
                                </div>
                            `}
                        </wa-tree>
                    </wa-scroller>
                </div>
                <wa-scroller slot="end" class="extensions-detail-scroller" orientation="vertical">
                <div class="extensions-detail-content">
                    ${h(this.selectedExtension,e=>{let t=this.isExternalExtension(e),n=Z.isEnabled(e.id);return y`
                                <h1>${L(e.icon)} ${e.name}${t?` (External)`:``}</h1>
                                ${h(t,()=>y`
                                    <div class="marketplace-badge">
                                        <wa-icon name="store"></wa-icon>
                                        <span>${ou.EXTERNAL_EXTENSION}</span>
                                    </div>
                                `)}
                                <hr>
                                <div>
                                    ${h(n,()=>y`
                                        <wa-button 
                                            title="${this.isExtensionRequired(e.id)?ou.REQUIRED_HINT:ou.DISABLE_TITLE}" 
                                            @click="${()=>this.disable(e)}"
                                            variant="danger" 
                                            appearance="plain"
                                            ?disabled=${this.isExtensionRequired(e.id)}>
                                            <wa-icon name="xmark" label="Uninstall"></wa-icon>&nbsp;${ou.UNINSTALL}
                                        </wa-button>
                                        ${h(this.isExtensionRequired(e.id),()=>y`
                                            <div class="required-hint">
                                                <wa-icon name="info-circle" style="color: var(--wa-color-primary-50);"></wa-icon>
                                                <span>${ou.REQUIRED_HINT}</span>
                                            </div>
                                        `)}
                                    `,()=>y`
                                        <wa-button 
                                            title="${ou.ENABLE_TITLE}" 
                                            @click="${()=>this.enable(e)}"
                                            variant="brand" 
                                            appearance="plain">
                                            <wa-icon name="download" label="Install"></wa-icon>&nbsp;${ou.INSTALL}
                                        </wa-button>
                                    `)}
                                </div>

                                ${h(e.experimental,()=>y`
                                    <div style="margin-top: 1em;">
                                        <wa-button size="s" variant="warning" appearance="plain">
                                            <wa-icon name="triangle-exclamation" label="Warning"></wa-icon>
                                        </wa-button>
                                        <small><i>${ou.EXPERIMENTAL}</i></small>
                                    </div>
                                `)}

                                ${h(e.version||e.author,()=>y`
                                    <div style="margin-top: 1em; display: flex; flex-direction: column; gap: 0.5rem;">
                                        ${h(e.version,()=>y`
                                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                                <wa-icon name="tag" style="font-size: 0.9em; opacity: 0.7;"></wa-icon>
                                                <span style="font-size: 0.9em; opacity: 0.8;">${ou.VERSION} <strong>${e.version}</strong></span>
                                            </div>
                                        `)}
                                        ${h(e.author,()=>y`
                                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                                <wa-icon name="user" style="font-size: 0.9em; opacity: 0.7;"></wa-icon>
                                                <span style="font-size: 0.9em; opacity: 0.8;">${ou.AUTHOR} <strong>${e.author}</strong></span>
                                            </div>
                                        `)}
                                    </div>
                                `)}

                                <p style="margin-top: 1em;">${e.description}</p>

                                ${h(e.dependencies&&e.dependencies.length>0,()=>y`
                                    <div style="margin-top: 1.5em;">
                                        <h3 style="margin-bottom: 0.5em;">
                                            <wa-icon name="puzzle-piece" style="font-size: 0.9em;"></wa-icon>
                                            ${ou.DEPENDENCIES}
                                        </h3>
                                        <div class="dependencies-list">
                                            ${e.dependencies.map(e=>{let t=Z.getExtensions().find(t=>t.id===e),n=Z.isEnabled(e);return y`
                                                    <div class="dependency-item">
                                                        <wa-icon 
                                                            name="${n?`check-circle`:`circle`}" 
                                                            style="color: ${n?`var(--wa-color-success-50)`:`var(--wa-color-neutral-50)`};">
                                                        </wa-icon>
                                                        ${L(t?.icon??`puzzle-piece`)}
                                                        <span>${t?.name||e}</span>
                                                        ${n?``:y`
                                                            <span class="dependency-badge">${ou.NOT_INSTALLED}</span>
                                                        `}
                                                    </div>
                                                `})}
                                        </div>
                                        <small style="opacity: 0.7; display: block; margin-top: 0.5em;">
                                            <wa-icon name="info-circle" style="font-size: 0.9em;"></wa-icon>
                                            ${ou.DEPENDENCIES_HINT}
                                        </small>
                                    </div>
                                `)}
                            `})}
                </div>
                </wa-scroller>
            </wa-split-panel>
        `}static{this.styles=r`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        .extensions-split-panel {
            flex: 1;
            min-height: 0;
            height: 100%;
        }

        .extensions-tree-panel {
            display: flex;
            flex-direction: column;
            height: 100%;
            min-height: 0;
            overflow: hidden;
        }

        .extensions-tree-scroller {
            flex: 1;
            min-height: 0;
        }

        .extensions-detail-scroller {
            height: 100%;
            min-height: 0;
        }

        .extensions-detail-content {
            padding: 1em;
        }

        wa-tree-item > span {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        wa-tree-item:has(> wa-tree-item) {
            font-weight: 500;
        }

        .dependencies-list {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .dependency-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem;
            border-radius: 4px;
            background: var(--wa-color-surface-variant);
        }

        .dependency-item wa-icon:first-child {
            flex-shrink: 0;
        }

        .dependency-item icon {
            flex-shrink: 0;
        }

        .dependency-item span:not(.dependency-badge) {
            flex: 1;
        }

        .dependency-badge {
            font-size: 0.85rem;
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            background: var(--wa-color-warning-100);
            color: var(--wa-color-warning-900);
        }

        .required-hint {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-top: 0.75rem;
            padding: 0.5rem;
            border-radius: 4px;
            background: var(--wa-color-primary-10);
            color: var(--wa-color-primary-70);
            font-size: 0.875rem;
        }

        .required-hint wa-icon {
            flex-shrink: 0;
        }

        .required-hint span {
            line-height: 1.4;
        }

        .marketplace-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.375rem 0.875rem;
            border-radius: 4px;
            background: var(--wa-color-primary-10);
            color: var(--wa-color-primary-70);
            font-size: 0.875rem;
            font-weight: 500;
            margin-top: 0.75rem;
            margin-bottom: 0.5rem;
            border: 1px solid var(--wa-color-primary-30);
        }
    `}};T([v()],su.prototype,`selectedExtension`,void 0),T([v()],su.prototype,`filterText`,void 0),T([v()],su.prototype,`showRegisterDialog`,void 0),T([v()],su.prototype,`registerExtensionData`,void 0),su=T([a(`docks-extensions`)],su);var cu=await Ao(Object.assign({"./logterminal.de.json":()=>c(()=>import(`./logterminal.de-Cg5i5Se1-FGQOp2E1.js`),[]),"./logterminal.en.json":()=>c(()=>import(`./logterminal.en-CkMGep0Y-BcGqg9A8.js`),[])})),lu=class extends Wc{constructor(...e){super(...e),this.messages=[],this.autoScroll=!0,this.filter=`all`,this.containerRef=d()}connectedCallback(){super.connectedCallback(),this.loadSettings(),pe(this.log.bind(this))}disconnectedCallback(){super.disconnectedCallback(),me()}log(e,t,n=`info`){let r={timestamp:new Date,level:n,source:e,message:t};this.messages=[...this.messages,r],this.autoScroll&&this.updateComplete.then(()=>{let e=this.containerRef.value;e&&(e.scrollTop=e.scrollHeight)})}clear(){this.messages=[]}getFilteredMessages(){return this.filter===`all`?this.messages:this.messages.filter(e=>e.level===this.filter)}formatTimestamp(e){return e.toLocaleTimeString(`en-US`,{hour12:!1,hour:`2-digit`,minute:`2-digit`,second:`2-digit`})}getLevelIcon(e){switch(e){case`info`:return`circle-info`;case`warning`:return`triangle-exclamation`;case`error`:return`circle-xmark`;case`debug`:return`bug`}}getLevelColor(e){switch(e){case`info`:return`var(--wa-color-primary-text, #0066cc)`;case`warning`:return`var(--wa-color-warning-text, #ff9800)`;case`error`:return`var(--wa-color-danger-text, #dc3545)`;case`debug`:return`var(--wa-color-neutral-text-subtle, #6c757d)`}}renderToolbar(){let e=this.messages.filter(e=>e.level===`info`).length,t=this.messages.filter(e=>e.level===`warning`).length,n=this.messages.filter(e=>e.level===`error`).length,r=this.messages.filter(e=>e.level===`debug`).length;return y`
            <docks-command 
                icon="list"
                title="${cu.ALL_LOGS}"
                appearance="${this.filter===`all`?`filled`:`plain`}"
                variant="${this.filter===`all`?`brand`:`neutral`}"
                .action=${()=>{this.filter=`all`,this.saveSettings()}}>
                ${cu.ALL} (${this.messages.length})
            </docks-command>

            <docks-command 
                icon="circle-info"
                title="${cu.INFO_LOGS}"
                appearance="${this.filter===`info`?`filled`:`plain`}"
                variant="${this.filter===`info`?`brand`:`neutral`}"
                .action=${()=>{this.filter=`info`,this.saveSettings()}}>
                ${cu.INFO}${e>0?` (${e})`:``}
            </docks-command>

            <docks-command 
                icon="triangle-exclamation"
                title="${cu.WARNING_LOGS}"
                appearance="${this.filter===`warning`?`filled`:`plain`}"
                variant="${this.filter===`warning`?`brand`:`neutral`}"
                .action=${()=>{this.filter=`warning`,this.saveSettings()}}>
                ${cu.WARNINGS}${t>0?` (${t})`:``}
            </docks-command>

            <docks-command 
                icon="circle-xmark"
                title="${cu.ERROR_LOGS}"
                appearance="${this.filter===`error`?`filled`:`plain`}"
                variant="${this.filter===`error`?`brand`:`neutral`}"
                .action=${()=>{this.filter=`error`,this.saveSettings()}}>
                ${cu.ERRORS}${n>0?` (${n})`:``}
            </docks-command>

            <docks-command 
                icon="bug"
                title="${cu.DEBUG_LOGS}"
                appearance="${this.filter===`debug`?`filled`:`plain`}"
                variant="${this.filter===`debug`?`brand`:`neutral`}"
                .action=${()=>{this.filter=`debug`,this.saveSettings()}}>
                ${cu.DEBUG}${r>0?` (${r})`:``}
            </docks-command>

            <wa-divider orientation="vertical"></wa-divider>

            <docks-command 
                icon="arrow-down" 
                title="${this.autoScroll?cu.AUTO_SCROLL_ENABLED:cu.AUTO_SCROLL_DISABLED}"
                appearance="${this.autoScroll?`filled`:`plain`}"
                variant="${this.autoScroll?`brand`:`neutral`}"
                .action=${()=>{this.autoScroll=!this.autoScroll,this.saveSettings()}}>
                ${this.autoScroll?cu.AUTO_SCROLL:cu.MANUAL}
            </docks-command>

            <docks-command 
                icon="trash" 
                title="${cu.CLEAR_LOGS}"
                .action=${()=>this.clear()}>
                ${cu.CLEAR}
            </docks-command>
        `}renderContent(){let e=this.getFilteredMessages();return y`
            <div class="log-terminal">
                <div class="messages" ${i(this.containerRef)}>
                    ${e.length===0?y`<div class="empty-state">${cu.NO_LOG_MESSAGES}</div>`:e.map(e=>y`
                            <div class="message" data-level="${e.level}">
                                <span class="timestamp">${this.formatTimestamp(e.timestamp)}</span>
                                <wa-icon 
                                    name="${this.getLevelIcon(e.level)}" 
                                    label="${e.level}"
                                    style="color: ${this.getLevelColor(e.level)}">
                                </wa-icon>
                                <span class="source">[${e.source}]</span>
                                <span class="text">${e.message}</span>
                            </div>
                        `)}
                </div>
            </div>
        `}static{this.styles=r`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
            width: 100%;
        }

        .log-terminal {
            display: flex;
            flex-direction: column;
            height: 100%;
            width: 100%;
        }

        .messages {
            flex: 1;
            overflow-y: auto;
            padding: 0.5rem;
            font-family: var(--wa-font-mono);
            font-size: 0.875rem;
            line-height: 1.5;
        }

        .message {
            display: flex;
            gap: 0.5rem;
            padding: 0.25rem 0.5rem;
            align-items: baseline;
            border-radius: var(--wa-border-radius-small);
        }

        .message:hover {
            background: var(--wa-color-neutral-background-hover);
        }

        .timestamp {
            color: var(--wa-color-neutral-text-subtle);
            font-size: 0.75rem;
            white-space: nowrap;
        }

        .source {
            color: var(--wa-color-primary-text);
            font-weight: 500;
            white-space: nowrap;
        }

        .text {
            color: var(--wa-color-neutral-text);
            word-break: breaword;
        }

        .message[data-level="error"] .text {
            color: var(--wa-color-danger-text);
        }

        .message[data-level="warning"] .text {
            color: var(--wa-color-warning-text);
        }

        .message[data-level="debug"] .text {
            color: var(--wa-color-neutral-text-subtle);
        }

        .empty-state {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
            color: var(--wa-color-neutral-text-subtle);
            font-style: italic;
        }

        wa-icon {
            flex-shrink: 0;
        }
    `}async loadSettings(){let e=await this.getDialogSetting();e&&(typeof e.filter==`string`&&(e.filter===`all`||[`info`,`warning`,`error`,`debug`].includes(e.filter))&&(this.filter=e.filter),typeof e.autoScroll==`boolean`&&(this.autoScroll=e.autoScroll))}async saveSettings(){await this.setDialogSetting({filter:this.filter,autoScroll:this.autoScroll})}};T([v()],lu.prototype,`messages`,void 0),T([v()],lu.prototype,`autoScroll`,void 0),T([v()],lu.prototype,`filter`,void 0),lu=T([a(`docks-log-terminal`)],lu);var uu=class extends yt{constructor(...e){super(...e),this.cmd=``,this.title=``,this.label=!1,this.disabled=!1,this.appearance=`plain`,this.variant=`neutral`,this.size=`s`,this.params={},this.withCaret=!0,this.placement=`bottom-start`,this.dropdownContributions=[]}handleSelect(e){ml(e)}getKeybinding(){if(!this.cmd||this.action)return null;let e=Ho.getKeyBindingsForCommand(this.cmd);return e.length>0?e[0]:null}hasLightDomContent(){return Array.from(this.childNodes).some(e=>e.nodeType===Node.TEXT_NODE?(e.textContent?.trim().length??0)>0:e.nodeType===Node.ELEMENT_NODE)}isIconOnlyDropdownTrigger(){return!this.label&&!this.hasLightDomContent()}renderDropdownTriggerIcon(e){return this.icon?L(this.icon,{label:this.title,slot:e}):n}doBeforeUI(){this.dropdown&&(this.dropdownContributions=A.getContributions(this.dropdown),_(qe,e=>{this.dropdown&&e.target===this.dropdown&&(this.dropdownContributions=e.contributions)}))}willUpdate(e){super.willUpdate?.(e),this.dropdown&&e.has(`dropdown`)&&(this.dropdownContributions=A.getContributions(this.dropdown))}handleToolbarClick(e){this.disabled||(e&&e.stopPropagation(),this.action?this.action(e):this.cmd&&this.executeCommand(this.cmd,this.params))}render(){let e=this.getKeybinding();if(this.dropdown){let t=this.isIconOnlyDropdownTrigger(),r=t?void 0:`start`;return y`
                <wa-dropdown 
                    placement=${this.placement}
                    @wa-select=${e=>this.handleSelect(e)}>
                    <wa-button 
                        slot="trigger"
                        appearance=${this.appearance}
                        variant=${this.variant}
                        size=${this.size}
                        ?disabled=${this.disabled}
                        ?with-caret=${this.withCaret}
                        title=${e?`${this.title} (${e})`:this.title}>
                        ${this.renderDropdownTriggerIcon(r)}
                        ${t?n:y`<slot></slot>`}
                        ${this.label?this.title:n}
                    </wa-button>
                    
                    ${this.title?y`
                        <h6 style="padding: var(--wa-space-xs) var(--wa-space-s); margin: 0; color: var(--wa-color-neutral-50); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">
                            ${this.title}
                        </h6>
                    `:n}
                    
                    ${this.dropdownContributions.map(e=>yl(e))}
                    
                    ${this.cmd?y`
                        <wa-divider></wa-divider>
                        ${_l({cmd:this.cmd,icon:this.icon,label:this.title,params:this.params,disabled:this.disabled})}
                    `:n}
                </wa-dropdown>
            `}return y`
            <wa-button
                appearance=${this.appearance}
                variant=${this.variant}
                size=${this.size}
                ?disabled=${this.disabled}
                title=${e?`${this.title} (${e})`:this.title}
                @click=${e=>this.handleToolbarClick(e)}>
                ${L(this.icon,{label:this.title,slot:`start`})}
                <slot></slot>
            </wa-button>
        `}static{this.styles=r`
        :host {
            display: inline-block;
        }
    `}};T([b()],uu.prototype,`cmd`,void 0),T([b({type:Object,attribute:!1})],uu.prototype,`action`,void 0),T([b()],uu.prototype,`title`,void 0),T([b()],uu.prototype,`label`,void 0),T([b()],uu.prototype,`icon`,void 0),T([b({type:Boolean})],uu.prototype,`disabled`,void 0),T([b()],uu.prototype,`appearance`,void 0),T([b()],uu.prototype,`variant`,void 0),T([b()],uu.prototype,`size`,void 0),T([b({type:Object,attribute:!1})],uu.prototype,`params`,void 0),T([b()],uu.prototype,`dropdown`,void 0),T([b({type:Boolean,attribute:`with-caret`})],uu.prototype,`withCaret`,void 0),T([b()],uu.prototype,`placement`,void 0),T([v()],uu.prototype,`dropdownContributions`,void 0),uu=T([a(`docks-command`)],uu);var du=await Ao(Object.assign({"./fastviews.de.json":()=>c(()=>import(`./fastviews.de-4JSaaV13-DKWsEvsN.js`),[]),"./fastviews.en.json":()=>c(()=>import(`./fastviews.en-Winlbk49-CB-A2pKs.js`),[])})),fu=class extends yt{constructor(...e){super(...e),this.target=``,this.title=``,this.disabled=!1,this.appearance=`plain`,this.size=`s`,this.placement=`bottom-start`,this.tabContributions=[],this.drawerOpen=!1,this.drawerSize=`50vw`,this.drawerRef=d(),this.tabsRef=d(),this.resizeHandleRef=d(),this.resizing=null}getDrawerTabsId(){return`fastviews-drawer-tabs-${this.target}`}handleTabClick(e){if(!this.disabled){if(this.containerId){let t=document.querySelector(`docks-tabs#${this.containerId}`);if(!t){console.error(`fastviews: Tab container with id "${this.containerId}" not found`);return}t.open(e)}else this.drawerOpen=!0,this.updateComplete.then(()=>{let t=this.tabsRef.value;t&&t.open(e)})}}handleDrawerHide(){this.drawerOpen=!1}startResize(e){e.preventDefault(),e.stopPropagation();let t=this.drawerRef.value;if(!t)return;let n=(()=>{let e=t.shadowRoot?.querySelector(`[part="panel"]`);if(e&&e.offsetWidth>0)return e.offsetWidth;let n=(window.getComputedStyle(t).getPropertyValue(`--size`)||this.drawerSize).match(/^(\d+(?:\.\d+)?)(px|vw|vh|%)$/);if(n){let e=parseFloat(n[1]),t=n[2];if(t===`px`)return e;if(t===`vw`)return e/100*window.innerWidth;if(t===`vh`)return e/100*window.innerHeight;if(t===`%`)return e/100*window.innerWidth}return 0})();n===0&&(n=window.innerWidth*.5);let r=e=>{this.resizing&&(e.preventDefault(),e.stopPropagation(),this.resizing.rafId!==null&&cancelAnimationFrame(this.resizing.rafId),this.resizing.rafId=requestAnimationFrame(()=>{if(!this.resizing)return;let t=this.resizing.startX-e.clientX,n=Math.round(this.resizing.startSize+t),r=Math.round(window.innerWidth*.9);if(n>=200&&n<=r){this.drawerSize=`${n}px`;let e=this.drawerRef.value;e&&(e.style.setProperty(`--size`,this.drawerSize),e.style.setProperty(`transition`,`none`))}this.resizing.rafId=null}))},i=()=>{if(this.resizing){this.resizing.rafId!==null&&(cancelAnimationFrame(this.resizing.rafId),this.resizing.rafId=null),document.removeEventListener(`mousemove`,this.resizing.handleMouseMove),document.removeEventListener(`mouseup`,this.resizing.handleMouseUp),document.body.style.cursor=``,document.body.style.userSelect=``;let e=this.drawerRef.value;e&&e.style.removeProperty(`transition`),this.resizing=null}};this.resizing={startX:e.clientX,startSize:n,handleMouseMove:r,handleMouseUp:i,rafId:null},document.addEventListener(`mousemove`,r,{passive:!1}),document.addEventListener(`mouseup`,i,{passive:!1}),document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`}doBeforeUI(){this.target&&(this.loadTabContributions(),_(qe,e=>{this.target&&e.target===this.target&&this.loadTabContributions()}))}loadTabContributions(){if(!this.target)return;let e=A.getContributions(this.target);this.tabContributions=e.filter(e=>`name`in e),this.requestUpdate()}renderTabContribution(e){return y`
            <wa-dropdown-item 
                @click=${()=>this.handleTabClick(e)}>
                ${L(e.icon,{label:e.label,slot:`icon`})}
                ${e.label}
            </wa-dropdown-item>
        `}render(){return!this.target||this.tabContributions.length===0?n:y`
            <wa-dropdown placement=${this.placement}>
                <wa-button 
                    slot="trigger"
                    appearance=${this.appearance}
                    size=${this.size}
                    ?disabled=${this.disabled}
                    with-caret
                    title=${this.title}>
                    ${L(this.icon,{label:this.title,slot:`start`})}
                    <slot></slot>
                </wa-button>
                
                ${this.title?y`
                    <h6 style="padding: var(--wa-space-xs) var(--wa-space-s); margin: 0; color: var(--wa-color-neutral-50); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">
                        ${this.title}
                    </h6>
                `:n}
                
                ${this.tabContributions.map(e=>this.renderTabContribution(e))}
            </wa-dropdown>

            ${this.containerId?n:y`
                <wa-drawer 
                    ${i(this.drawerRef)}
                    label="${this.title||du.FAST_VIEWS}"
                    placement="end"
                    ?open=${this.drawerOpen}
                    @wa-hide=${this.handleDrawerHide}
                    style="--size: ${this.drawerSize};">
                    <div 
                        ${i(this.resizeHandleRef)}
                        class="resize-handle"
                        @mousedown=${this.startResize}>
                    </div>
                    <docks-tabs 
                        ${i(this.tabsRef)}
                        id="${this.getDrawerTabsId()}"
                        style="width: 100%; height: 100%; display: flex; flex-direction: column;">
                    </docks-tabs>
                </wa-drawer>
            `}
        `}static{this.styles=r`
        :host {
            display: inline-block;
        }

        wa-drawer {
            position: relative;
        }

        wa-drawer::part(panel) {
            position: relative;
        }

        .resize-handle {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 4px;
            cursor: col-resize;
            z-index: 1000;
            background: transparent;
            transition: background-color 0.2s;
            user-select: none;
            touch-action: none;
        }

        .resize-handle:hover {
            background: var(--wa-color-brand-fill-loud);
        }

        .resize-handle:active {
            background: var(--wa-color-brand-fill-loud);
        }
    `}};T([b()],fu.prototype,`target`,void 0),T([b()],fu.prototype,`title`,void 0),T([b()],fu.prototype,`icon`,void 0),T([b({type:Boolean})],fu.prototype,`disabled`,void 0),T([b()],fu.prototype,`appearance`,void 0),T([b()],fu.prototype,`size`,void 0),T([b()],fu.prototype,`placement`,void 0),T([b()],fu.prototype,`containerId`,void 0),T([v()],fu.prototype,`tabContributions`,void 0),T([v()],fu.prototype,`drawerOpen`,void 0),T([v()],fu.prototype,`drawerSize`,void 0),fu=T([a(`docks-fastviews`)],fu);function pu(){let e=document.getElementById(`global-dialog-container`);return e||(e=document.createElement(`div`),e.id=`global-dialog-container`,document.body.appendChild(e)),e}var mu=e=>{try{return new Intl.DisplayNames([e],{type:`language`}).of(e)||e.toUpperCase()}catch{return e.toUpperCase()}},hu=()=>[...Co.get()].sort(),gu=async()=>{let e=hu(),n=Do.get();return new Promise(r=>{let i=pu(),a=!1,o=()=>{let e=i.querySelector(`wa-dialog`);e&&!a&&(e.open=!1)},s=()=>{a||(a=!0,t(y``,i),r())},c=async e=>{await k.set(bo,e),o()},l=y`
            <wa-dialog 
                label="Select Language" 
                open 
                light-dismiss
                @wa-after-hide=${s}>
                <style>
                    .language-list {
                        display: flex;
                        flex-direction: column;
                        gap: 0.5rem;
                        padding: 1rem;
                        min-width: 300px;
                        max-height: 400px;
                        overflow-y: auto;
                    }
                    
                    .language-item {
                        display: flex;
                        align-items: center;
                        padding: 0.75rem;
                        border-radius: var(--wa-border-radius-small);
                        cursor: pointer;
                        transition: background-color 0.2s;
                    }
                    
                    .language-item:hover {
                        background-color: var(--wa-color-neutral-fill-quiet);
                    }
                    
                    .language-item.active {
                        background-color: var(--wa-color-brand-fill-quiet);
                        font-weight: 600;
                    }
                    
                    .language-code {
                        font-family: monospace;
                        margin-right: 0.75rem;
                        min-width: 3rem;
                        color: var(--wa-color-neutral-600);
                    }
                    
                    .language-name {
                        flex: 1;
                    }
                </style>
                
                <div class="language-list">
                    ${e.map(e=>y`
                        <div 
                            class="language-item ${e===n?`active`:``}"
                            @click=${()=>c(e)}>
                            <span class="language-code">${e.toUpperCase()}</span>
                            <span class="language-name">${mu(e)}</span>
                        </div>
                    `)}
                </div>
            </wa-dialog>
        `;t(l,i)})},_u=class extends Go{static{this.styles=r`
        :host {
            display: inline-block;
        }
    `}render(){let e=Do.get(),t=mu(e),n=`${t} ${e.toUpperCase()}`;return y`
            <wa-button 
                appearance="plain" 
                size="s"
                title="Current language: ${t}"
                @click=${()=>gu()}>
                ${L(`language`)}
                ${n}
            </wa-button>
        `}};_u=T([a(`docks-language-selector`)],_u);var vu={showLeftSidebar:!0,showAuxSidebar:!0,showBottomPanel:!0,showLeftAux:!1,showRightAux:!1};function yu(e){return{showLeftSidebar:e.showLeftSidebar??vu.showLeftSidebar,showAuxSidebar:e.showAuxSidebar??vu.showAuxSidebar,showBottomPanel:e.showBottomPanel??vu.showBottomPanel,showLeftAux:e.showLeftAux??vu.showLeftAux,showRightAux:e.showRightAux??vu.showRightAux}}var bu=`layoutPanelVisibility`,xu=`preferredLayoutId`;function Su(e){switch(e){case`standard-bottom-panel`:return{...vu,showBottomPanel:!0,showLeftAux:!1,showRightAux:!1};case`standard-bottom-sidebar`:return{...vu,showBottomPanel:!1,showLeftAux:!0,showRightAux:!1};case`standard-full`:return{...vu,showLeftAux:!0,showRightAux:!0};default:return{...vu,showBottomPanel:!1,showLeftAux:!1,showRightAux:!1}}}function Cu(e){return typeof e==`object`&&e.props?{...vu,showLeftSidebar:e.props.showLeftSidebar!==!1,showAuxSidebar:e.props.showAuxSidebar!==!1,showBottomPanel:e.props.showBottomPanel===!0,showLeftAux:e.props.showLeftAux===!0,showRightAux:e.props.showRightAux===!0}:typeof e==`string`?Su(e):{...vu}}async function wu(e){try{let e=await k.get(bu);if(e&&typeof e==`object`)return yu(e)}catch{}try{let e=await k.get(xu);if(e)return Su(e)}catch{}return Cu(e)}function Tu(e){let t=e??document.getElementById(`app-root`)??document.body;return!t||typeof t.querySelector!=`function`?null:t.querySelector(`docks-standard-layout`)}var Eu=[{key:`showLeftSidebar`,label:`Left sidebar`,icon:`docks layout-standard-left-sidebar`},{key:`showAuxSidebar`,label:`Right sidebar`,icon:`docks layout-standard-right-sidebar`},{key:`showBottomPanel`,label:`Bottom panel`,icon:`docks layout-standard-bottom-panel`},{key:`showLeftAux`,label:`Left Aux`,icon:`docks layout-standard-left-aux`},{key:`showRightAux`,label:`Right Aux`,icon:`docks layout-standard-right-aux`}],Du=class extends Go{constructor(...e){super(...e),this.panels={...vu}}doBeforeUI(){let e=()=>{let e=Tu();this.panels=e?.getPanelVisibility()??{...vu},this.requestUpdate()};return e(),window.addEventListener(`app-loaded`,e),window.addEventListener(`layout-panels-changed`,e),()=>{window.removeEventListener(`app-loaded`,e),window.removeEventListener(`layout-panels-changed`,e)}}async handleSelect(e){let t=Tu();if(!t)return;let n=e.detail?.item,r=n?.value;if(n&&r)try{await t.setPanelVisibility({[r]:n.checked??!1}),this.panels=t.getPanelVisibility()}catch(e){console.error(`Failed to update layout panels:`,e)}}render(){return Tu()?y`
            <wa-dropdown
                placement="bottom-end"
                distance="4"
                size="s"
                @wa-select=${this.handleSelect}>
                <wa-button
                    slot="trigger"
                    appearance="plain"
                    size="s"
                    with-caret
                    title="Show or hide layout panels">
                    ${L(`docks layout-standard-full`,{label:`Layout panels`})}
                </wa-button>
                ${Eu.map(e=>y`
                        <wa-dropdown-item
                            value="${e.key}"
                            type="checkbox"
                            ?checked=${this.panels[e.key]}>
                            ${L(e.icon,{label:e.label,slot:`icon`})}
                            ${e.label}
                        </wa-dropdown-item>
                    `)}
            </wa-dropdown>
        `:y``}static{this.styles=r`
        :host {
            display: inline-block;
        }
    `}};T([v()],Du.prototype,`panels`,void 0),Du=T([a(`docks-layout-switcher`)],Du);function Ou(e){return e}function ku(e){return e.homepage??e.repository}var Au=class extends Wc{constructor(...e){super(...e),this.scrollMode=`none`}static{this.styles=[r`
            .packages-panel {
                padding: 0.75rem;
                box-sizing: border-box;
            }

            .pkg-name a {
                color: inherit;
                text-decoration: underline;
                text-underline-offset: 0.12em;
            }

            .pkg-meta {
                color: var(--wa-color-neutral-60);
                font-size: 0.875em;
            }

            .pkg-meta-label {
                font-weight: 600;
                color: var(--wa-color-neutral-50);
            }
        `]}renderPackageName(e,t){let n=ku(t);return y`
            <span class="pkg-name">
                ${n?y`<a href=${n} target="_blank" rel="noopener noreferrer">${e}</a>`:e}
            </span>
        `}renderMetaRows(e){return y`
            ${e.license?y`
                      <wa-tree-item>
                          <span class="pkg-meta">
                              <span class="pkg-meta-label">License:</span> ${e.license}
                          </span>
                      </wa-tree-item>
                  `:n}
            ${e.description?y`
                      <wa-tree-item>
                          <span class="pkg-meta">
                              <span class="pkg-meta-label">Description:</span> ${e.description}
                          </span>
                      </wa-tree-item>
                  `:n}
        `}renderDependencyNode(e,t,r,i){if(!t)return n;let a=r[e]??[],o=a.length>0||t.license||t.description;return y`
            <wa-tree-item ?expanded=${o}>
                ${this.renderPackageName(e,t)}
                ${this.renderMetaRows(t)}
                ${a.map(e=>{let t=Ou(i[e]);return t?this.renderDependencyNode(e,t,r,i):n})}
            </wa-tree-item>
        `}renderContent(){let e=oc.getCurrentApp(),t=e?.dependencies??{},n=e?.directDependencies&&e.directDependencies.length>0?e.directDependencies:Object.keys(t),r=e?.nestedDependencies??{};return n.length===0?y`<div class="packages-panel">No package information available.</div>`:y`
            <div class="packages-panel">
                <wa-tree style="--indent-guide-width: 1px;">
                    <wa-tree-item expanded>
                        <span>${e?.name??``}</span>
                        ${n.map(e=>this.renderDependencyNode(e,Ou(t[e]),r,t))}
                    </wa-tree-item>
                </wa-tree>
            </div>
        `}};Au=T([a(`docks-npm-packages`)],Au);function ju(e){let t=e.component;return t instanceof Function?t():p(t)}var Mu=class extends Wc{constructor(...e){super(...e),this.scrollMode=`none`,this.attributions=[]}static{this.styles=[r`
            .attributions {
                display: flex;
                flex-direction: column;
                gap: 1.25rem;
                padding: 0.75rem;
                box-sizing: border-box;
            }

            .attribution h3 {
                margin: 0 0 0.5rem;
                font-size: var(--wa-font-size-m);
            }

            .attribution p {
                margin: 0 0 0.5rem;
            }

            .attribution p:last-child {
                margin-bottom: 0;
            }
        `]}doBeforeUI(){this.loadAttributions(),this.subscribe(qe,e=>{e.target===`system.attributions`&&this.loadAttributions()})}loadAttributions(){this.attributions=A.getContributions(oo).filter(e=>`component`in e&&Ye(e))}renderContent(){return this.attributions.length===0?y`<div class="attributions">No attributions to display.</div>`:y`
            <div class="attributions">
                ${this.attributions.map(e=>y`
                        <section class="attribution">
                            ${e.label?y`<h3>${e.label}</h3>`:n}
                            ${ju(e)}
                        </section>
                    `)}
            </div>
        `}};T([v()],Mu.prototype,`attributions`,void 0),Mu=T([a(`docks-attribution`)],Mu),A.registerContribution(uo,{name:Cc,label:`Workspace`,icon:`folder`,component:e=>y`<docks-filebrowser id="${e}"></docks-filebrowser>`}),A.registerContribution(ho,{name:wc,label:`Log Messages`,icon:`list`,component:e=>y`<docks-log-terminal id="${e}"></docks-log-terminal>`}),A.registerContribution(so,{name:Rc,label:`Attributions`,icon:`copyright`,ranking:100,toolbar:!1,contextMenu:!1,component:e=>y`<docks-attribution id="${e}" embedded></docks-attribution>`}),A.registerContribution(so,{name:Ic,label:`Release History`,icon:`clock-rotate-left`,ranking:50,toolbar:!1,contextMenu:!1,component:e=>y`<docks-release-history id="${e}" embedded></docks-release-history>`}),A.registerContribution(so,{name:Lc,label:`NPM Packages`,icon:`cubes`,ranking:0,toolbar:!1,contextMenu:!1,component:e=>y`<docks-npm-packages id="${e}" embedded></docks-npm-packages>`}),A.registerContribution(no,{name:Tc,label:`Info`,icon:`circle-info`,command:`show_version_info`,showLabel:!0}),A.registerContribution(no,{name:Ec,label:`Fast Views`,component:`<docks-fastviews target="system.fastviews-bottomend" icon="bolt" title="Fast Views"></docks-fastviews>`}),A.registerContribution(no,{name:Dc,label:`Language`,component:()=>y`<docks-language-selector></docks-language-selector>`}),A.registerContribution(Qa,{name:Oc,label:`Layout panels`,component:()=>y`<docks-layout-switcher></docks-layout-switcher>`}),A.registerContribution(ro,{name:Pc,command:`open_extensions`,icon:`puzzle-piece`,label:`Extensions`});function Nu(e){let t=e.component??(()=>!e.license||!e.licenseUrl?y`<p>${e.label}</p>`:y`
                <p>
                    ${e.label} is used under the
                    <a href=${e.licenseUrl} target="_blank" rel="noopener noreferrer">${e.license}</a>.
                    ${e.projectUrl?y`
                              See
                              <a href=${e.projectUrl} target="_blank" rel="noopener noreferrer"
                                  >${e.projectLabel??e.projectUrl}</a
                              >.
                          `:n}
                </p>
            `);A.registerContribution(oo,{name:e.name,label:e.label,ranking:e.ranking??0,component:t})}Nu({name:zc,label:`Eclipse Docks`,ranking:1e3,component:()=>y`
        <p>Copyright (c) 2026 The Eclipse Foundation and others.</p>
        <p>
            Eclipse Docks is made available under the
            <a href="https://www.eclipse.org/legal/epl-2.0" target="_blank" rel="noopener noreferrer"
                >Eclipse Public License 2.0</a
            >.
        </p>
    `}),Nu({name:Bc,label:`Font Awesome`,ranking:900,component:()=>y`
        <p>
            Icons by
            <a href="https://fontawesome.com" target="_blank" rel="noopener noreferrer">Font Awesome</a>.
            Font Awesome Free is licensed under
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer"
                >CC BY 4.0</a
            >.
        </p>
    `});var Pu=class extends Uc{constructor(...e){super(...e),this.showLeftAux=!1,this.showBottomPanel=!0,this.showLeftSidebar=!0,this.showAuxSidebar=!0,this.showRightAux=!1,this.panelsInitialized=!1}createRenderRoot(){return this}getPanelVisibility(){return{showLeftSidebar:this.showLeftSidebar,showAuxSidebar:this.showAuxSidebar,showBottomPanel:this.showBottomPanel,showLeftAux:this.showLeftAux,showRightAux:this.showRightAux}}applyPanelVisibility(e){this.showLeftSidebar=e.showLeftSidebar,this.showAuxSidebar=e.showAuxSidebar,this.showBottomPanel=e.showBottomPanel,this.showLeftAux=e.showLeftAux,this.showRightAux=e.showRightAux}async setPanelVisibility(e){let t={...this.getPanelVisibility(),...e};this.applyPanelVisibility(t);try{await k.set(bu,t)}catch(e){throw console.error(`Failed to persist layout panel visibility:`,e),e}window.dispatchEvent(new CustomEvent(`layout-panels-changed`,{detail:{panels:this.getPanelVisibility()}}))}doInitUI(){this.initializePanelVisibility()}async initializePanelVisibility(){if(this.panelsInitialized)return;this.panelsInitialized=!0;let e=await wu(oc.getCurrentApp()?.layout);this.applyPanelVisibility(e),window.dispatchEvent(new CustomEvent(`layout-panels-changed`,{detail:{panels:this.getPanelVisibility()}}))}getGridSizes(){return this.showLeftSidebar&&this.showAuxSidebar?`20%, 60%, 20%`:this.showLeftSidebar?`20%, 80%`:this.showAuxSidebar?`80%, 20%`:`100%`}render(){return y`
            <style>
                *, *::before, *::after {
                    box-sizing: border-box;
                }
                
                html {
                    height: 100%;
                    margin: 0;
                    padding: 0;
                    overflow: hidden;
                }
                
                body {
                    height: 100%;
                    width: 100%;
                    margin: 0;
                    padding: 0;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                }
                
                docks-standard-layout {
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                    width: 100%;
                }
                
                docks-standard-layout .toolbar-top {
                    width: 100%;
                    display: grid;
                    grid-template-columns: 1fr 2fr 1fr;
                    align-items: center;
                    border-bottom: solid var(--wa-border-width-s) var(--wa-color-neutral-border-loud);
                    flex-shrink: 0;
                    position: relative;
                    z-index: 100;
                }

                docks-standard-layout .toolbar-top > :nth-child(1) {
                    justify-self: start;
                }

                docks-standard-layout .toolbar-top > :nth-child(2) {
                    justify-self: center;
                }
                
                docks-standard-layout .toolbar-bottom {
                    width: 100%;
                    border-top: solid var(--wa-border-width-s) var(--wa-color-neutral-border-loud);
                    display: grid;
                    grid-template-columns: 1fr 2fr auto;
                    align-items: center;
                    flex-shrink: 0;
                    min-height: 32px;
                    padding: 0 var(--wa-space-s);
                    box-sizing: border-box;
                }
                
                docks-standard-layout .main-layout {
                    flex: 1;
                    min-height: 0;
                }
                
                docks-standard-layout .toolbar-end {
                    justify-self: end;
                }
            </style>
            
            <div class="toolbar-top">
                <docks-toolbar id=${Za}></docks-toolbar>
                <docks-toolbar id=${$a}></docks-toolbar>
                <docks-toolbar class="toolbar-end" id=${Qa}></docks-toolbar>
            </div>
            
            <docks-resizable-grid 
                class="main-layout"
                id="main-layout" 
                orientation="horizontal" 
                sizes=${this.getGridSizes()}>
                
                ${this.showLeftSidebar?y`
                        ${this.showLeftAux?y`
                                <docks-resizable-grid 
                                    id="left-sidebar-split" 
                                    orientation="vertical" 
                                    sizes="50%, 50%">
                                    <docks-tabs id="${uo}" placement="start" icon-only with-toolbar item-size="l"></docks-tabs>
                                    <docks-tabs id="${fo}"  placement="start" icon-only></docks-tabs>
                                </docks-resizable-grid>
                            `:y`<docks-tabs id="${uo}" placement="start" icon-only with-toolbar item-size="l"></docks-tabs>`}
                    `:n}
                
                ${this.showBottomPanel?y`
                        <docks-resizable-grid 
                            id="editor-area-split" 
                            orientation="vertical" 
                            sizes="70%, 30%">
                            <docks-tabs id="${co}"></docks-tabs>
                            <docks-tabs id="${ho}"></docks-tabs>
                        </docks-resizable-grid>
                    `:y`<docks-tabs id="${co}"></docks-tabs>`}
                
                ${this.showAuxSidebar?y`
                        ${this.showRightAux?y`
                                <docks-resizable-grid
                                    id="right-sidebar-split"
                                    orientation="vertical"
                                    sizes="50%, 50%">
                                    <docks-tabs id="${po}"></docks-tabs>
                                    <docks-tabs id="${mo}" placement="start" icon-only></docks-tabs>
                                </docks-resizable-grid>
                            `:y`<docks-tabs id="${po}"></docks-tabs>`}
                    `:n}
            </docks-resizable-grid>
            
            <div class="toolbar-bottom">
                <docks-toolbar id=${eo}></docks-toolbar>
                <docks-toolbar id=${to}></docks-toolbar>
                <docks-toolbar class="toolbar-end" id=${no}></docks-toolbar>
            </div>
        `}};T([b({type:Boolean,attribute:`show-left-aux`})],Pu.prototype,`showLeftAux`,void 0),T([b({type:Boolean,attribute:`show-bottom-panel`})],Pu.prototype,`showBottomPanel`,void 0),T([b({type:Boolean,attribute:`show-left-sidebar`})],Pu.prototype,`showLeftSidebar`,void 0),T([b({type:Boolean,attribute:`show-aux-sidebar`})],Pu.prototype,`showAuxSidebar`,void 0),T([b({type:Boolean,attribute:`show-right-aux`})],Pu.prototype,`showRightAux`,void 0),Pu=T([a(`docks-standard-layout`)],Pu),A.registerContribution(ao,{id:`standard`,name:`Standard`,label:`Standard`,icon:`docks layout-standard-full`,component:`docks-standard-layout`});async function Fu(e,t=!0){let n=await X.getWorkspace();if(!n)return null;let r=e?.path;return t&&!r?null:{workspace:n,path:r||``}}function Iu(e){return e&&typeof e.getContent==`function`&&typeof e.getSelection==`function`&&typeof e.getSnippet==`function`&&typeof e.getLanguage==`function`&&typeof e.getFilePath==`function`}function Lu(e=!1){let t={filePath:null,language:null};return e?{...t,snippet:null,cursorLine:null}:t}async function Ru(e,t=!0){let n=await Fu(e,t);if(!n)return null;let{workspace:r,path:i}=n;if(!i)return null;try{let e=await r.getResource(i);return!e||!(e instanceof J)?null:{workspace:r,path:i,file:e}}catch{return null}}F({command:{id:`disconnect_folder`,name:`Disconnect folder`,description:`Disconnects a folder from the workspace`},handler:{execute:async()=>{let e=M.get();if(!(e instanceof Y&&e.getParent()===void 0))O(`Select a folder root to disconnect.`);else try{let t=await X.getFolderInfoForDirectory(e);if(t&&!t.removable){O(`"${t.name}" cannot be disconnected.`);return}if(t?.type===`indexeddb`){if(!await vc(`Also delete "${t.name}" from browser storage?\n\nIf not deleted, the folder data and blobs remain in IndexedDB.`))return;await Ns(e),Le(`Deleted IndexedDB data for ${t.name}.`)}await X.disconnectFolder(e)}catch(e){O(e.message)}}},contribution:{target:`contextmenu:view.filebrowser`,label:`Disconnect folder`,icon:`folder-minus`,disabled:()=>{let e=M.get();return!(e instanceof Y&&e.getParent()===void 0)}}}),F({command:{id:`load_workspace`,name:`Local Folder`,description:`Connect to a local folder using File System Access API`,parameters:[]},handler:{execute:async e=>{try{let e=await window.showDirectoryPicker({mode:`readwrite`});await X.connectWorkspace(e)}catch(e){throw e?.name===`AbortError`||/abort|cancel/i.test(String(e?.message??e))||O(e?.message??String(e)),e instanceof Error?e:Error(String(e))}}},contribution:{target:`filebrowser.connections`,label:`Local Folder`,icon:`folder-open`}}),F({command:{id:`connect_opfs`,name:`OPFS`,description:`Connect to Origin Private File System (browser storage)`,parameters:[]},handler:{execute:async()=>{try{await X.connectFolder({opfs:!0})}catch(e){O(e.message)}}},contribution:{target:`filebrowser.connections`,label:`OPFS (Browser Storage)`,icon:`database`}}),F({command:{id:`connect_indexeddb`,name:`IndexedDB`,description:`Create a new empty IndexedDB folder. This does not open a folder that is already connected. Read an existing folder with shell ls and cat.`,parameters:[{name:`name`,description:`Name for the new empty folder. If a connected folder already has this name, that folder is kept.`,required:!1}]},handler:{execute:async e=>{let t=typeof e.params?.name==`string`?e.params.name.trim():``;if(!t&&e.ask){let n=await e.ask({kind:`text`,message:`Name for the IndexedDB folder:`});if(!n)throw Error(`IndexedDB connection cancelled`);t=n.trim()}let n=await X.getFolders(),r=t?n.filter(e=>e.type===`indexeddb`&&e.name.toLowerCase()===t.toLowerCase()):[];if(r.length)return`Already connected: ${r.map(e=>`"${e.name}"`).join(`, `)}. Read a folder with shell ls. This command does not inspect it.`;try{return await X.connectFolder({indexeddb:!0,...t?{name:t}:{}}),`Connected IndexedDB folder "${[...await X.getFolders()].reverse().find(e=>e.type===`indexeddb`&&(!t||e.name===t))?.name??t}"`}catch(e){throw O(e.message),e instanceof Error?e:Error(String(e?.message??e))}}},contribution:{target:`filebrowser.connections`,label:`IndexedDB (Browser Storage)`,icon:`database`}}),F({command:{id:`connect_memory`,name:`In-Memory`,description:`Mount the shared in-memory workspace root (ephemeral, not persisted)`,parameters:[]},handler:{execute:async()=>{try{await X.connectFolder({memory:!0})}catch(e){O(e.message)}}},contribution:{target:`filebrowser.connections`,label:`In-Memory`,icon:`memory`}}),F({command:{id:`refresh_resource`,name:`Refresh resource`,description:`Refreshes the connected folder of the selected resource, or the whole workspace if nothing is selected`,parameters:[]},handler:{execute:async()=>{let e=M.get();if(e){e.getWorkspace().touch();return}let t=await X.getWorkspace();t?t.touch():O(`No workspace selected.`)}}}),F({command:{id:`open_editor`,name:`Open editor`,description:`Opens a file in an editor`,parameters:[{name:`path`,description:`The path of the file to open within the workspace; if omitted, the active selection is opened`,required:!1},{name:`editorId`,description:`Open with this editor id; if omitted, use default editor`,required:!1}]},handler:{execute:async e=>{let t=e.params?.path,n=e.params?.editorId,r=null;if(t)r=(await Ru({path:t}))?.file??null;else{let e=M.get();r=e instanceof J?e:null}r&&await kl.loadEditor(r,n)}}}),F({command:{id:`get_active_editor_content`,name:`Get active editor content`,description:`Gets the complete contents of the currently active editor. Returns null if no editor is active or if the editor is not a code editor.`,parameters:[],output:[{name:`content`,description:`the complete contents of the active editor, or null if no editor is active`},{name:`filePath`,description:`the workspace path of the file in the active editor, or null if no editor is active`},{name:`language`,description:`the programming language of the active editor, or null if no editor is active`}]},handler:{execute:async e=>{let t=e.activeEditor;if(!Iu(t))return{...Lu(),content:null};try{return{content:t.getContent(),filePath:t.getFilePath(),language:t.getLanguage()}}catch{return{...Lu(),content:null}}}}}),F({command:{id:`get_active_editor_selection`,name:`Get active editor selection`,description:`Gets the currently selected text in the active editor. Returns null if no editor is active, no selection exists, or if the editor is not a code editor.`,parameters:[],output:[{name:`selection`,description:`the selected text in the active editor, or null if no selection exists or no editor is active`},{name:`filePath`,description:`the workspace path of the file in the active editor, or null if no editor is active`},{name:`language`,description:`the programming language of the active editor, or null if no editor is active`}]},handler:{execute:async e=>{let t=e.activeEditor;if(!Iu(t))return{...Lu(),selection:null};try{return{selection:t.getSelection(),filePath:t.getFilePath(),language:t.getLanguage()}}catch{return{...Lu(),selection:null}}}}}),F({command:{id:`get_active_editor_snippet`,name:`Get active editor snippet around cursor`,description:`Gets a code snippet from the active editor with n lines before and n lines after the cursor position. Useful for getting context around the cursor without loading the entire file.`,parameters:[{name:`lines`,description:`number of lines to include before and after the cursor position (default: 5)`,type:`number`,required:!1}],output:[{name:`snippet`,description:`the code snippet with n lines before and after the cursor, or null if no editor is active`},{name:`filePath`,description:`the workspace path of the file in the active editor, or null if no editor is active`},{name:`language`,description:`the programming language of the active editor, or null if no editor is active`},{name:`cursorLine`,description:`the line number where the cursor is positioned (1-based), or null if no editor is active`}]},handler:{execute:async e=>{let t=e.activeEditor;if(!Iu(t))return Lu(!0);try{let n=e.params?.lines?parseInt(e.params.lines,10):5;if(isNaN(n)||n<0)return Lu(!0);let r=t.getSnippet(n);return r?{snippet:r.snippet,filePath:t.getFilePath(),language:t.getLanguage(),cursorLine:r.cursorLine}:Lu(!0)}catch{return Lu(!0)}}}}),F({command:{id:`show_version_info`,name:`Show Version Info`,description:`Shows application version information`,parameters:[]},handler:{execute:async e=>{oc.getCurrentApp()?await Qc():O(`No app loaded`)}}}),F({command:{id:`save`,name:`Save editor`,description:`Saves the active/focused editor`,keyBinding:`CTRL+S`,parameters:[]},handler:{execute:async e=>{let t=j.get();t&&t.isDirty()&&t.save()}},contribution:{target:`toolbar:.system.editors`,icon:`floppy-disk`,label:`Save active editor`,slot:`start`,disabled:()=>{let e=j.get();return!e||!e.isDirty()}}});var zu=`theme`;async function Bu(e){let t=document.documentElement;t.classList.remove(`wa-dark`,`wa-light`),t.classList.add(e)}async function Vu(){await Bu(await k.get(zu)||`wa-dark`)}async function Hu(e){await k.set(zu,e)}F({command:{id:`switch_theme`,name:`Switch theme`,description:`Switches between dark and light theme`,parameters:[]},handler:{execute:async e=>{let t=document.documentElement.classList.contains(`wa-dark`)?`wa-light`:`wa-dark`;await Bu(t),await Hu(t)}},contribution:{target:Qa,name:kc,icon:`circle-half-stroke`,label:`Theme Switcher`}}),Vu().catch(e=>{console.error(`Failed to load theme preference:`,e)}),F({command:{id:`fullscreen`,name:`Toggle fullscreen`,description:`Toggles fullscreen mode`,parameters:[]},handler:{execute:async e=>{let t=document.documentElement;document.fullscreenElement===t?await document.exitFullscreen():await t.requestFullscreen()}},contribution:{target:Qa,name:Ac,icon:`expand`,label:`Fullscreen`}}),F({command:{id:`open_extensions`,name:`Open Extensions`,description:`Opens the extensions registry`,parameters:[]},handler:{execute:e=>{kl.loadEditor({title:`Extensions`,data:{},key:`system.extensions`,icon:`puzzle-piece`,state:{},component:e=>y`<docks-extensions id="${e}"></docks-extensions>`},`extensions-editor`).then()}}}),F({command:{id:`list_extensions`,name:`List extensions`,description:`Lists all available extensions with their status (enabled/disabled)`,parameters:[],output:[{name:`extensions`,description:`array of extension objects with id, name, description, experimental flag, and enabled status`}]},handler:{execute:async e=>Z.getExtensions().map(e=>({id:e.id,name:e.name,description:e.description,experimental:e.experimental,enabled:Z.isEnabled(e.id)}))}}),F({command:{id:`toast_message`,name:`Toast message to user`,description:`Shows a toast message`,parameters:[{name:`message`,description:`the message to toast`,required:!0},{name:`type`,description:`the toast type: info (default), or error`,required:!1}]},handler:{execute:({params:{message:e,type:t}})=>{e&&(t===`error`?O(e):Le(e))}}});var Uu=`// src/core/js-runtime-worker.js
/**
* Worker entry for JsRuntime: receives code, evaluates in global scope, posts result or error.
* Kept as .js so the worker URL is never .ts (servers often map .ts to video/mp2t MIME type).
*/
self.onmessage = async function(e) {
	const code = e.data;
	try {
		let value = new Function(code)();
		if (value != null && typeof value.then === "function") value = await value;
		try {
			self.postMessage({
				type: "result",
				value
			});
		} catch {
			self.postMessage({
				type: "result",
				value: value === void 0 ? void 0 : String(value)
			});
		}
	} catch (err) {
		self.postMessage({
			type: "error",
			message: err instanceof Error ? err.message : String(err)
		});
	}
};

//# sourceMappingURL=js-runtime-worker-BWXjIl36.js.map`,Wu=typeof self<`u`&&self.Blob&&new Blob([`URL.revokeObjectURL(import.meta.url);`,Uu],{type:`text/javascript;charset=utf-8`});function Gu(e){let t;try{if(t=Wu&&(self.URL||self.webkitURL).createObjectURL(Wu),!t)throw``;let n=new Worker(t,{type:`module`,name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(Uu),{type:`module`,name:e?.name})}}function Ku(){let e=null,t=null;function n(){return e||(e=new Gu,e.onmessage=e=>{let n=t;t=null,n&&(e.data.type===`result`?n.resolve(e.data.value):n.reject(Error(e.data.message??`Unknown error`)))},e.onerror=e=>{let n=t;t=null,n&&n.reject(Error(e.message??`Worker error`))}),e}return{execute(e){return new Promise((r,i)=>{t={resolve:r,reject:i},n().postMessage(e)})},close(){e&&=(e.terminate(),null),t=null}}}function qu(e){let t=Ku();return t.execute(e).finally(()=>t.close())}async function Ju(e){if(e.code?.trim())return e.code.trim();if(!e.script)return O(`Provide 'script' (file path) or 'code'.`),null;let t=await X.getWorkspace();if(!t)return O(`No workspace selected.`),null;try{let n=await t.getResource(e.script);if(!n||!(n instanceof J))return O(`File not found: `+e.script),null;let r=await n.getContents();return typeof r==`string`?r:(O(`File is not a text file`),null)}catch(e){return O(`Failed to access file: ${e instanceof Error?e.message:String(e)}`),null}}F({command:{id:`js`,name:`Run JavaScript file`,description:`Runs a script via JsRuntime (inline or file). Return value or self.postMessage(value) is shown.`,parameters:[{name:`script`,description:`workspace path to a .js file`,required:!1},{name:`code`,description:`inline JavaScript`,required:!1}]},handler:{execute:async e=>{let t=await Ju(e.params??{});if(!t)return;let n=Ku();try{let e=await n.execute(t);return e!==void 0&&Le(String(e)),e}catch(e){O(e instanceof Error?e.message:String(e))}finally{n.close()}}}}),F({command:{id:`open_view_as_editor`,name:`Open view as editor`,description:`Opens a dashboard view in the editor area`,parameters:[{name:`name`,description:`View contribution name`,required:!0},{name:`sourceContributionSlot`,description:`source contribution slot (default: SYSTEM_VIEWS)`,required:!1},{name:`singleTab`,description:`If true, close all other editor tabs first so only this view remains open`,required:!1}]},handler:{execute:async({params:e})=>{let t=e?.name;if(!t)return;let n=e?.sourceContributionSlot??`system-views`,r=A.getContributions(n).find(e=>e.name===t);r?.component&&await kl.openTab(r,{singleTab:e?.singleTab===!0})}}});function Yu(e){return e.replace(/^\/+|\/+$/g,``)}function Xu(e){let t=Yu(e);return t===`in-memory`||t.startsWith(`in-memory/`)}async function Zu(e){let t=Yu(e),n=Js();if(t===`in-memory`)return n;let r=t.slice(`${Ps}/`.length);return await n.getResource(r)}async function Qu(e){if(Xu(e))return Zu(e);let t=await X.getWorkspace();return t?await t.getResource(e):null}async function $u(e){try{if(!Xu(e)&&!await X.getWorkspace())return O(`No workspace selected.`),null;let t=await Qu(e);return t instanceof J?t:(O(`File not found: `+e),null)}catch(e){return O(`Failed to access file: ${e.message??e}`),null}}async function ed(e){try{let t=await e.getContents();return typeof t==`string`?t:(O(`File is not a text file`),null)}catch(e){return O(`Failed to read file: ${e.message??e}`),null}}async function td(e){let t=[],n=await e.listChildren(!0);for(let e of n)e instanceof J?t.push(e.getWorkspacePath()):e instanceof Y&&t.push(...await td(e));return t}F({command:{id:`cat`,name:`Cat - Show file contents`,description:`Shows the complete contents of a file`,tags:[N],grants:[`r`],parameters:[{name:`path`,description:`the path of the file to read`,required:!0}],output:[{name:`content`,description:`the complete contents of the file`}]},handler:{execute:async({params:e})=>{let t=e?.path;if(!t){O(`No file path provided.`);return}let n=await $u(t);if(n)return ed(n)}}});function nd(e){return e.replace(/^\/+|\/+$/g,``)}function rd(e,t){let n=t.trim();return n?n.startsWith(`/`)?id([],n.replace(/^\/+/,``)):id(nd(e).split(`/`).filter(Boolean),n):nd(e)}function id(e,t){let n=[...e];for(let e of t.split(`/`))if(e&&e!==`.`){if(e===`..`){if(n.length===0)return null;n.pop()}else n.push(e)}return n.join(`/`)}function ad(e){return e?`/${e}`:`/`}function od(e,t){if(e.trim().startsWith(`/`))return!1;let n=nd(e).split(`/`).filter(Boolean)[0];return!!(n&&t.includes(n))}F({command:{id:`cd`,name:`cd`,description:`Changes the shell working directory`,tags:[N],grants:[`r`],parameters:[{name:`path`,description:`directory to enter, relative to the current shell directory. Omit to return to the directory the session was opened with`,required:!1}],output:[{name:`cwd`,description:`the shell working directory after the change`}]},handler:{execute:async e=>{if(e.cwd===void 0){O(`No shell session.`);return}let t=e.params?.path;if(!t)return{cwd:e.initialCwd??``};let n=rd(od(t,(await X.getFolders()).map(e=>e.name))?``:e.cwd,t);if(n===null){O(`Cannot leave the workspace root.`);return}if(!n)return{cwd:``};let r=await X.getWorkspace();if(!r)O(`No workspace selected.`);else if(!(await r.getResource(n)instanceof Y))O(`Not a directory: ${n}`);else return{cwd:n}}}}),F({command:{id:`cwd`,name:`cwd`,description:`Prints the shell working directory`,tags:[N],grants:[`r`],parameters:[],output:[{name:`cwd`,description:`the shell working directory. / is the workspace root`}]},handler:{execute:async e=>{if(e.cwd===void 0)O(`No shell session.`);else return e.cwd===``?`/`:e.cwd}}}),F({command:{id:`exists`,name:`Exists`,description:`Checks if a file exists at the given path (like bash test -f)`,tags:[N],grants:[`r`],parameters:[{name:`path`,description:`Path of the file to check, relative to the workspace`,required:!0}],output:[{name:`exists`,description:`true if the file exists, false otherwise`}]},handler:{execute:async({params:e})=>{let t=await X.getWorkspace();if(!t)return!1;let n=e?.path;if(!n)return!1;try{return await t.getResource(n)instanceof J}catch{return!1}}}});function sd(e){return e instanceof J||e instanceof Y}A.registerContribution(`filebrowser.create`,{name:`filebrowser.create.file`,command:`touch`,icon:`docks file-plus`,label:`Create File...`,params:{ask:!0}}),A.registerContribution(`filebrowser.create`,{name:`filebrowser.create.folder`,command:`mkdir`,icon:`folder-plus`,label:`Create Folder...`,params:{ask:!0}}),A.registerContribution(`contextmenu:view.filebrowser`,{name:`contextmenu.filebrowser.create-folder`,command:`mkdir`,icon:`folder-plus`,label:`Create Folder...`,params:{ask:!0}}),A.registerContribution(`contextmenu:view.filebrowser`,{name:`contextmenu.filebrowser.rename`,command:`mv`,icon:`pen`,label:`Rename`,disabled:()=>!sd(M.get())}),A.registerContribution(`contextmenu:view.filebrowser`,{name:`contextmenu.filebrowser.delete`,command:`rm`,icon:`trash`,label:`Delete`,disabled:()=>{let e=M.get();return!sd(e)||e instanceof Y&&e.getParent()===void 0}}),F({command:{id:`head`,name:`Head - Show first lines`,description:`Shows the first N lines of a file`,tags:[N],grants:[`r`],parameters:[{name:`path`,description:`the path of the file to read`,required:!0},{name:`lines`,description:`number of lines to show from the beginning (default: 10)`,type:`number`,required:!1}],output:[{name:`content`,description:`the first N lines of the file`}]},handler:{execute:async({params:e})=>{let t=e?.path;if(!t){O(`No file path provided.`);return}let n=await $u(t);if(!n)return;let r=e?.lines?parseInt(e.lines,10):10;if(Number.isNaN(r)||r<1){O(`Number of lines must be a positive integer`);return}let i=await ed(n);if(i)return i.split(`
`).slice(0,r).join(`
`)}}}),F({command:{id:`ls`,name:`List files`,description:`Lists files from a directory. If recursive is provided, it traverses from the provided directory down to all leaves. If no directory is provided, it will traverse from the workspace root.`,tags:[N],grants:[`r`],parameters:[{name:`path`,description:`the path of the directory to list, relative to the workspace. If not provided, uses workspace root`,required:!1},{name:`recursive`,description:`whether to recursively traverse all subdirectories`,type:`boolean`,required:!1}],output:[{name:`files`,description:`array of file objects with path and size information`}]},handler:{execute:async({params:e})=>{let t=e?.path,n=e?.recursive===!0||e?.recursive===`true`;try{let e;if(t){let n=await Qu(t);if(!n)return O(`Path not found: ${t}`),[];if(!(n instanceof Y))return O(`Path is not a directory: ${t}`),[];e=n}else{let t=await X.getWorkspace();if(!t)return O(`No workspace available`),[];e=t}if(n){let t=await td(e),n=[];for(let e of t){let t=await Qu(e);t instanceof J&&n.push({path:e,size:await t.size()})}return n}let r=await e.listChildren(!0),i=[];for(let e of r)e instanceof Y?i.push({path:e.getWorkspacePath(),kind:`directory`,size:null}):e instanceof J&&i.push({path:e.getWorkspacePath(),kind:`file`,size:await e.size()});return i}catch(e){return O(`Failed to list files: ${e.message??e}`),[]}}}});async function cd(e,t,n=``){if(e?.ask)return await e.ask({kind:`text`,message:t,defaultValue:n})||void 0;if(e?.readLine)return await e.readLine(t)||void 0;let r=await cc(t,n);if(r)return r}var ld=[`Yes`,`No`];function ud(e){let t=e?.trim().toLowerCase();return t===`yes`||t===`y`}async function dd(e,t){return!e?.ask&&!e?.readLine?vc(t):ud(await md(e,t,ld,`No`,!1))}function fd(e){return[...new Set(e.map(e=>e.trim()).filter(Boolean))]}function pd(e,t){let n=t.find(t=>t===e);if(n)return n;let r=Number(e);return Number.isInteger(r)&&r>=1&&r<=t.length?t[r-1]:e}async function md(e,t,n,r=``,i=!0){let a=fd(n);if(!a.length)return cd(e,t,r);if(e?.ask)return await e.ask({kind:`choice`,message:t,choices:a,...r?{defaultValue:r}:{},...i?{}:{custom:!1}})||void 0;let o=a.map((e,t)=>`${t+1}. ${e}`).join(`
`);if(e?.readLine){let n=await e.readLine(`${t}\n${o}`.replace(/\n/g,`\r
`));return n?pd(n.trim(),a):void 0}let s=await cc(`${t}\n${o}`,r||a[0]||``);if(s)return pd(s.trim(),a)}function hd(e){return e.replace(/^\/+/,``).replace(/\/+$/,``)}function gd(){let e=M.get();if(e instanceof Y)return e.getWorkspacePath();if(e instanceof J)return e.getParent()?.getWorkspacePath()}function _d(e,t){return e?`${e}/${t}`:t}async function vd(e){let t=await X.getWorkspace();if(!t){O(`No workspace selected.`);return}let n=`New Folder`,r=_d(e,n),i=await t.getResource(r);if(!i)return r;let a=0;for(;;){if(r=_d(e,`${n} (${a})`),i=await t.getResource(r),!i)return r;a++}}F({command:{id:`mkdir`,name:`mkdir - Create new folder`,description:`Creates a new folder within the workspace.`,tags:[N],grants:[`w`],parameters:[{name:`path`,description:`the folder path to create, relative to the workspace`,required:!1},{name:`ask`,description:`whether to prompt the user for the folder path`,type:`boolean`,required:!1}],output:[{name:`path`,description:`the path of the created folder`}]},handler:{execute:async e=>{let t=e.params,n=t?.ask===!0,r=t?.path,i=await vd(gd());if(!i||(n||!r)&&(r=await cd(e,`Enter path to new folder:`,r||i),!r))return;let a=r.startsWith(`/`),o=hd(r);if(!o){O(`Folder path must not be empty.`);return}if(!a){let e=gd();e&&!o.startsWith(e+`/`)&&(o=`${e}/${o}`)}let s=await X.getWorkspace();if(!s){O(`No workspace selected.`);return}let c=await s.getResource(o);if(c instanceof Y)return Le(`Folder already exists: ${o}`),o;if(c instanceof J)O(`Cannot create folder. A file already exists at "${o}".`);else if(!(await s.getResource(`${o}/`,{create:!0})instanceof Y))O(`Could not create folder: ${o}`);else return Le(`Folder created: ${o}`),o}}}),F({command:{id:`mv`,name:`mv - Rename a resource (file or directory)`,description:`Renames a resource (file or directory)`,keyBinding:`F2`,tags:[N],grants:[`w`],parameters:[{name:`path`,description:`the path of the resource within the workspace to rename or the currently active selection`,required:!1},{name:`newName`,description:`the new name for the resource`,required:!1}]},handler:{execute:async e=>{let t=await X.getWorkspace();if(!t){O(`No workspace selected.`);return}let n=e.params?.path,r=null;if(n&&(r=await t.getResource(n)),r||=M.get(),!r){O(`No resource to rename provided!`);return}let i=r.getName(),a=e.params?.newName??await cd(e,`Enter new name for "${i}":`,i);if(a&&a!==i)try{await r.rename(a),Le(`Resource renamed to: ${a}`)}catch(e){O(`Failed to rename ${i}: ${e.message??e}`)}}}}),F({command:{id:`rm`,name:`rm - Delete a resource (file or directory)`,description:`Deletes a resource (file or directory)`,keyBinding:`Delete`,tags:[N],grants:[`w`],parameters:[{name:`path`,description:`the path of the resource within the workspace to delete or the currently active selection`,required:!1},{name:`confirm`,description:`whether to ask the user to confirm the deletion, true by default`,required:!1}]},handler:{execute:async e=>{let t=await X.getWorkspace();if(!t){O(`No workspace selected.`);return}let n=e.params?.path,r=null;if(n&&(r=await t.getResource(n)),r||=M.get(),!r){O(`No resource to delete provided!`);return}if(r instanceof Y&&r.getParent()===void 0){O(`Root folders cannot be deleted. Use "Disconnect folder" instead.`);return}let i=r.getWorkspacePath(),a=e.params?.confirm;if(a!==void 0&&a!==!0||await dd(e,`Are you sure you want to delete ${i}?`))try{await r.delete(),Le(`Resource deleted: `+i)}catch(e){O(`Resource ${i} could not be deleted: ${e.message??e}`)}}}}),F({command:{id:`tail`,name:`Tail - Show last lines`,description:`Shows the last N lines of a file`,tags:[N],grants:[`r`],parameters:[{name:`path`,description:`the path of the file to read`,required:!0},{name:`lines`,description:`number of lines to show from the end (default: 10)`,type:`number`,required:!1}],output:[{name:`content`,description:`the last N lines of the file`}]},handler:{execute:async({params:e})=>{let t=e?.path;if(!t){O(`No file path provided.`);return}let n=await $u(t);if(!n)return;let r=e?.lines?parseInt(e.lines,10):10;if(Number.isNaN(r)||r<1){O(`Number of lines must be a positive integer`);return}let i=await ed(n);if(i)return i.split(`
`).slice(-r).join(`
`)}}}),F({command:{id:`touch`,name:`Touch - Create new file`,description:`Creates a new file within the workspace. For .docks map files, use create_map_file instead.`,tags:[N],grants:[`w`],parameters:[{name:`path`,description:`the path including name of the file to be created, must be relative to the workspace`,required:!1},{name:`contents`,description:`the textual contents of the file`,required:!1},{name:`ask`,description:`whether to prompt the user for the file path`,type:`boolean`,required:!1},{name:`extension`,description:`required file extension (e.g., '.docks'), will be appended if missing`,required:!1}],output:[{name:`path`,description:`the path of the created file`}]},handler:{execute:async e=>{let t=e.params,n=t?.path,r=t?.contents,i=t?.ask===!0,a=t?.extension;if((i||!n)&&(n=await cd(e,`Enter path to new file (directories will be created if not exist):`,n||``),!n))return;if(a&&!n.endsWith(a)&&(n+=a),n.startsWith(`/`))n=n.slice(1);else{let e=M.get(),t=e instanceof Y?e.getWorkspacePath():e instanceof J?e.getParent()?.getWorkspacePath():void 0;t&&!n.startsWith(t+`/`)&&(n=t+`/`+n)}let o=await X.getWorkspace();if(!o){O(`No workspace selected.`);return}if(await o.getResource(n)&&!await dd(e,`File "${n}" already exists. Do you want to overwrite it?`))return;let s=await o.getResource(n,{create:!0});if(!(s instanceof J))O(`Could not create file: `+n);else return r&&await s.saveContents(r),Le(`File created: ${n}`),n}}}),F({command:{id:`wc`,name:`Word count`,description:`Counts lines, words, and characters in a file`,tags:[N],grants:[`r`],parameters:[{name:`path`,description:`the path of the file to analyze`,required:!0}],output:[{name:`lines`,description:`number of lines in the file`},{name:`words`,description:`number of words in the file`},{name:`characters`,description:`number of characters in the file`}]},handler:{execute:async({params:e})=>{let t=e?.path;if(!t){O(`No file path provided.`);return}let n=await $u(t);if(!n)return;let r=await ed(n);if(!r)return;let i=r.split(`
`),a=r.trim(),o=a===``?0:a.split(/\s+/).filter(e=>e.length>0).length;return{lines:i.length,words:o,characters:r.length}}}});function yd(){return`downloaded-file-${new Date().toISOString().replace(/[:.]/g,`-`).replace(`T`,`_`).slice(0,-5)}`}function bd(e){if(e.startsWith(`data:`))return yd();try{let t=new URL(e).pathname.split(`/`).filter(e=>e.length>0),n=t[t.length-1];if(n?.includes(`.`)&&!n.includes(`;`))return n}catch{}return yd()}F({command:{id:`wget`,name:`wget`,description:`Download a file from a URL to the workspace`,tags:[N],grants:[`w`],parameters:[{name:`url`,description:`the URL of the file to download`,required:!0},{name:`filename`,description:`optional filename to save as (will be auto-detected if not provided)`,required:!1},{name:`targetPath`,description:`workspace path where to save; if not provided, a file browser dialog is shown to pick a directory`,required:!1}]},handler:{canExecute:e=>{try{return new URL(e.params?.url),!0}catch{return!1}},execute:async e=>{let t=e.params?.url;if(!t){O(`No URL provided.`);return}let n=await X.getWorkspace();if(!n){O(`No workspace selected.`);return}let r=(typeof e.params?.filename==`string`?e.params.filename.trim():``)||bd(t),i,a=e.params?.targetPath;if(a){let e=await X.getFolders(),t=e.length>0?e[0].name:null,n=a.includes(`/`)?a:t?`${t}/${a}`:a,o=n.split(`/`).pop()??``;i=o.includes(`.`)&&o!==n?n:`${n.replace(/\/$/,``)}/${r}`}else if(e.readLine||e.ask){let t=await X.getFolders(),n=typeof e.cwd==`string`?e.cwd.replace(/^\/+|\/+$/g,``):``,a=[...new Set([n,...t.map(e=>e.name)].filter(Boolean))],o=a.length?await md(e,`Workspace directory to save into:`,a,n||a[0]):await cd(e,`Workspace directory to save into:`);if(!o)return;i=`${o.replace(/^\/+|\/+$/g,``)}/${r}`}else{let e=await Sc(`directory`);if(e==null)return;i=`${e}/${r}`}await yo.runAsync(`Downloading file`,async a=>{a.message=`Starting download...`,a.progress=0;try{let o=await fetch(t,{mode:`cors`,credentials:`omit`});if(!o.ok){O(`Failed to download file: `+o.statusText);return}let s=e.params?.filename;if(!s){let e=o.headers.get(`content-disposition`);if(e){let t=e.match(/filename="?([^";\n]+)"?/);t?.[1]&&(s=t[1].trim())}}s||=r;let c=i.includes(`/`)?i.replace(/\/[^/]+$/,`/${s}`):s;a.message=`Downloading ${s}...`,a.progress=50,await(await n.getResource(c,{create:!0})).saveContents(o.body,{contentType:Ia.BINARY}),a.progress=100,Le(`File downloaded: ${s}`)}catch(e){throw O(`Failed to download file: `+String(e)),e}})}}}),x.put(`constants`,go),S.put(`html`,y),S.put(`render`,t),S.put(`toastInfo`,Le),S.put(`toastError`,O),S.put(`toastWarning`,Re),S.put(`publish`,f),S.put(`subscribe`,_);var xd={};function Sd(e){xd={...xd,...e}}function Cd(){return{...xd}}ee(e({ABOUT_TABS:()=>so,ABOUT_TAB_ATTRIBUTIONS:()=>Rc,ABOUT_TAB_PACKAGES:()=>Lc,ABOUT_TAB_RELEASE:()=>Ic,ATTRIBUTION_ECLIPSE_DOCKS:()=>zc,ATTRIBUTION_FONT_AWESOME:()=>Bc,COMMAND_SAVE:()=>_o,COMMAND_TAG_SHELL:()=>N,CTXMENU_FILEBROWSER_DELETE:()=>Hc,CTXMENU_FILEBROWSER_RENAME:()=>Vc,CommandRegistry:()=>ut,CommandStack:()=>lt,CompositeDirectory:()=>za,DEFAULT_LAYOUT_PANEL_VISIBILITY:()=>vu,Directory:()=>Y,DocksContainer:()=>Uc,DocksDialogContent:()=>Ko,DocksElement:()=>Go,DocksFloatingPanel:()=>R,DocksPart:()=>Wc,DocksStandardLayout:()=>Pu,DocksWidget:()=>yt,EDITOR_AREA_MAIN:()=>co,EMPTY_SIGNALPORT:()=>Qe,FLOATING_PANEL_CONTRIBUTION_TARGET:()=>rs,File:()=>J,FileContentType:()=>Ia,FileSysDirHandleResource:()=>Xa,HIDE_DOT_RESOURCE:()=>!1,IN_MEMORY_CONTRIBUTION_TYPE:()=>Fs,IN_MEMORY_ROOT_NAME:()=>Ps,LAYOUT_PANEL_OPTIONS:()=>Eu,LAYOUT_PANEL_SETTINGS_KEY:()=>bu,LEGACY_PREFERRED_LAYOUT_KEY:()=>xu,MemoryMountDirectory:()=>Zs,MemoryRootDirectory:()=>Ws,MouseButton:()=>vo,PANEL_BOTTOM:()=>ho,SIDEBAR_AUXILIARY:()=>po,SIDEBAR_AUXILIARY_BOTTOM:()=>mo,SIDEBAR_MAIN:()=>uo,SIDEBAR_MAIN_BOTTOM:()=>fo,SIDEBAR_MAIN_TOOLBAR:()=>ro,SIDEBAR_TOOLBAR_EXTENSIONS:()=>Pc,SYSTEM_ATTRIBUTIONS:()=>oo,SYSTEM_DEFAULT_FILE_ICONS:()=>Fc,SYSTEM_LAYOUTS:()=>ao,SYSTEM_VIEWS:()=>io,StringFile:()=>Ra,TOOLBAR_ACTIVE_PART_NAME:()=>jc,TOOLBAR_BOTTOM:()=>eo,TOOLBAR_BOTTOM_CENTER:()=>to,TOOLBAR_BOTTOM_END:()=>no,TOOLBAR_FAST_VIEWS:()=>Ec,TOOLBAR_FULLSCREEN:()=>Ac,TOOLBAR_INFO:()=>Tc,TOOLBAR_LANGUAGE_SELECTOR:()=>Dc,TOOLBAR_LAYOUT_SWITCHER:()=>Oc,TOOLBAR_MAIN:()=>Za,TOOLBAR_MAIN_CENTER:()=>$a,TOOLBAR_MAIN_RIGHT:()=>Qa,TOOLBAR_TASKS:()=>Mc,TOOLBAR_THEME_SWITCHER:()=>kc,TOOLBAR_TOASTS:()=>Nc,TOPIC_COMMAND_REGISTERED:()=>rt,TOPIC_CONTRIBUTEIONS_CHANGED:()=>qe,TOPIC_SETTINGS_CHANGED:()=>Ve,TOPIC_WORKSPACE_CHANGED:()=>Ma,TOPIC_WORKSPACE_CONNECTED:()=>Na,VIEW_FILEBROWSER:()=>Cc,VIEW_LOG_TERMINAL:()=>wc,WorkspaceService:()=>Ja,activeEditorSignal:()=>$e,activePartSignal:()=>j,activeSelectionSignal:()=>M,activeTasksSignal:()=>tt,appLoaderService:()=>oc,appSettings:()=>k,applyConfigNameRemaps:()=>Ge,askChoice:()=>md,askText:()=>cd,askYes:()=>dd,clearToasts:()=>Pe,commandHasTag:()=>it,commandRegistry:()=>P,configureFramework:()=>Sd,confirmDialog:()=>vc,contributionRegistry:()=>A,contributionTargetMappingRegistry:()=>Ue,createIndexedDbRoot:()=>js,createJsRuntime:()=>Ku,createLazyLabel:()=>ko,createLogger:()=>he,describeAllCommandSchemas:()=>I,describeShellCommandSchemas:()=>ht,describeShellCommands:()=>pt,dialogService:()=>ts,editorRegistry:()=>kl,enterToastQuiet:()=>je,esmShService:()=>Mo,explicitWorkspacePath:()=>ad,extensionRegistry:()=>Z,filebrowserDialog:()=>Sc,findStandardLayout:()=>Tu,floatingPanelService:()=>ss,formDialog:()=>pc,formDialogRequired:()=>mc,getFrameworkConfig:()=>Cd,getInMemoryMountProjection:()=>Xs,getInMemoryRoot:()=>Js,handleDropdownWaSelect:()=>ml,i18n:()=>Ao,icon:()=>L,infoDialog:()=>gc,layoutIdToPanelVisibility:()=>Su,listContributionNameRemaps:()=>Ke,listToasts:()=>Me,logger:()=>C,namesWorkspaceRoot:()=>od,navigableInfoDialog:()=>bc,overrideContributionTargets:()=>We,parseIconSpec:()=>bt,parseMarkdownHtml:()=>Wo,partDirtySignal:()=>et,persistenceService:()=>xe,perspectiveSwitchedSignal:()=>nt,promptDialog:()=>cc,publish:()=>f,registerAll:()=>F,registerLicenseAttribution:()=>Nu,renderCommandContribution:()=>vl,renderDropdownContribution:()=>yl,renderDropdownContributions:()=>bl,renderDropdownItem:()=>_l,renderDropdownSubmenu:()=>xl,resolveInitialPanelVisibilityFromApp:()=>Cu,resolveStoredPanelVisibility:()=>wu,resolveWorkspacePath:()=>rd,rootContext:()=>x,runJavaScriptCode:()=>qu,sanitizeHtml:()=>Uo,setInMemoryMountProjection:()=>Ys,setLogLevel:()=>ge,stripWorkspacePath:()=>nd,subscribe:()=>_,tabsMenuTarget:()=>lo,taskService:()=>yo,toastCounts:()=>Ne,toastError:()=>O,toastInfo:()=>Le,toastWarning:()=>Re,treeNodeComparator:()=>Al,uiContext:()=>S,unsubscribe:()=>s,validateFormDialogFields:()=>fc,versionInfoDialog:()=>Qc,watchSignal:()=>_t,workspaceService:()=>X}),import.meta.url,`core`);export{k as $,Sc as A,Ia as B,$a as C,js as D,vc as E,cc as F,N as G,Ma as H,_l as I,qe as J,yt as K,yo as L,Ao as M,gc as N,ts as O,Wo as P,M as Q,Y as R,Za as S,oc as T,Na as U,Xa as V,X as W,$e as X,Ve as Y,j as Z,ro as _,x as _t,od as a,pt as at,eo as b,nd as c,et as ct,Wc as d,Le as dt,it as et,co as f,Re as ft,uo as g,xe as gt,po as h,he as ht,ad as i,ht as it,Js as j,Z as k,Ko as l,F as lt,ho as m,T as mt,Ku as n,A as nt,Nu as o,je as ot,Ps as p,_t as pt,rt as q,kl as r,I as rt,rd as s,L as st,cd as t,P as tt,Go as u,O as ut,ao as v,Qa as w,no as x,io as y,J as z};