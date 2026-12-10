import{B as e,E as t,F as n,I as r,M as i,P as a,S as o,_ as s,b as c,d as l,f as u,g as ee,h as d,i as f,k as p,l as te,m as ne,n as m,o as h,p as g,r as _,s as v,t as re,v as ie,w as y,x as ae,y as oe}from"./runtime-DtSgoo4y-C_Oc3kMX.js";import{B as se,N as ce,T as b,W as x,_t as le,dt as S,k as ue,lt as C,m as de,mt as w,nt as T,r as E,tt as D,u as O,ut as k,z as A}from"./canvas-bridge-core.js-BJkCC5H5.js";import{C as j,_ as M,d as N,g as P,p as fe,u as F,v as I,w as L,x as R,y as z}from"./canvas-bridge-canvas.js-D2E74L6t.js";var B=`Thinking…`,V=[`Bribing the hamster…`,`Consulting the rubber duck…`,`Untangling the spaghetti…`,`Herding tokens…`,`Warming up the crystals…`,`Counting electric sheep…`,`Negotiating with the compiler…`,`Teaching frogs to code…`,`Aligning the bits…`,`Feeding the GPU snacks…`,`Looking under the couch…`,`Summoning a specialist…`,`Checking the manual twice…`,`Reticulating splines…`,`Sharpening pencils…`,`Pedaling harder…`,`Buffering brilliance…`,`Reversing the polarity…`,`Convincing the bits to cooperate…`,`Dusting off the playbook…`,`Whispering to the model…`,`Calibrating optimism…`,`Unfolding the roadmap…`,`Polishing ones and zeros…`,`Asking politely…`],H=3e3;function pe(){return H+Math.floor(Math.random()*9001)}function me(e){let t=V.filter(t=>t!==e);return t.length?t[Math.floor(Math.random()*t.length)]:B}var U=`application/x-workspace-file`;function W(e,t){return Array.from(e.types??[]).includes(t)}function he(e){return e.split(/\r?\n/).map(e=>e.trim()).filter(Boolean)}function ge(e,t){if(e instanceof File)return e.name===t?e:new File([e],t,{type:e.type});if(e instanceof Blob)return new File([e],t,{type:e.type||`application/octet-stream`});if(typeof e==`string`)return new File([e],t,{type:`text/plain`});if(e instanceof ArrayBuffer)return new File([e],t);if(ArrayBuffer.isView(e)){let n=new Uint8Array(e.byteLength);return n.set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),new File([n],t)}return null}var G=class extends O{constructor(...e){super(...e),this.scrollMode=`none`,this.composerPasteBound=!1,this.sessions=[],this.focusedId=null,this.draft=``,this.pendingAttachmentIds=[],this.attachmentLanded=!1,this.dragOver=!1,this.previewAttachmentId=null,this.toolDetail=null,this.busy=!1,this.busyStatus=B,this.queuedPrompt=null,this.pendingPermission=null,this.pendingQuestion=null,this.questionDraft=``,this.policyMode=`auto`,this.optimizeFor=`balance`,this.manualModel=``,this.manualEffort=`auto`,this.approvalMode=`auto_safe`,this.memoryEnabled=!1,this.modelIds=[],this.streamingParts=[],this.modelProgress=null,this.historyOpen=!1,this.historyQuery=``,this.unsubs=[],this.promptController=null,this.nativePasteHandler=e=>void this.onComposerPaste(e),this.cancelKeyHandler=e=>{this.busy&&e.key===`Escape`&&(e.preventDefault(),this.cancelTurn())}}static{this.styles=L`
    :host {
      height: 100%;
      min-height: 0;
      background: var(--wa-color-surface-default);
      color: var(--wa-color-text-normal);
      font-family: var(--wa-font-family-body);
    }

    .part-content,
    .part-content-inner {
      height: 100%;
      min-height: 0;
    }

    .ai-shell {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      /* Establish a definite containing block for wa-scroller's height: 100%. */
      position: relative;
    }

    .ai-shell.drag-over {
      outline: 2px dashed var(--wa-color-brand-border-normal);
      outline-offset: -2px;
      background: color-mix(in srgb, var(--wa-color-brand-fill-quiet) 35%, transparent);
    }

    wa-dropdown.history-menu::part(menu) {
      min-width: 18rem;
      max-width: min(24rem, 92vw);
      max-height: min(28rem, 70vh);
      overflow-y: auto;
      padding-top: 0;
    }

    .history-search {
      position: sticky;
      top: 0;
      z-index: 1;
      display: block;
      padding: var(--wa-space-s);
      background: var(--wa-color-surface-raised);
      border-bottom: var(--wa-border-width-s) solid var(--wa-color-border-normal);
    }

    .history-search wa-input {
      width: 100%;
    }

    .history-item-title {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .history-item-meta {
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-xs);
      flex-shrink: 0;
    }

    .history-empty {
      padding: var(--wa-space-m);
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
      text-align: center;
    }

    wa-scroller.transcript {
      /* flex-basis 0 so the host gets a definite height; wa-scroller vertical uses height:100%. */
      flex: 1 1 0;
      min-height: 0;
      height: 100%;
      overflow: hidden;
    }

    .transcript-inner {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-m);
      padding: var(--wa-space-m);
      min-height: 100%;
      box-sizing: border-box;
    }

    /* Pushes short threads to the bottom without breaking overflow scroll. */
    .transcript-spacer {
      flex: 1 0 0;
      min-height: 0;
    }

    .msg {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
      width: 90%;
      min-width: 90%;
      max-width: 90%;
      align-self: flex-start;
      align-items: stretch;
    }

    .msg.user {
      align-self: flex-end;
    }

    .msg .bubble,
    .msg wa-details.msg-details {
      width: 100%;
      box-sizing: border-box;
    }

    .msg-meta {
      display: flex;
      gap: var(--wa-space-2xs);
      align-items: center;
      flex-wrap: wrap;
      color: var(--wa-color-text-quiet);
    }

    .msg.user .msg-meta {
      justify-content: flex-end;
    }

    .bubble {
      padding: var(--wa-space-s) var(--wa-space-m);
      border-radius: var(--wa-border-radius-l);
      background: var(--wa-color-surface-raised);
      border: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      white-space: pre-wrap;
      line-height: var(--wa-line-height-normal);
      max-width: 100%;
      overflow-wrap: anywhere;
    }

    .bubble.markdown {
      white-space: normal;
    }

    .bubble.markdown > :first-child {
      margin-block-start: 0;
    }

    .bubble.markdown > :last-child {
      margin-block-end: 0;
    }

    .bubble.markdown pre {
      overflow-x: auto;
      padding: var(--wa-space-s);
      border-radius: var(--wa-border-radius-m);
      background: color-mix(in srgb, var(--wa-color-neutral-fill-quiet) 55%, transparent);
    }

    .bubble.markdown code {
      font-family: var(--wa-font-family-code, ui-monospace, monospace);
      font-size: 0.92em;
    }

    .bubble.markdown pre code {
      font-size: inherit;
    }

    .bubble.markdown a {
      color: var(--wa-color-brand-on-normal);
    }

    .msg.user .bubble {
      background: color-mix(in srgb, var(--wa-color-brand-fill-normal) 22%, transparent);
      border-color: color-mix(in srgb, var(--wa-color-brand-fill-normal) 40%, transparent);
    }

    .streaming-meta {
      display: flex;
      gap: var(--wa-space-2xs);
      align-items: center;
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
    }

    .model-progress {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
      width: 100%;
    }

    .model-progress .streaming-meta {
      align-items: flex-start;
    }

    .model-progress .streaming-meta span {
      white-space: normal;
    }

    .model-progress wa-progress-bar {
      --track-height: 0.35rem;
    }

    .composer-shell {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
      padding-inline: var(--wa-space-2xs);
      border-top: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      flex-shrink: 0;
    }

    wa-dropdown.settings-menu::part(menu) {
      min-width: 16rem;
      max-width: min(28rem, 92vw);
    }

    wa-dropdown.context-menu::part(menu) {
      min-width: 17rem;
      max-width: min(22rem, 92vw);
      padding: var(--wa-space-s);
    }

    .composer-meter {
      display: flex;
      align-items: center;
      gap: var(--wa-space-2xs);
      margin-bottom: var(--wa-space-2xs);
    }

    .composer-meter wa-button.composer-pick {
      flex: 0 1 auto;
      min-width: 0;
      max-width: 8rem;
      --wa-form-control-height: 1.5rem;
      --wa-form-control-padding-inline: var(--wa-space-2xs);
      margin: 0;
    }

    .composer-meter wa-button.composer-pick::part(label) {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    wa-dropdown.mode-menu::part(menu),
    wa-dropdown.model-menu::part(menu) {
      min-width: 14rem;
      max-width: min(22rem, 92vw);
    }

    .context-bar {
      --track-height: 1rem;
      flex: 1 1 auto;
      min-width: 2.5rem;
      cursor: pointer;
    }

    .context-bar::part(progress-bar) {
      border-radius: 0;
    }

    .context-bar:focus-visible::part(progress-bar) {
      outline: var(--wa-focus-ring-width, 2px) solid var(--wa-color-focus, #3b82f6);
      outline-offset: -2px;
    }

    .context-panel {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
    }

    .context-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: var(--wa-space-s);
    }

    .context-header strong {
      font-size: var(--wa-font-size-s);
    }

    .context-header span {
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-xs);
    }

    .context-bars {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
    }

    .context-row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: var(--wa-space-2xs);
      font-size: var(--wa-font-size-xs);
    }

    .context-row-label {
      color: var(--wa-color-text-quiet);
    }

    .context-meter {
      grid-column: 1 / -1;
      height: 0.35rem;
      border-radius: var(--wa-border-radius-pill);
      background: var(--wa-color-neutral-fill-quiet);
      overflow: hidden;
    }

    .context-meter > span {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--bucket-color, var(--wa-color-brand-fill-normal));
    }

    .context-io {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--wa-space-2xs);
      padding-top: var(--wa-space-s);
      border-top: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      font-size: var(--wa-font-size-xs);
    }

    .context-io-heading {
      grid-column: 1 / -1;
      font-weight: var(--wa-font-weight-semibold, 600);
    }

    .context-io-item {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
    }

    .context-io-item span {
      color: var(--wa-color-text-quiet);
    }

    .context-io-item strong {
      font-variant-numeric: tabular-nums;
    }

    .context-footer {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
    }

    .context-remaining {
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-xs);
    }

    .composer {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
      flex: 1;
      min-width: 0;
    }

    .queued-prompt {
      display: flex;
      align-items: center;
      gap: var(--wa-space-2xs);
      padding: var(--wa-space-2xs) var(--wa-space-s);
      border-radius: var(--wa-border-radius-m);
      border: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      background: color-mix(in srgb, var(--wa-color-brand-fill-quiet) 40%, transparent);
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
      min-width: 0;
    }

    .queued-prompt-text {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .composer-row {
      display: flex;
      gap: var(--wa-space-s);
      align-items: flex-end;
    }

    .composer wa-textarea {
      flex: 1;
      min-width: 0;
      margin: 0;
    }

    .composer wa-textarea[appearance='plain']::part(textarea-wrapper) {
      background-color: transparent;
      border-color: transparent;
      margin: 0;
      padding: 0;
    }

    .composer wa-textarea[appearance='plain']::part(textarea) {
      margin: 0;
      padding: var(--wa-space-2xs);
    }

    .composer-actions {
      display: flex;
      align-items: center;
      gap: var(--wa-space-2xs);
      flex-shrink: 0;
    }

    .composer-meter wa-button.attach-count {
      display: flex;
      align-items: center;
      flex: 0 0 auto;
      height: 1rem;
      --wa-form-control-height: 1rem;
      --wa-form-control-padding-inline: 0;
      margin: 0;
      line-height: 1;
      overflow: visible;
    }

    .composer-meter wa-button.attach-count::part(label) {
      display: flex;
      align-items: center;
      line-height: 1;
    }

    .attach-count-mark {
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      min-width: 1rem;
      height: 1rem;
      padding-inline: var(--wa-space-2xs);
      border-radius: var(--wa-border-radius-s);
      background-color: var(--wa-color-brand-fill-loud);
      color: var(--wa-color-brand-on-loud);
      font-size: 0.75rem;
      line-height: 1;
    }

    wa-dropdown.attach-menu::part(menu) {
      min-width: 18rem;
      max-width: min(24rem, 92vw);
      padding: var(--wa-space-2xs);
    }

    .attach-panel {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
      max-height: min(22rem, 50vh);
    }

    .attach-list {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
      overflow: auto;
      min-height: 0;
    }

    .attach-row {
      display: flex;
      align-items: center;
      gap: var(--wa-space-2xs);
      min-width: 0;
    }

    .attach-preview-btn {
      display: flex;
      align-items: center;
      gap: var(--wa-space-s);
      flex: 1;
      min-width: 0;
      margin: 0;
      padding: var(--wa-space-2xs);
      border: none;
      border-radius: var(--wa-border-radius-s);
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }

    .attach-preview-btn:hover {
      background: var(--wa-color-neutral-fill-quiet);
    }

    .attach-thumb,
    .msg-file-thumb {
      width: 2.5rem;
      height: 2.5rem;
      object-fit: cover;
      border-radius: var(--wa-border-radius-s);
      border: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      flex-shrink: 0;
    }

    .attach-file-icon {
      display: grid;
      place-items: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: var(--wa-border-radius-s);
      border: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      color: var(--wa-color-text-quiet);
      flex-shrink: 0;
    }

    .attach-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--wa-font-size-s);
    }

    .attach-empty {
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-xs);
      padding: var(--wa-space-s);
    }

    .msg-file-thumb {
      width: 4.5rem;
      height: 4.5rem;
    }

    .attach-dialog-body {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
      max-height: min(70vh, 40rem);
      overflow: auto;
    }

    .attach-dialog-image {
      max-width: 100%;
      height: auto;
      border-radius: var(--wa-border-radius-m);
    }

    .attach-dialog-text {
      margin: 0;
      white-space: pre-wrap;
      word-break: break-word;
      font-family: var(--wa-font-family-code, ui-monospace, monospace);
      font-size: var(--wa-font-size-s);
    }

    .msg-files {
      display: flex;
      flex-wrap: wrap;
      gap: var(--wa-space-2xs);
      margin-bottom: var(--wa-space-2xs);
    }

    .approval-actions {
      display: flex;
      gap: var(--wa-space-s);
      margin-top: var(--wa-space-s);
      flex-wrap: wrap;
      align-items: center;
    }

    .approval-actions wa-input {
      flex: 1 1 12rem;
      min-width: 8rem;
    }

    pre.args {
      margin: var(--wa-space-s) 0 0;
      font-family: var(--wa-font-family-code, var(--wa-font-mono));
      font-size: var(--wa-font-size-xs);
      white-space: pre-wrap;
      overflow-x: auto;
    }

    wa-details.msg-details {
      width: 100%;
      font-size: var(--wa-font-size-s);
    }

    wa-details.msg-details::part(base),
    wa-details.msg-details::part(details) {
      border: none;
      background: transparent;
    }

    wa-details.msg-details::part(header) {
      align-items: flex-start;
      gap: 0;
      padding: 0;
      cursor: pointer;
    }

    wa-details.msg-details::part(summary) {
      flex: 1;
      min-width: 0;
    }

    wa-details.msg-details::part(icon) {
      display: none;
    }

    wa-details.msg-details::part(content) {
      padding: var(--wa-space-s) 0 0;
    }

    .msg-summary {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
      width: 100%;
    }

    .msg-tech {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
      width: 100%;
    }

    .tool-heading {
      font-size: var(--wa-font-size-xs);
      color: var(--wa-color-text-quiet);
      margin-bottom: var(--wa-space-2xs);
    }

    button.tool-heading {
      display: inline;
      margin: 0 0 var(--wa-space-2xs);
      padding: 0;
      border: 0;
      background: transparent;
      font: inherit;
      font-size: var(--wa-font-size-xs);
      color: var(--wa-color-text-quiet);
      text-align: start;
      cursor: pointer;
    }

    button.tool-heading:hover,
    button.tool-heading:focus-visible {
      color: var(--wa-color-text-normal);
      text-decoration: underline;
    }

    .shell-session {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xs);
    }

    .shell-commands {
      margin: 0;
      font-family: var(--wa-font-family-code, ui-monospace, monospace);
      font-size: var(--wa-font-size-xs);
      color: var(--wa-color-text-quiet);
      white-space: pre;
      overflow: hidden;
    }

    .tool-detail-body {
      max-height: min(70vh, 36rem);
      overflow: auto;
    }

    .tool-detail-body pre {
      margin: 0;
      font-family: var(--wa-font-family-code, var(--wa-font-mono));
      font-size: var(--wa-font-size-xs);
      white-space: pre-wrap;
      word-break: break-word;
    }
  `}updated(){this.bindComposerPaste()}bindComposerPaste(){if(this.composerPasteBound)return;let e=this.textarea?.shadowRoot?.querySelector(`textarea`);e&&(e.addEventListener(`paste`,this.nativePasteHandler),this.composerPasteBound=!0)}doBeforeUI(){u.start(),this.syncSessions(),this.syncModels(),this.approvalMode=u.getApprovalMode(),this.memoryEnabled=u.getMemoryEnabled(),u.whenReady().then(()=>{this.syncSessions(),this.restoreRoutingFromRuntime(),this.approvalMode=u.getApprovalMode(),this.memoryEnabled=u.getMemoryEnabled(),this.scheduleScrollToBottom()}),this.unsubs.push(F(l.sessionChanged,()=>{this.syncSessions(),this.scheduleScrollToBottom()}),F(l.providersChanged,()=>this.onProvidersChanged()),F(l.approvalModeChanged,e=>{this.approvalMode=e}),F(l.memoryEnabledChanged,e=>{this.memoryEnabled=!!e}),F(l.permissionAsked,e=>{this.pendingPermission=e,this.scheduleScrollToBottom()}),F(l.questionAsked,e=>{let t=e;this.pendingQuestion=t,this.questionDraft=t.kind===`choice`?``:t.defaultValue??``,this.scheduleScrollToBottom()}),F(l.messagePart,e=>{let{sessionId:t,part:n}=e;t===this.focusedId&&(n.type===`text`&&(this.modelProgress=null),this.streamingParts=ke(this.streamingParts,n),this.openCreatedPlan(n),this.scheduleScrollToBottom())}),F(l.modelProgress,e=>{let t=e;t.sessionId===this.focusedId&&(this.modelProgress={text:t.text,progress:typeof t.progress==`number`?t.progress:0},this.scheduleScrollToBottom())}),F(l.messageDone,()=>{this.streamingParts=[],this.modelProgress=null,this.syncSessions(),this.scheduleScrollToBottom()}))}doClose(){this.scrollDebounceTimer&&clearTimeout(this.scrollDebounceTimer),this.scrollDebounceTimer=void 0,this.cancelTurn(),this.stopBusyStatus(),(this.textarea?.shadowRoot?.querySelector(`textarea`))?.removeEventListener(`paste`,this.nativePasteHandler),this.composerPasteBound=!1;for(let e of this.unsubs)N(e);this.unsubs=[]}startBusyStatus(){this.stopBusyStatus(),this.busyStatus=B,window.addEventListener(`keydown`,this.cancelKeyHandler);let e=()=>{this.busyStatusTimer=setTimeout(()=>{this.busyStatus=me(this.busyStatus),e()},pe())};e()}stopBusyStatus(){this.busyStatusTimer&&clearTimeout(this.busyStatusTimer),this.busyStatusTimer=void 0,this.busyStatus=B,window.removeEventListener(`keydown`,this.cancelKeyHandler)}syncSessions(){let e=u.sessions.list();this.sessions=[...e].sort((e,t)=>e.createdAt-t.createdAt);let t=u.sessions.focused(),n=t?.id??e[0]?.id??null;n&&t?.id!==n&&u.sessions.focus(n),this.focusedId=n}scheduleScrollToBottom(){this.scrollDebounceTimer&&clearTimeout(this.scrollDebounceTimer),this.scrollDebounceTimer=setTimeout(()=>{this.scrollDebounceTimer=void 0,this.scrollToBottom()},50)}async scrollToBottom(){await this.updateComplete,await new Promise(e=>requestAnimationFrame(()=>e()));let e=this.renderRoot.querySelector(`wa-scroller.transcript`);if(!e?.shadowRoot)return;let t=e.shadowRoot.querySelector(`#content`);t instanceof HTMLElement&&(t.scrollTop=t.scrollHeight)}focusedSession(){return this.sessions.find(e=>e.id===this.focusedId)??this.sessions[0]}deleteSession(e){this.sessions.length<=1&&u.sessions.createSession({title:`Chat`}),u.removeSession(e),this.streamingParts=[],this.modelProgress=null,this.syncSessions()}openSession(e){u.sessions.focus(e)&&(this.streamingParts=[],this.modelProgress=null,this.syncSessions(),this.historyOpen=!1,this.historyQuery=``,u.commitSessions(),this.scheduleScrollToBottom())}newSession(){u.sessions.createSession({title:`Chat`}),this.streamingParts=[],this.modelProgress=null,this.historyOpen=!1,this.historyQuery=``,this.syncSessions(),u.commitSessions()}historySessions(){let e=this.historyQuery.trim().toLowerCase(),t=[...this.sessions].sort((e,t)=>t.updatedAt-e.updatedAt);return e?t.filter(t=>t.title.toLowerCase().includes(e)?!0:t.history.some(t=>t.parts.some(t=>t.type===`text`?t.text.toLowerCase().includes(e):t.type===`file`?t.name.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)||(t.path?.toLowerCase().includes(e)??!1):!1))):t}syncModels(){this.modelIds=u.listConfiguredModels(),this.manualModel&&this.modelIds.includes(this.manualModel)||(this.manualModel=this.modelIds[0]??u.defaultModelId())}restoreRoutingFromRuntime(){this.syncModels();let e=u.getModelPolicy();e.mode===`auto`?(this.policyMode=`auto`,this.optimizeFor=e.optimizeFor):(this.policyMode=`manual`,this.manualModel=e.model,this.manualEffort=e.effort??`auto`,this.manualModel&&this.modelIds.includes(this.manualModel)||(this.manualModel=this.modelIds[0]??u.defaultModelId(),this.applyPolicy())),this.approvalMode=u.getApprovalMode()}onProvidersChanged(){this.syncModels(),this.policyMode===`manual`&&(this.manualModel&&this.modelIds.includes(this.manualModel)||(this.manualModel=this.modelIds[0]??u.defaultModelId(),this.applyPolicy()))}effortChoices(){let e=ie(this.manualModel||u.defaultModelId());return e.supported?[`auto`,...e.levels]:[`auto`,`none`]}routerValue(){return this.policyMode===`auto`?`auto:${this.optimizeFor}`:`model:${this.manualModel}`}routerLabel(){return this.policyMode===`auto`?`Auto · ${q(this.optimizeFor)}`:this.modelIds.length?Z(this.manualModel||this.modelIds[0]):`No models`}modelTriggerLabel(){let e=this.routerLabel();return this.policyMode!==`manual`||this.manualEffort===`auto`?e:`${e} · ${q(this.manualEffort)}`}chatMode(){let e=this.focusedSession()?.specialistMode;return K.some(t=>t.value===e)?e:`build`}activeModelRef(){return[...this.focusedSession()?.history??[]].reverse().find(e=>e.role===`assistant`&&e.routedModel)?.routedModel||(this.policyMode===`manual`?this.manualModel||this.modelIds[0]||u.defaultModelId():this.modelIds[0]||u.defaultModelId())}contextUsage(){return oe(this.focusedSession(),this.activeModelRef())}onRouterSelect(e){if(e.startsWith(`auto:`)){let t=e.slice(5);(t===`cost`||t===`balance`||t===`intelligence`)&&(this.policyMode=`auto`,this.optimizeFor=t,this.applyPolicy())}else if(e.startsWith(`model:`)){let t=e.slice(6);if(!t)return;this.policyMode=`manual`,this.manualModel=t,this.applyPolicy()}}applyPolicy(){let e=this.policyMode===`manual`?{mode:`manual`,model:this.manualModel||u.defaultModelId(),effort:this.manualEffort}:{mode:`auto`,optimizeFor:this.optimizeFor};u.setModelPolicy(e)}async setComposerText(e){this.draft=e,await this.updateComplete,this.textarea&&(this.textarea.value=e)}async clearComposer(){this.pendingAttachmentIds=[],this.fileInput&&(this.fileInput.value=``),await this.setComposerText(``)}sessionAttachments(){return this.focusedSession()?.attachments??[]}previewAttachment(){if(this.previewAttachmentId)return this.sessionAttachments().find(e=>e.id===this.previewAttachmentId)}openAttachmentPreview(e){this.previewAttachmentId=e}closeAttachmentPreview(){this.previewAttachmentId=null}removeSessionAttachment(e){let t=this.focusedId??u.ensureSessionId();u.removeAttachment(t,e),this.pendingAttachmentIds=this.pendingAttachmentIds.filter(t=>t!==e),this.previewAttachmentId===e&&(this.previewAttachmentId=null),this.syncSessions()}async saveAttachmentToWorkspace(e){let t=this.sessionAttachments().find(t=>t.id===e);if(!t)return;let n=ve(t),r=await ue(`directory`);if(r)try{let e=await x.getWorkspace();if(!e){k(`No workspace connected`);return}let i=r.replace(/\/$/,``),a=await ye(e,i,n),o=`${i}/${a}`,s=await e.getResource(o,{create:!0});if(!(s instanceof A)){k(`Could not create file in the selected folder`);return}if(t.dataUrl){let e=await(await fetch(t.dataUrl)).blob(),n=new globalThis.File([e],a,{type:e.type||t.mime||``});await s.saveContents(n,{contentType:se.BINARY})}else if(t.text!=null)await s.saveContents(t.text);else{k(`Attachment has no payload to save`);return}S(`Saved ${a}`)}catch(e){k(e instanceof Error?e.message:String(e))}}async addFiles(e){let t=[...e];if(!t.length)return;let n=u.ensureSessionId(this.focusedId??void 0);this.focusedId=n;let r=this.sessionAttachments(),i=[];for(let e of t){if(r.length+i.length>=8){k(`At most 8 files per session`);break}if(r.some(t=>t.name===e.name&&t.byteLength===e.size)||i.some(t=>t.name===e.name&&t.byteLength===e.size))continue;let t=await a(e);t.ok?i.push(t.attachment):k(t.error)}let o=await u.addAttachments(n,i);o.length&&(this.pendingAttachmentIds=[...this.pendingAttachmentIds,...o.map(e=>e.id).filter(e=>!this.pendingAttachmentIds.includes(e))],this.playAttachmentLanded()),this.syncSessions()}playAttachmentLanded(){window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(this.attachmentLanded?(this.attachmentLanded=!1,this.updateComplete.then(()=>{this.attachmentLanded=!0})):this.attachmentLanded=!0)}openFilePicker(){this.fileInput?.click()}async onFileInputChange(e){let t=e.target;t.files?.length&&await this.addFiles(t.files),t.value=``}acceptsAttachmentDrag(e){return e?W(e,`Files`)||W(e,U):!1}onViewDragOver(e){this.acceptsAttachmentDrag(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),this.dragOver=!0)}onViewDragLeave(e){let t=e.currentTarget,n=e.relatedTarget;n&&t.contains(n)||(this.dragOver=!1)}async onViewDrop(e){e.preventDefault(),this.dragOver=!1;let t=e.dataTransfer;t&&(t.files?.length?await this.addFiles(t.files):W(t,U)&&await this.addWorkspaceFiles(t.getData(U)))}async addWorkspaceFiles(e){let t=he(e);if(!t.length)return;let n=await x.getWorkspace();if(!n){k(`No workspace connected`);return}let r=[],i=!1;for(let e of t){let t=await n.getResource(e);if(!t){k(`Not found: ${e}`);continue}if(!(t instanceof A)){i=!0;continue}let a=ge(await t.getContents({blob:!0}),t.getName());a?r.push(a):k(`Couldn't read ${t.getName()}`)}i&&S(`Only files can be attached`),r.length&&await this.addFiles(r)}async onComposerPaste(e){let t=De(e.clipboardData);t.length&&(e.preventDefault(),await this.addFiles(t))}cancelTurn(){(this.busy||this.promptController)&&(this.promptController?.abort(),this.pendingPermission&&this.resolvePermission(`deny`),this.pendingQuestion&&this.resolveQuestion(void 0))}clearQueuedPrompt(){this.queuedPrompt=null}async queueFollowUp(e,t){this.queuedPrompt={text:e,attachmentIds:t},this.pendingAttachmentIds=[],this.fileInput&&(this.fileInput.value=``),await this.setComposerText(``)}async buildFromPlan(e){let n=e.trim();t(n)&&(this.busy?S(`Wait for the current turn to finish`):(u.setSpecialistMode(`build`,this.focusedId??void 0),this.syncSessions(),await this.setComposerText(ne(n)),await this.send()))}openCreatedPlan(e){if(e.type!==`tool`||e.status!==`done`||e.name!==`create_plan`&&e.name!==`workspace_write`)return;let n=e.result;if(!n||typeof n!=`object`||!(`path`in n))return;let r=String(n.path??``).trim();t(r)&&this.showCreatedPlan(r,e.name===`create_plan`)}async showCreatedPlan(e,t){t&&await D.execute(`open_editor`,D.createExecutionContext({path:e}));for(let t of Ae(`docks-md-editor`)){let n=t;n.getFilePath?.()===e&&n.reloadFromFile&&await n.reloadFromFile()}}async send(){let e=this.draft.trim(),t=[...this.pendingAttachmentIds];if(!e&&!t.length)return;if(this.busy){await this.queueFollowUp(e,t);return}this.applyPolicy(),this.pendingAttachmentIds=[],this.fileInput&&(this.fileInput.value=``),await this.setComposerText(``);let n=new AbortController;this.promptController=n,this.busy=!0,this.streamingParts=[],this.modelProgress=null,this.startBusyStatus();try{await u.prompt({sessionId:this.focusedId??void 0,text:e,attachmentIds:t,signal:n.signal})}finally{this.promptController===n&&(this.promptController=null),this.stopBusyStatus(),this.busy=!1,this.streamingParts=[],this.modelProgress=null,this.syncSessions(),this.scheduleScrollToBottom();let e=this.queuedPrompt;if(this.queuedPrompt=null,e&&(e.text.trim()||e.attachmentIds.length)){this.draft=e.text,this.pendingAttachmentIds=e.attachmentIds,await this.updateComplete,this.textarea&&(this.textarea.value=e.text),await this.send();return}this.textarea?.focus()}}renderAttachmentDropdown(){let e=this.sessionAttachments(),t=e.length;return j`
      <wa-dropdown class="attach-menu" size="s" placement="top-end" distance="4">
        <wa-button
          slot="trigger"
          class="attach-count"
          size="s"
          appearance="plain"
          title=${t?`${t} attachment${t===1?``:`s`}`:`Attachments`}
          aria-label=${t?`${t} attachment${t===1?``:`s`}`:`Attachments`}
        >
          <wa-animation
            name="bounce"
            duration="2000"
            iterations="1"
            ?play=${this.attachmentLanded}
            @wa-finish=${()=>{this.attachmentLanded=!1}}
          >
            <span class="attach-count-mark">
              ${t>0?t:j`<wa-icon name="paperclip" label="Attachments"></wa-icon>`}
            </span>
          </wa-animation>
        </wa-button>
        <div
          class="attach-panel"
          @click=${e=>e.stopPropagation()}
          @keydown=${e=>e.stopPropagation()}
        >
          ${t?j`
                <div class="attach-list">
                  ${e.map(e=>j`
                      <div class="attach-row">
                        <button
                          type="button"
                          class="attach-preview-btn"
                          title="Open ${e.name}"
                          @click=${()=>this.openAttachmentPreview(e.id)}
                        >
                          ${e.kind===`image`&&e.dataUrl?j`<img
                                class="attach-thumb"
                                src=${e.dataUrl}
                                alt=${e.name}
                              />`:j`
                                <span class="attach-file-icon">
                                  <wa-icon name="file" label=""></wa-icon>
                                </span>
                              `}
                          <span class="attach-name">${e.name}</span>
                        </button>
                        <wa-button
                          size="s"
                          appearance="plain"
                          title=${`Save ${e.name} to workspace folder`}
                          @click=${()=>void this.saveAttachmentToWorkspace(e.id)}
                        >
                          <wa-icon name="floppy-disk" label=${`Save ${e.name}`}></wa-icon>
                        </wa-button>
                        <wa-button
                          size="s"
                          appearance="plain"
                          title="Remove from session"
                          @click=${()=>this.removeSessionAttachment(e.id)}
                        >
                          <wa-icon name="xmark" label="Remove"></wa-icon>
                        </wa-button>
                      </div>
                    `)}
                </div>
              `:j`<div class="attach-empty">No attachments in this session</div>`}
          <wa-button
            size="s"
            appearance="outlined"
            ?disabled=${t>=8}
            @click=${()=>this.openFilePicker()}
          >
            <wa-icon slot="start" name="plus"></wa-icon>
            Add files…
          </wa-button>
        </div>
      </wa-dropdown>
    `}renderAttachmentDialog(){let e=this.previewAttachment();return e?j`
      <wa-dialog
        label=${e.name}
        open
        light-dismiss
        with-footer
        style="--width: min(40rem, 94vw)"
        @wa-after-hide=${()=>this.closeAttachmentPreview()}
      >
        <div class="attach-dialog-body">
          ${e.kind===`image`&&e.dataUrl?j`<img class="attach-dialog-image" src=${e.dataUrl} alt=${e.name} />`:R}
          ${e.text?j`<pre class="attach-dialog-text">${e.text}</pre>`:e.kind===`image`&&e.dataUrl?R:j`<pre class="attach-dialog-text"></pre>`}
        </div>
        <div slot="footer">
          <wa-button
            variant="danger"
            appearance="outlined"
            @click=${()=>this.removeSessionAttachment(e.id)}
          >
            Remove
          </wa-button>
          <wa-button variant="brand" @click=${()=>this.closeAttachmentPreview()}>Close</wa-button>
        </div>
      </wa-dialog>
    `:R}openToolDetail(e){this.toolDetail=e}closeToolDetail(){this.toolDetail=null}renderToolDetailDialog(){let e=this.toolDetail;if(!e)return R;let t=`${e.name} · ${e.status}${e.durationMs==null?``:` · ${e.durationMs}ms`}`,n=JSON.stringify({args:e.args??{},result:e.result??null},null,2);return j`
      <wa-dialog
        label=${t}
        open
        light-dismiss
        with-footer
        style="--width: min(44rem, 96vw)"
        @wa-after-hide=${()=>this.closeToolDetail()}
      >
        <div class="tool-detail-body">
          <pre>${n}</pre>
        </div>
        <div slot="footer">
          <wa-button variant="brand" @click=${()=>this.closeToolDetail()}>Close</wa-button>
        </div>
      </wa-dialog>
    `}resolveQuestion(e){this.pendingQuestion&&(u.resolveQuestion(this.pendingQuestion.requestId,e),this.pendingQuestion=null,this.questionDraft=``)}submitQuestionDraft(){let e=this.questionDraft.trim();e&&this.resolveQuestion(e)}resolvePermission(e){this.pendingPermission&&=(u.resolvePermission(this.pendingPermission.requestId,e),null)}renderToolbar(){let e=this.focusedSession()?.title||`Chat`;return j`
      <span class="toolbar-title" title=${e}>${e}</span>
      <wa-button size="s" appearance="plain" title="New chat" @click=${()=>this.newSession()}>
        <wa-icon name="plus" label="New chat"></wa-icon>
      </wa-button>
      ${this.renderHistoryDropdown()}
      <wa-button
        size="s"
        appearance="plain"
        title="Checkpoint"
        @click=${()=>{this.focusedId&&u.checkpoint(this.focusedId).then(()=>this.syncSessions())}}
      >
        <wa-icon name="floppy-disk" label="Checkpoint"></wa-icon>
      </wa-button>
      ${this.renderSettingsDropdown()}
    `}activateOnKey(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())}contextMeterStyle(e){let t=e===`critical`?`danger`:e===`warn`?`warning`:`success`;return[`--track-color: var(--wa-color-${t}-fill-quiet)`,`--indicator-color: var(--wa-color-${t}-fill-loud)`].join(`;`)}renderContextDropdown(){let e=this.contextUsage(),t=o(e.percent),n=`Context window ${t} · ~${y(e.used)} / ${y(e.limit)}`,r=Math.min(100,Math.max(e.percent,+(e.used>0)));return j`
      <wa-dropdown
        class="context-menu"
        size="s"
        placement="top-end"
        distance="4"
      >
        <wa-progress-bar
          slot="trigger"
          class="context-bar"
          style=${this.contextMeterStyle(e.level)}
          value=${r}
          label=${n}
          title=${n}
          tabindex="0"
          @keydown=${e=>this.activateOnKey(e)}
        ></wa-progress-bar>

        <div
          class="context-panel"
          @click=${e=>e.stopPropagation()}
          @keydown=${e=>e.stopPropagation()}
        >
          <div class="context-header">
            <strong>Context window</strong>
            <span>${t}</span>
          </div>
          <div class="context-bars">
            ${e.buckets.map(t=>{let n=e.limit>0?t.tokens/e.limit*100:0;return j`
                <div class="context-row">
                  <span class="context-row-label">${t.label}</span>
                  <span>${ae(t)}</span>
                  <div class="context-meter">
                    <span
                      style="width:${Math.max(n,t.tokens>0?.5:0)}%; --bucket-color: var(--wa-color-brand-fill-normal)"
                    ></span>
                  </div>
                </div>
              `})}
          </div>
          <div class="context-footer">
            <span class="context-remaining">
              ~${y(e.used)} in window · ${y(e.remaining)} free of
              ${y(e.limit)}
              · ${Z(e.modelRef)}
            </span>
          </div>
          <div
            class="context-io"
            title="Provider-reported tokens for this chat. Input includes the system prompt and every tool schema on each model call — usually much larger than the chat-text estimate above."
          >
            <div class="context-io-heading">API usage (this chat)</div>
            <div class="context-io-item">
              <span>Input</span>
              <strong>${e.inputTokens?y(e.inputTokens):`—`}</strong>
            </div>
            <div class="context-io-item">
              <span>Output</span>
              <strong>${e.outputTokens?y(e.outputTokens):`—`}</strong>
            </div>
          </div>
        </div>
      </wa-dropdown>
    `}renderContent(){let e=this.focusedSession();return j`
      <div
        class="ai-shell ${this.dragOver?`drag-over`:``}"
        @dragover=${e=>this.onViewDragOver(e)}
        @dragleave=${e=>this.onViewDragLeave(e)}
        @drop=${e=>void this.onViewDrop(e)}
      >
        <wa-scroller class="transcript" orientation="vertical">
          <div class="transcript-inner">
            <div class="transcript-spacer" aria-hidden="true"></div>
            ${e?this.renderTranscript(e):R}
          </div>
        </wa-scroller>

        <div class="composer-shell">
          <input
            id="attach-file-input"
            type="file"
            multiple
            accept=${f}
            hidden
            @change=${e=>void this.onFileInputChange(e)}
          />
          <div class="composer">
            ${this.queuedPrompt?j`
                  <div class="queued-prompt" title="Sends automatically when the current turn finishes">
                    <wa-icon name="clock"></wa-icon>
                    <span class="queued-prompt-text">
                      Queued: ${this.queuedPrompt.text.trim()||`(${this.queuedPrompt.attachmentIds.length} attachment${this.queuedPrompt.attachmentIds.length===1?``:`s`})`}
                    </span>
                    <wa-button
                      size="s"
                      appearance="plain"
                      title="Remove queued follow-up"
                      @click=${()=>this.clearQueuedPrompt()}
                    >
                      <wa-icon name="xmark" label="Remove queue"></wa-icon>
                    </wa-button>
                  </div>
                `:R}
            <div class="composer-row">
              <wa-textarea
                placeholder=${this.busy?`Add a follow-up…`:`Prompt...`}
                size="s"
                appearance="plain"
                resize="auto"
                rows="1"
                .value=${this.draft}
                @input=${e=>{this.draft=e.target.value}}
                @keydown=${e=>{e.key===`Escape`&&this.busy?(e.preventDefault(),this.cancelTurn()):e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),this.send())}}
              ></wa-textarea>
              ${this.busy?j`
                    <div class="composer-actions">
                      <wa-button
                        size="s"
                        appearance="plain"
                        variant="danger"
                        title="Stop (Esc)"
                        @click=${()=>this.cancelTurn()}
                      >
                        <wa-icon name="stop" label="Stop"></wa-icon>
                      </wa-button>
                    </div>
                  `:R}
            </div>
          </div>
          <div class="composer-meter">
            ${this.renderChatModeDropdown()}
            ${this.renderModelDropdown()}
            ${this.renderContextDropdown()}
            ${this.renderAttachmentDropdown()}
          </div>
        </div>
        ${this.renderAttachmentDialog()}
        ${this.renderToolDetailDialog()}
      </div>
    `}renderTranscript(e){let t=this.busy||this.streamingParts.length>0,n=this.pendingPermission&&this.pendingPermission.sessionId===e.id,r=this.pendingQuestion&&this.pendingQuestion.sessionId===e.id;return j`
      ${e.history.map(e=>this.renderMessage(e))}
      ${t?this.renderAssistantMessage({id:`streaming`,role:`assistant`,parts:this.streamingParts,createdAt:Date.now()},{streaming:!0}):R}
      ${n?j`
            <wa-callout variant="warning" appearance="outlined">
              <wa-icon slot="icon" name="shield-halved"></wa-icon>
              Allow tool <code>${this.pendingPermission.toolName}</code>?
              <pre class="args">${JSON.stringify(this.pendingPermission.args,null,2)}</pre>
              <div class="approval-actions">
                <wa-button size="s" variant="success" @click=${()=>this.resolvePermission(`allow`)}>
                  <wa-icon slot="start" name="check"></wa-icon>
                  Allow
                </wa-button>
                <wa-button
                  size="s"
                  variant="neutral"
                  appearance="outlined"
                  @click=${()=>this.resolvePermission(`deny`)}
                >
                  <wa-icon slot="start" name="xmark"></wa-icon>
                  Deny
                </wa-button>
              </div>
            </wa-callout>
          `:R}
      ${r?this.renderQuestion(this.pendingQuestion):R}
    `}renderQuestion(e){let t=e.kind===`choice`?e.choices??[]:[],n=e.kind===`text`&&e.defaultValue&&!t.includes(e.defaultValue)?[e.defaultValue]:[],r=[...t,...n].map(t=>j`
        <wa-button
          size="s"
          appearance=${t===e.defaultValue?`accent`:`outlined`}
          @click=${()=>this.resolveQuestion(t)}
        >
          ${t}
        </wa-button>
      `),i=e.kind!==`choice`||e.custom!==!1,a=j`
      ${r}
      ${i?j`
            <wa-input
              size="s"
              placeholder=${e.kind===`choice`?`Other`:`Answer`}
              .value=${this.questionDraft}
              @input=${e=>{this.questionDraft=e.target.value}}
              @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),this.submitQuestionDraft())}}
            ></wa-input>
            <wa-button size="s" variant="brand" @click=${()=>this.submitQuestionDraft()}>Submit</wa-button>
          `:R}
      <wa-button size="s" appearance="plain" @click=${()=>this.resolveQuestion(void 0)}>Cancel</wa-button>
    `;return j`
      <wa-callout variant="brand" appearance="outlined">
        <wa-icon slot="icon" name="circle-question"></wa-icon>
        ${e.message}
        <div class="approval-actions">${a}</div>
      </wa-callout>
    `}renderHistoryDropdown(){let e=we(this.historySessions());return j`
      <wa-dropdown
        class="history-menu"
        size="s"
        placement="bottom-end"
        distance="4"
        ?open=${this.historyOpen}
        @wa-after-show=${()=>{this.historyOpen=!0}}
        @wa-after-hide=${()=>{this.historyOpen=!1,this.historyQuery=``}}
      >
        <wa-button
          slot="trigger"
          appearance="plain"
          size="s"
          with-caret
          title="Chat history"
          @click=${e=>{e.stopPropagation(),this.historyOpen=!this.historyOpen}}
        >
          <wa-icon name="clock-rotate-left" label="Chat history"></wa-icon>
        </wa-button>

        <div
          class="history-search"
          @click=${e=>e.stopPropagation()}
          @keydown=${e=>e.stopPropagation()}
        >
          <wa-input
            size="s"
            clearable
            placeholder="Search chats…"
            .value=${this.historyQuery}
            @input=${e=>{this.historyQuery=e.target.value}}
          >
            <wa-icon slot="start" name="magnifying-glass"></wa-icon>
          </wa-input>
        </div>

        ${e.length?e.map(e=>j`
                <h3>${e.label}</h3>
                ${e.sessions.map(e=>j`
                    <wa-dropdown-item @click=${()=>this.openSession(e.id)}>
                      <wa-icon
                        slot="icon"
                        name=${e.id===this.focusedId?`check`:`message`}
                      ></wa-icon>
                      <span class="history-item-title" title=${e.title}>${e.title}</span>
                      <div slot="details" style="display:flex;align-items:center;gap:0.25rem">
                        <span class="history-item-meta">${Te(e.updatedAt)}</span>
                        <wa-button
                          appearance="plain"
                          size="s"
                          title="Delete chat"
                          @click=${t=>{t.stopPropagation(),this.deleteSession(e.id)}}
                        >
                          <wa-icon name="trash" label="Delete chat"></wa-icon>
                        </wa-button>
                      </div>
                    </wa-dropdown-item>
                  `)}
              `):j`<div class="history-empty">${this.historyQuery?`No matching chats`:`No chats yet`}</div>`}
      </wa-dropdown>
    `}onSettingsSelect(e){if(e===`settings`)this.executeCommand(v,{});else if(e.startsWith(`mode:`)){let t=e.slice(5);(t===`build`||t===`plan`||t===`explore`)&&u.setSpecialistMode(t)}else if(e.startsWith(`approval:`)){let t=e.slice(9);(t===`manual`||t===`auto_safe`||t===`auto_all`)&&(this.approvalMode=t,u.setApprovalMode(t))}else e===`memory:toggle`?u.setMemoryEnabled(!this.memoryEnabled):e.startsWith(`effort:`)?(this.manualEffort=e.slice(7)||`auto`,this.applyPolicy()):this.onRouterSelect(e)}renderChatModeDropdown(){let e=this.chatMode(),t=K.find(t=>t.value===e)??K[0];return j`
      <wa-dropdown
        class="mode-menu"
        size="s"
        placement="top-start"
        distance="4"
        @wa-select=${e=>{let t=e.detail?.item?.value;t!=null&&this.onSettingsSelect(t)}}
      >
        <wa-button
          slot="trigger"
          class="composer-pick"
          appearance="plain"
          size="s"
          with-caret
          title=${`${t.label}: ${t.detail}`}
        >
          ${t.label}
        </wa-button>
        <h3>Mode</h3>
        ${K.map(t=>j`
            <wa-dropdown-item
              value=${`mode:${t.value}`}
              type="checkbox"
              .checked=${e===t.value}
            >
              ${t.label}
              <span slot="details">${t.detail}</span>
            </wa-dropdown-item>
          `)}
      </wa-dropdown>
    `}renderModelDropdown(){let e=this.routerValue(),t=[{value:`auto:cost`,label:`Auto · Cost`},{value:`auto:balance`,label:`Auto · Balance`},{value:`auto:intelligence`,label:`Auto · Intelligence`}],n=this.effortChoices();return j`
      <wa-dropdown
        class="model-menu"
        size="s"
        placement="top-start"
        distance="4"
        @wa-select=${e=>{let t=e.detail?.item?.value;t!=null&&this.onSettingsSelect(t)}}
      >
        <wa-button
          slot="trigger"
          class="composer-pick"
          appearance="plain"
          size="s"
          with-caret
          title=${`Model: ${this.modelTriggerLabel()}`}
        >
          ${this.modelTriggerLabel()}
        </wa-button>
        <h3>Auto</h3>
        ${t.map(t=>j`
            <wa-dropdown-item
              value=${t.value}
              type="checkbox"
              .checked=${t.value===e}
            >
              ${t.label}
            </wa-dropdown-item>
          `)}
        <wa-divider></wa-divider>
        <h3>Models</h3>
        ${this.modelIds.length?this.modelIds.map(t=>j`
                <wa-dropdown-item
                  value=${`model:${t}`}
                  type="checkbox"
                  .checked=${e===`model:${t}`}
                >
                  ${t}
                </wa-dropdown-item>
              `):j`<wa-dropdown-item disabled>No models configured</wa-dropdown-item>`}
        ${this.policyMode===`manual`?j`
              <wa-divider></wa-divider>
              <h3>Effort</h3>
              ${n.map(e=>j`
                  <wa-dropdown-item
                    value=${`effort:${e}`}
                    type="checkbox"
                    .checked=${this.manualEffort===e}
                  >
                    ${e}
                  </wa-dropdown-item>
                `)}
            `:R}
      </wa-dropdown>
    `}renderSettingsDropdown(){return j`
      <wa-dropdown
        class="settings-menu"
        size="s"
        placement="bottom-end"
        distance="4"
        @wa-select=${e=>{let t=e.detail?.item?.value;t!=null&&this.onSettingsSelect(t)}}
      >
        <wa-button slot="trigger" appearance="plain" size="s" title="AI settings">
          <wa-icon name="gear" label="AI settings"></wa-icon>
        </wa-button>
        <h3>Tool approvals</h3>
        ${_e.map(e=>j`
            <wa-dropdown-item
              value=${`approval:${e.value}`}
              type="checkbox"
              .checked=${this.approvalMode===e.value}
            >
              ${e.label}
            </wa-dropdown-item>
          `)}
        <wa-divider></wa-divider>
        <h3>Memory</h3>
        <wa-dropdown-item
          value="memory:toggle"
          type="checkbox"
          .checked=${this.memoryEnabled}
        >
          Enable memory
          <span slot="details">Use standing instructions across chats</span>
        </wa-dropdown-item>
        <wa-divider></wa-divider>
        <wa-dropdown-item value="settings">
          <wa-icon slot="icon" name="sliders"></wa-icon>
          Settings…
        </wa-dropdown-item>
      </wa-dropdown>
    `}resolveAttachmentDataUrl(e){return this.focusedSession()?.attachments?.find(t=>t.id===e)?.dataUrl}renderMessage(e){if(e.role===`user`){let t=e.parts.filter(e=>e.type===`file`),n=e.parts.filter(e=>e.type===`text`);return j`
        <div class="msg user">
          ${t.length?j`
                <div class="msg-files">
                  ${t.map(e=>{let t=e.kind===`image`?this.resolveAttachmentDataUrl(e.id):void 0;return t?j`<img
                          class="msg-file-thumb"
                          src=${t}
                          alt=${e.name}
                          title=${`${e.name} (${e.id})`}
                        />`:j`
                          <wa-tag
                            size="s"
                            appearance="outlined"
                            title=${`${e.path||e.name} (${e.id})`}
                          >
                            <wa-icon slot="start" name=${e.kind===`image`?`image`:`file`}></wa-icon>
                            ${e.name}
                          </wa-tag>
                        `})}
                </div>
              `:R}
          ${n.map(e=>this.renderTextPart(e))}
          ${this.renderMessageMeta(e)}
        </div>
      `}return this.renderAssistantMessage(e)}renderAssistantMessage(e,t={}){let{summaryText:n,techParts:r}=be(e.parts),i=t.streaming===!0||r.some(e=>(e.type===`reasoning`||e.type===`tool`)&&e.status===`streaming`),a=n.length?n.map(e=>this.renderTextPart(e,{markdown:!0})):t.streaming?R:j`<div class="bubble">${Ce(r)}</div>`;return r.length?j`
      <div class="msg assistant">
        <wa-details class="msg-details" appearance="plain" ?open=${i}>
          <div slot="summary" class="msg-summary">
            ${t.streaming?this.renderStreamingStatus():R}
            ${a}
          </div>
          <div class="msg-tech">${this.renderTechnicalParts(r)}</div>
        </wa-details>
        ${e.id===`streaming`?R:this.renderMessageMeta(e)}
      </div>
    `:j`
        <div class="msg assistant">
          ${t.streaming?this.renderStreamingStatus():R}
          ${a}
          ${e.id===`streaming`?R:this.renderMessageMeta(e)}
        </div>
      `}renderStreamingStatus(){let e=this.modelProgress;if(!e)return j`
        <div class="streaming-meta">
          <wa-spinner style="font-size: 0.85rem"></wa-spinner>
          <span>${this.busy?this.busyStatus:`streaming…`}</span>
        </div>
      `;let t=Math.max(0,Math.min(100,Math.round(e.progress*100)));return j`
      <div class="model-progress">
        <div class="streaming-meta">
          <wa-spinner style="font-size: 0.85rem"></wa-spinner>
          <span>${e.text}</span>
        </div>
        <wa-progress-bar .value=${t} label=${e.text}></wa-progress-bar>
      </div>
    `}renderMessageMeta(e){let t=Ee(e.createdAt);return j`
      <div class="msg-meta">
        <wa-tag
          size="xs"
          appearance="filled"
          variant="neutral"
          title=${new Date(e.createdAt).toLocaleString()}
        >
          ${t}
        </wa-tag>
        ${e.routedModel?j`<wa-tag size="xs" appearance="filled" variant="neutral">${e.routedModel}</wa-tag>`:R}
        ${e.effort?j`<wa-tag size="xs" appearance="filled" variant="neutral">${e.effort}</wa-tag>`:R}
      </div>
    `}renderTextPart(e,t={}){return e.type===`text`?t.markdown?j`<div class="bubble markdown">${fe(ce(e.text))}</div>`:j`<div class="bubble">${e.text}</div>`:R}renderTechnicalParts(e){let t=[];for(let n=0;n<e.length;){let r=e[n];if(r.type!==`tool`||r.name!==`shell`){t.push(this.renderTechnicalPart(r)),n+=1;continue}let i=[];for(;n<e.length;){let t=e[n];if(t.type!==`tool`||t.name!==`shell`)break;i.push(t),n+=1}t.push(this.renderShellSession(i))}return t}renderShellSession(e){let t=e.flatMap(e=>Y(e.args)),n=e.some(e=>e.status===`error`)?`error`:e.some(e=>e.status===`running`||e.status===`preparing`)?`running`:e.every(e=>e.status===`done`)?`done`:e[e.length-1]?.status,r=e.reduce((e,t)=>e+(t.durationMs??0),0),i=`shell · ${n}${r?` · ${r}ms`:``}`;return j`
      <div class="shell-session">
        <button type="button" class="tool-heading" @click=${()=>this.openShellDetail(e)}>
          ${i}
        </button>
        ${t.length?j`<pre class="shell-commands">${t.map(e=>`$ ${Se(e)}`).join(`
`)}</pre>`:R}
      </div>
    `}openShellDetail(e){let t=e.reduce((e,t)=>e+(t.durationMs??0),0);this.toolDetail={type:`tool`,id:e.map(e=>e.id).join(`,`),name:`shell`,status:e.some(e=>e.status===`error`)?`error`:`done`,args:{commands:e.flatMap(e=>Y(e.args))},result:e.map(e=>e.result),...t?{durationMs:t}:{}}}renderTechnicalPart(e){if(e.type===`reasoning`)return j`
        <div>
          <div class="tool-heading">Thinking</div>
          <div class="bubble">${e.text}</div>
        </div>
      `;if(e.type===`tool`){let t=`${e.name} · ${e.status}${e.durationMs==null?``:` · ${e.durationMs}ms`}`;return e.args==null&&e.result==null&&e.status!==`error`?j`<div class="tool-heading">${t}</div>`:j`
        <button type="button" class="tool-heading" @click=${()=>this.openToolDetail(e)}>
          ${t}
        </button>
      `}return e.type===`step`?j`<div class="tool-heading">Step: ${e.title} · ${e.status}</div>`:R}};w([P(`wa-textarea`)],G.prototype,`textarea`,void 0),w([P(`#attach-file-input`)],G.prototype,`fileInput`,void 0),w([M()],G.prototype,`sessions`,void 0),w([M()],G.prototype,`focusedId`,void 0),w([M()],G.prototype,`draft`,void 0),w([M()],G.prototype,`pendingAttachmentIds`,void 0),w([M()],G.prototype,`attachmentLanded`,void 0),w([M()],G.prototype,`dragOver`,void 0),w([M()],G.prototype,`previewAttachmentId`,void 0),w([M()],G.prototype,`toolDetail`,void 0),w([M()],G.prototype,`busy`,void 0),w([M()],G.prototype,`busyStatus`,void 0),w([M()],G.prototype,`queuedPrompt`,void 0),w([M()],G.prototype,`pendingPermission`,void 0),w([M()],G.prototype,`pendingQuestion`,void 0),w([M()],G.prototype,`questionDraft`,void 0),w([M()],G.prototype,`policyMode`,void 0),w([M()],G.prototype,`optimizeFor`,void 0),w([M()],G.prototype,`manualModel`,void 0),w([M()],G.prototype,`manualEffort`,void 0),w([M()],G.prototype,`approvalMode`,void 0),w([M()],G.prototype,`memoryEnabled`,void 0),w([M()],G.prototype,`modelIds`,void 0),w([M()],G.prototype,`streamingParts`,void 0),w([M()],G.prototype,`modelProgress`,void 0),w([M()],G.prototype,`historyOpen`,void 0),w([M()],G.prototype,`historyQuery`,void 0),G=w([z(`docks-ai-view`)],G);var K=[{value:`build`,label:`Agent`,detail:`Implement with tools`},{value:`plan`,label:`Plan`,detail:`Read the workspace and propose a plan`},{value:`explore`,label:`Explore`,detail:`Search and report, without edits`}],_e=[{value:`auto_safe`,label:`Auto-approve non-critical`},{value:`manual`,label:`Manual`},{value:`auto_all`,label:`Approve all`}];function q(e){return e&&e[0].toUpperCase()+e.slice(1)}function ve(e){return e.name.trim().split(/[/\\]/).pop()?.trim()||e.path?.split(/[/\\]/).pop()?.trim()||(e.kind===`image`?e.mime===`image/jpeg`?`attachment.jpg`:`attachment.png`:`attachment.txt`)}function J(e,t){let n=e.lastIndexOf(`.`);return n>0?`${e.slice(0,n)} (${t})${e.slice(n)}`:`${e} (${t})`}async function ye(e,t,n){let r=e=>`${t}/${e}`;if(!await e.getResource(r(n)))return n;for(let t=1;t<1e4;t++){let i=J(n,t);if(!await e.getResource(r(i)))return i}return J(n,Date.now())}function be(e){let t=e.filter(e=>e.type!==`text`),n=-1;for(let t=0;t<e.length;t++)e[t].type!==`text`&&(n=t);if(n<0)return{summaryText:e.filter(e=>e.type===`text`),techParts:t};let r=e.slice(n+1).filter(e=>e.type===`text`).filter(e=>e.text.trim());return r.length?{summaryText:r,techParts:t}:{summaryText:[],techParts:t}}function Y(e){if(!e||typeof e!=`object`)return[];let t=e;return Array.isArray(t.commands)?t.commands.map(e=>String(e).trim()).filter(Boolean):(typeof t.line==`string`?t.line:typeof t.command==`string`?t.command:``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean)}var xe=32;function Se(e,t=xe){let n=e.replace(/\s+/g,` `).trim();return n.length<=t?n:`${n.slice(0,t)}…`}function Ce(e){let t=e.filter(e=>e.type===`tool`),n=[];for(let e=0;e<t.length;e++){let r=t[e];if(r.name!==`shell`){n.push(r);continue}let i=[r];for(;t[e+1]?.name===`shell`;)e+=1,i.push(t[e]);let a=i.some(e=>e.status===`error`)?`error`:i.some(e=>e.status===`running`||e.status===`preparing`)?`running`:`done`;n.push({status:a})}let r=n.filter(e=>e.status===`done`).length,i=n.filter(e=>e.status===`error`).length;return t.length?i&&r?`Finished with ${i} issue${i===1?``:`s`} (${r} ok).`:i?`Couldn't complete ${i} step${i===1?``:`s`}.`:n.some(e=>e.status===`running`||e.status===`preparing`)?`Working…`:r===1?`Done.`:`Done · ${r} steps.`:e.some(e=>e.type===`reasoning`)?`Thinking…`:`Details`}function X(e){let t=new Date(e);return t.setHours(0,0,0,0),t.getTime()}function we(e){let t=X(Date.now()),n=t-864e5,r=t-6048e5,i={today:[],yesterday:[],week:[],older:[]};for(let a of e){let e=X(a.updatedAt);e>=t?i.today.push(a):e>=n?i.yesterday.push(a):e>=r?i.week.push(a):i.older.push(a)}return[{label:`Today`,sessions:i.today},{label:`Yesterday`,sessions:i.yesterday},{label:`Previous 7 Days`,sessions:i.week},{label:`Older`,sessions:i.older}].filter(e=>e.sessions.length>0)}function Te(e){let t=Math.max(0,Date.now()-e),n=Math.floor(t/6e4);if(n<1)return`now`;if(n<60)return`${n}m`;let r=Math.floor(n/60);if(r<24)return`${r}h`;let i=Math.floor(r/24);return i<7?`${i}d`:new Date(e).toLocaleDateString(void 0,{month:`short`,day:`numeric`})}function Ee(e){let t=new Date(e),n=new Date,r=t.getFullYear()===n.getFullYear()&&t.getMonth()===n.getMonth()&&t.getDate()===n.getDate(),i=t.toLocaleTimeString(void 0,{hour:`numeric`,minute:`2-digit`});return r?i:`${t.toLocaleDateString(void 0,{month:`short`,day:`numeric`})} ${i}`}function Z(e){let t=e.indexOf(`/`);return t===-1?e:e.slice(t+1)}function De(e){if(!e)return[];let t=[...e.files??[]].filter(e=>e&&e.size>0);if(t.length)return t;let n=[];for(let t of e.items??[]){if(t.kind!==`file`)continue;let e=t.getAsFile();!e||e.size<=0||n.push(Oe(e,t.type))}return n}function Oe(e,t){let n=(e.type||t||`application/octet-stream`).toLowerCase();if(e.name&&e.name!==`image.png`&&e.name!==`blob`)return e;let r=n===`image/jpeg`||n===`image/jpg`?`jpg`:n===`image/png`?`png`:n===`image/gif`?`gif`:n===`image/webp`?`webp`:n===`image/svg+xml`?`svg`:n.startsWith(`image/`)?`png`:`bin`,i=`clipboard-${Date.now()}.${r}`;return new File([e],i,{type:n||e.type,lastModified:e.lastModified})}function ke(e,t){let n=[...e],r=n[n.length-1];if(t.type===`text`&&r?.type===`text`)return n[n.length-1]={...r,text:r.text+t.text},n;if(t.type===`reasoning`&&r?.type===`reasoning`)return n[n.length-1]={...r,text:r.text+t.text,status:t.status},n;if(t.type===`tool`){let e=n.findIndex(e=>e.type===`tool`&&e.id===t.id);if(e>=0)return n[e]=t,n}return n.push(t),n}function Ae(e,t=document){let n=[],r=t=>{for(let r of t.querySelectorAll(e))n.push(r);for(let e of t.querySelectorAll(`*`))e.shadowRoot&&r(e.shadowRoot)};return r(t),n}var je=[{value:`auto_safe`,label:`Auto-approve non-critical`,hint:`The agent classifies each tool as safe or critical; only critical ones ask for approval`},{value:`manual`,label:`Manual`,hint:`Confirm every tool before it runs`},{value:`auto_all`,label:`Approve all`,hint:`Run every tool without asking`}],Q=class extends O{constructor(...e){super(...e),this.settings=s(),this.presets=u.listProviderPresets(),this.approvalMode=`auto_safe`,this.memoryEnabled=!1,this.availableModels={},this.loadingModels={},this.modelErrors={},this.memoryStores=[],this.builtinEntries=[],this.memoryDraft=``,this.editingMemoryId=null,this.editingMemoryText=``,this.unsubs=[],this.fetchControllers=new Map,this.fetchTimers=new Map,this.autoFetchedKeys=new Set}doInitUI(){u.start(),this.loadFromRuntime(),this.unsubs.push(F(l.providersChanged,()=>{this.presets=u.listProviderPresets(),this.isDirty()||this.loadFromRuntime()}),F(l.approvalModeChanged,e=>{this.approvalMode=e}),F(l.memoryEnabledChanged,e=>{this.memoryEnabled=!!e}))}disconnectedCallback(){for(let e of this.unsubs)N(e);this.unsubs=[];for(let e of this.fetchTimers.values())clearTimeout(e);this.fetchTimers.clear();for(let e of this.fetchControllers.values())e.abort();this.fetchControllers.clear(),super.disconnectedCallback()}loadFromRuntime(){this.presets=u.listProviderPresets(),this.refreshMemory();let e=u.getProvidersSettings(),t=e.providers.map(e=>this.localPreset(e)&&(e.baseUrl||e.apiKey)?{...e,baseUrl:``,apiKey:``}:e),n=t.some((t,n)=>t!==e.providers[n]);this.settings=n?{...e,providers:t}:e,this.approvalMode=u.getApprovalMode(),this.memoryEnabled=u.getMemoryEnabled(),this.availableModels={},this.loadingModels={},this.modelErrors={},this.autoFetchedKeys.clear(),this.markDirty(n),this.settings.providers.forEach((e,t)=>{this.localPreset(e)||e.apiKey.trim()&&e.baseUrl.trim()&&this.fetchModels(t,{auto:!0})})}async refreshMemory(){let e=p();this.memoryStores=e.map(e=>({name:e.name,description:e.description,writable:typeof e.add==`function`}));let t=e.find(e=>e.name===`builtin`);this.builtinEntries=t?.list?await t.list():[]}builtinStore(){return p().find(e=>e.name===`builtin`)}async addBuiltinEntry(){let e=this.memoryDraft.trim();e&&(await this.builtinStore()?.add?.(e),this.memoryDraft=``,await this.refreshMemory(),S(`Instruction added`))}startEditBuiltinEntry(e,t){this.editingMemoryId=e,this.editingMemoryText=t}cancelEditBuiltinEntry(){this.editingMemoryId=null,this.editingMemoryText=``}async saveBuiltinEntry(){let e=this.editingMemoryId,t=this.editingMemoryText.trim();if(!e||!t)return;let n=this.builtinStore();n?.update?await n.update(e,t):(await n?.remove?.(e),await n?.add?.(t)),this.cancelEditBuiltinEntry(),await this.refreshMemory(),S(`Instruction updated`)}async removeBuiltinEntry(e){this.editingMemoryId===e&&this.cancelEditBuiltinEntry(),await this.builtinStore()?.remove?.(e),await this.refreshMemory()}async clearBuiltin(){await b(`Clear all instructions? This removes every built-in memory entry. Contribution stores are unchanged.`)&&(this.cancelEditBuiltinEntry(),await ee(),await this.refreshMemory(),S(`Instructions cleared`))}setApprovalMode(e){this.approvalMode=e,u.setApprovalMode(e)}setMemoryEnabled(e){this.memoryEnabled=e,u.setMemoryEnabled(e)}touch(e){this.settings=e,this.markDirty(!0)}updateProvider(e,t){let n=this.settings.providers[e],r=this.settings.providers.map((n,r)=>r===e?{...n,...t}:n),i=this.settings.defaultProviderId;if(t.id&&n?.id===i&&(i=t.id),this.touch({...this.settings,defaultProviderId:i,providers:r}),t.apiKey!==void 0||t.baseUrl!==void 0){let t=r[e];t?.apiKey.trim()&&t.baseUrl.trim()?this.scheduleFetchModels(e):t?.apiKey.trim()||this.clearModels(e)}}clearModels(e){this.fetchTimers.get(e)&&clearTimeout(this.fetchTimers.get(e)),this.fetchTimers.delete(e),this.fetchControllers.get(e)?.abort(),this.fetchControllers.delete(e);let{[e]:t,...n}=this.availableModels,{[e]:r,...i}=this.loadingModels,{[e]:a,...o}=this.modelErrors;this.availableModels=n,this.loadingModels=i,this.modelErrors=o}scheduleFetchModels(e){let t=this.fetchTimers.get(e);t&&clearTimeout(t),this.fetchTimers.set(e,setTimeout(()=>{this.fetchTimers.delete(e),this.fetchModels(e,{auto:!0})},400))}async fetchModels(e,t={}){let n=this.settings.providers[e];if(!n)return;if(this.localPreset(n)){if(t.auto)return;await this.reloadListedModels(e,n.id);return}if(!n.baseUrl.trim()){k(`Set a base URL before fetching models`);return}if(t.auto&&!n.apiKey.trim())return;let r=`${n.baseUrl}|${n.apiKey}`;if(t.auto&&this.autoFetchedKeys.has(r)&&this.availableModels[e]?.length)return;this.fetchControllers.get(e)?.abort();let i=new AbortController;this.fetchControllers.set(e,i),this.loadingModels={...this.loadingModels,[e]:!0},this.modelErrors={...this.modelErrors,[e]:``};try{let a=await c(n.baseUrl,n.apiKey||void 0,i.signal);if(i.signal.aborted)return;this.availableModels={...this.availableModels,[e]:a},this.autoFetchedKeys.add(r),t.auto||S(`Loaded ${a.length} models`)}catch(n){if(i.signal.aborted)return;let r=n instanceof Error?n.message:String(n);this.modelErrors={...this.modelErrors,[e]:r},this.availableModels={...this.availableModels,[e]:[]},t.auto||k(r)}finally{this.fetchControllers.get(e)===i&&(this.fetchControllers.delete(e),this.loadingModels={...this.loadingModels,[e]:!1})}}async reloadListedModels(e,t){this.loadingModels={...this.loadingModels,[e]:!0},this.modelErrors={...this.modelErrors,[e]:``};try{let n=await u.listProviderModels(t);this.availableModels={...this.availableModels,[e]:n},this.presets=u.listProviderPresets(),S(n.length?`Loaded ${n.length} models`:`No models reported`)}catch(t){let n=t instanceof Error?t.message:String(t);this.modelErrors={...this.modelErrors,[e]:n},k(n)}finally{this.loadingModels={...this.loadingModels,[e]:!1}}}onModelsSelect(e,t){let n=t.target.value,r=Array.isArray(n)?n:n?[n]:[];this.updateProvider(e,{models:r.join(`,`)})}addProvider(){this.touch({...this.settings,providers:[...this.settings.providers,{id:``,baseUrl:``,apiKey:``,models:``,enabled:!0}]})}presetFor(e){return this.presets.find(t=>t.id===e)}presetOptions(e){return this.presets}onProviderIdInput(e,t){let n=this.settings.providers[e];if(!n||n.id===t)return;let r=t.trim(),a=this.presetFor(r);a&&!n.baseUrl.trim()&&!i(n.models).length?this.updateProvider(e,{id:t,baseUrl:a.baseUrl,apiKey:a.requiresApiKey?n.apiKey:``,models:a.models}):this.updateProvider(e,{id:t})}selectPreset(t,n){let r=this.settings.providers[t];if(!n||!r)return;if(r.id===n){this.localPreset(r)&&(r.baseUrl||r.apiKey)&&this.updateProvider(t,{baseUrl:``,apiKey:``});return}let i=this.presetFor(n);if(!i){this.updateProvider(t,{id:n});return}let a=e(i.id,this.settings.providers.map(e=>e.id),{exclude:r.id});this.updateProvider(t,{id:a,baseUrl:i.baseUrl,apiKey:i.requiresApiKey?r.apiKey:``,models:i.models})}async deleteProvider(e){let t=this.settings.providers[e];if(!t||!await b(`Delete provider "${t.id||`(unnamed)`}"?`))return;this.clearModels(e);let n=this.settings.providers.filter((t,n)=>n!==e),r=this.settings.defaultProviderId===t.id?n.find(e=>e.enabled)?.id??``:this.settings.defaultProviderId;this.touch({providers:n,defaultProviderId:r}),this.reindexModelState(e)}reindexModelState(e){let t=t=>{let n={};for(let[r,i]of Object.entries(t)){let t=Number(r);Number.isNaN(t)||t===e||(n[t>e?t-1:t]=i)}return n};this.availableModels=t(this.availableModels),this.loadingModels=t(this.loadingModels),this.modelErrors=t(this.modelErrors)}setDefault(e){this.touch({...this.settings,defaultProviderId:e})}async save(){if(this.isDirty())try{await u.setProvidersSettings(this.settings),this.loadFromRuntime(),S(`AI providers saved`)}catch(e){k(e instanceof Error?e.message:String(e))}}renderContent(){let e=this.settings.providers;return j`
      <div class="editor">
        <section class="section">
          <header class="header">
            <div>
              <h2>AI Providers</h2>
              <p class="hint">
                Pick a known provider or type any id. Re-picking a preset already in use starts as
                <code>openai-2</code> (etc.); rename the id afterward to keep your own key.
              </p>
            </div>
            <wa-button size="s" variant="brand" appearance="filled" @click=${()=>this.addProvider()}>
              <wa-icon slot="start" name="plus"></wa-icon>
              Add provider
            </wa-button>
          </header>

          ${e.length===0?j`<wa-callout variant="neutral" appearance="outlined">No providers configured.</wa-callout>`:j`
                <div class="table-wrap">
                  <table class="providers">
                    <thead>
                      <tr>
                        <th class="col-on">On</th>
                        <th class="col-id">ID</th>
                        <th class="col-url">Base URL</th>
                        <th class="col-key">API Key</th>
                        <th class="col-models">Models</th>
                        <th class="col-default">Default</th>
                        <th class="col-actions"></th>
                      </tr>
                    </thead>
                    <tbody>
                      ${e.map((e,t)=>this.renderRow(e,t))}
                    </tbody>
                  </table>
                </div>
              `}

          <wa-callout variant="neutral" appearance="plain" size="s">
            <wa-icon slot="icon" name="circle-info"></wa-icon>
            Pick a known provider or type any id and its base URL. Re-picking a preset that is already used allocates
            <code>id-2</code> initially; you can rename that id and the preferred key is kept. Duplicate ids are only
            split on save. Enter an API key when that endpoint requires one. Catalog ids become
            <code>providerId/modelId</code> for Auto routing.
          </wa-callout>
        </section>

        <section class="section">
          <header class="header">
            <div>
              <h2>Tool approvals</h2>
            </div>
          </header>
          <wa-radio-group
            name="approval-mode"
            label="Approval mode"
            orientation="vertical"
            .value=${this.approvalMode}
            @change=${e=>{let t=e.target.value;(t===`manual`||t===`auto_safe`||t===`auto_all`)&&this.setApprovalMode(t)}}
          >
            ${je.map(e=>j`
                <wa-radio value=${e.value}>
                  <span class="approval-option">
                    <span class="approval-label">${e.label}</span>
                    <span class="approval-hint">${e.hint}</span>
                  </span>
                </wa-radio>
              `)}
          </wa-radio-group>
        </section>

        <section class="section">
          <header class="header">
            <div>
              <h2>Memory</h2>
              <p class="hint">
                Standing instructions for the coding agent across chats (style, prefs, project rules). Off by
                default — enable so matching notes are injected and the agent can save new ones.
              </p>
            </div>
            <wa-button size="s" appearance="plain" @click=${()=>void this.refreshMemory()}>
              <wa-icon slot="start" name="arrows-rotate"></wa-icon>
              Refresh
            </wa-button>
          </header>
          <wa-switch
            size="s"
            ?checked=${this.memoryEnabled}
            @change=${e=>this.setMemoryEnabled(e.target.checked)}
          >
            Enable memory
            <span slot="hint"
              >When on, instructions below are available to the agent, and it can add more when you ask it to
              remember something.</span
            >
          </wa-switch>

          <div class="memory-entries">
            <header class="header">
              <h3>Instructions</h3>
              ${this.builtinEntries.length?j`
                    <wa-button size="s" appearance="plain" variant="danger" @click=${()=>void this.clearBuiltin()}>
                      Clear all
                    </wa-button>
                  `:``}
            </header>

            <div class="memory-compose">
              <wa-textarea
                size="s"
                rows="3"
                resize="vertical"
                placeholder="e.g. Prefer tabs over spaces. Never invent API keys."
                .value=${this.memoryDraft}
                @input=${e=>{this.memoryDraft=e.target.value}}
              ></wa-textarea>
              <wa-button
                size="s"
                variant="brand"
                appearance="filled"
                ?disabled=${!this.memoryDraft.trim()}
                @click=${()=>void this.addBuiltinEntry()}
              >
                <wa-icon slot="start" name="plus"></wa-icon>
                Add
              </wa-button>
            </div>

            ${this.builtinEntries.length?this.builtinEntries.map(e=>{let t=String(e.metadata?.id??``),n=t&&this.editingMemoryId===t;return j`
                    <div class="memory-entry ${n?`is-editing`:``}">
                      ${n?j`
                            <wa-textarea
                              size="s"
                              rows="3"
                              resize="vertical"
                              .value=${this.editingMemoryText}
                              @input=${e=>{this.editingMemoryText=e.target.value}}
                            ></wa-textarea>
                            <div class="memory-entry-actions">
                              <wa-button
                                size="s"
                                variant="brand"
                                appearance="filled"
                                ?disabled=${!this.editingMemoryText.trim()}
                                @click=${()=>void this.saveBuiltinEntry()}
                              >
                                Save
                              </wa-button>
                              <wa-button
                                size="s"
                                appearance="plain"
                                @click=${()=>this.cancelEditBuiltinEntry()}
                              >
                                Cancel
                              </wa-button>
                            </div>
                          `:j`
                            <p>${e.content}</p>
                            ${t?j`
                                  <div class="memory-entry-actions">
                                    <wa-button
                                      size="s"
                                      appearance="plain"
                                      title="Edit"
                                      @click=${()=>this.startEditBuiltinEntry(t,e.content)}
                                    >
                                      <wa-icon name="pencil" label="Edit"></wa-icon>
                                    </wa-button>
                                    <wa-button
                                      size="s"
                                      appearance="plain"
                                      variant="danger"
                                      title="Delete"
                                      @click=${()=>void this.removeBuiltinEntry(t)}
                                    >
                                      <wa-icon name="trash" label="Delete"></wa-icon>
                                    </wa-button>
                                  </div>
                                `:``}
                          `}
                    </div>
                  `}):j`
                  <wa-callout variant="neutral" appearance="outlined" size="s">
                    No instructions yet. Add standing rules the agent should follow across chats.
                  </wa-callout>
                `}
          </div>

          ${this.memoryStores.length>1?j`
                <div class="memory-stores">
                  <h3>Other stores</h3>
                  <ul>
                    ${this.memoryStores.filter(e=>e.name!==`builtin`).map(e=>j`
                          <li>
                            <strong>${e.name}</strong>
                            <span class="approval-hint">${e.writable?`writable`:`read-only`}</span>
                            <p class="hint">${e.description}</p>
                          </li>
                        `)}
                  </ul>
                </div>
              `:``}
        </section>
      </div>
    `}renderRow(e,t){let n=this.settings.defaultProviderId===e.id;return j`
      <tr class=${n?`is-default`:``}>
        <td>
          <wa-checkbox
            ?checked=${e.enabled}
            @change=${e=>this.updateProvider(t,{enabled:e.target.checked})}
          ></wa-checkbox>
        </td>
        <td class="col-id">
          <wa-dropdown
            class="provider-id"
            size="s"
            placement="bottom-start"
            distance="4"
            @wa-select=${e=>{let n=e.detail?.item?.value;n&&this.selectPreset(t,n)}}
          >
            <wa-input
              slot="trigger"
              size="s"
              placeholder="provider id"
              .value=${e.id}
              @input=${e=>this.onProviderIdInput(t,e.target.value)}
            ></wa-input>
            ${this.presetOptions(e.id).map(t=>j`
                <wa-dropdown-item
                  value=${t.id}
                  type="checkbox"
                  .checked=${e.id===t.id}
                >
                  ${t.label}
                  ${t.label===t.id?``:j`<span slot="details">${t.id}</span>`}
                </wa-dropdown-item>
              `)}
          </wa-dropdown>
        </td>
        <td>
          <wa-input
            size="s"
            .value=${this.localPreset(e)?``:e.baseUrl}
            placeholder=${this.localPreset(e)?`In the browser`:this.presetFor(e.id)?.baseUrl||`https://api.openai.com/v1`}
            ?disabled=${!!this.localPreset(e)}
            @input=${e=>this.updateProvider(t,{baseUrl:e.target.value})}
          ></wa-input>
        </td>
        <td>
          <wa-input
            size="s"
            type="password"
            password-toggle
            .value=${this.localPreset(e)?``:e.apiKey}
            placeholder=${this.localPreset(e)?`Not used`:this.providerRequiresApiKey(e)?`required`:`optional`}
            ?disabled=${!!this.localPreset(e)}
            @input=${e=>this.updateProvider(t,{apiKey:e.target.value})}
          ></wa-input>
        </td>
        <td>${this.renderModelsCell(e,t)}</td>
        <td class="col-default">
          ${n?j`<wa-tag size="s" variant="brand" pill>Default</wa-tag>`:j`
                <wa-button
                  size="s"
                  appearance="plain"
                  ?disabled=${!e.id}
                  @click=${()=>this.setDefault(e.id)}
                >
                  Set
                </wa-button>
              `}
        </td>
        <td class="col-actions">
          <wa-button
            size="s"
            appearance="plain"
            variant="danger"
            title="Delete"
            @click=${()=>void this.deleteProvider(t)}
          >
            <wa-icon name="trash" label="Delete"></wa-icon>
          </wa-button>
        </td>
      </tr>
    `}localPreset(e){let t=this.presetFor(e.id);if(t?.catalog.length&&!t.baseUrl.trim())return t}providerRequiresApiKey(e){let t=this.presetFor(e.id);if(t)return t.requiresApiKey;if(/api\.openai\.com/i.test(e.baseUrl))return!0;let n=e.baseUrl.trim();return n?this.presets.some(e=>e.baseUrl.trim()===n&&e.requiresApiKey):!1}renderModelOptions(e){let t=new Map,n=[];for(let r of e){let e=r.group?.trim();if(!e){n.push(r);continue}let i=t.get(e)??[];i.push(r),t.set(e,i)}if(!t.size)return n.map(e=>j`<wa-option value=${e.id}>${e.name||e.id}</wa-option>`);let r=[`GPU`,`CPU`,`NPU`],i=[...t.keys()].sort((e,t)=>{let n=r.indexOf(e),i=r.indexOf(t);return(n===-1?r.length:n)-(i===-1?r.length:i)||e.localeCompare(t)}),a=e=>j`<wa-option value=${e.id}>${e.name||e.id}</wa-option>`;return[...i.flatMap(e=>[j`<wa-divider label-placement="start">${e}</wa-divider>`,...(t.get(e)??[]).map(a)]),...n.map(a)]}modelChoices(e,t){let n=this.localPreset(e);return n?.catalog.length?n.catalog:this.availableModels[t]??[]}renderModelsCell(e,t){let n=!!e.apiKey.trim(),r=this.modelChoices(e,t),a=!!this.loadingModels[t],o=this.modelErrors[t],s=i(e.models),c=!!this.localPreset(e);return n||r.length>0?j`
      <div class="models-cell">
        <wa-select
          size="s"
          multiple
          with-clear
          placeholder=${a?`Loading models…`:`Select models`}
          .value=${s}
          ?disabled=${a&&r.length===0}
          @change=${e=>this.onModelsSelect(t,e)}
        >
          ${this.renderModelOptions(r)}
          ${s.filter(e=>!r.some(t=>t.id===e)).map(e=>j`<wa-option value=${e}>${e}</wa-option>`)}
        </wa-select>
        <wa-button
          size="s"
          appearance="plain"
          title="Reload models"
          ?disabled=${a}
          ?loading=${a}
          @click=${()=>void this.fetchModels(t)}
        >
          <wa-icon name="arrows-rotate" label="Reload models"></wa-icon>
        </wa-button>
      </div>
      ${o?j`<div class="models-error">${o}</div>`:``}
    `:j`
        <div class="models-cell">
          <wa-input
            size="s"
            .value=${e.models}
            placeholder="gpt-4o-mini,gpt-4o"
            @input=${e=>this.updateProvider(t,{models:e.target.value})}
          ></wa-input>
          <wa-button
            size="s"
            appearance="plain"
            title="Fetch models"
            ?disabled=${!c&&!e.baseUrl.trim()||a}
            ?loading=${a}
            @click=${()=>void this.fetchModels(t)}
          >
            <wa-icon name="arrows-rotate" label="Reload models"></wa-icon>
          </wa-button>
        </div>
      `}static{this.styles=L`
    :host {
      display: block;
      height: 100%;
    }

    .editor {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xl);
      padding: var(--wa-space-l);
      min-width: 0;
    }

    .section {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-l);
      min-width: 0;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: var(--wa-space-m);
      flex-wrap: wrap;
    }

    .header h2 {
      margin: 0;
      font-size: var(--wa-font-size-l);
    }

    wa-radio-group {
      max-width: 36rem;
    }

    .approval-option {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-3xs);
      padding-block: var(--wa-space-3xs);
    }

    .approval-label {
      font-weight: 500;
    }

    .approval-hint {
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
    }

    .memory-stores {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
    }

    .memory-stores h3 {
      margin: 0;
      font-size: var(--wa-font-size-m);
    }

    .memory-stores ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-m);
    }

    .memory-stores li {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-3xs);
    }

    .memory-entries {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
    }

    .memory-entries h3 {
      margin: 0;
      font-size: var(--wa-font-size-m);
    }

    .memory-compose {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: var(--wa-space-s);
    }

    .memory-compose wa-textarea {
      width: 100%;
    }

    .memory-compose wa-button {
      align-self: flex-start;
    }

    .memory-entry {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: var(--wa-space-s);
      padding: var(--wa-space-s);
      border: 1px solid var(--wa-color-surface-border);
      border-radius: var(--wa-border-radius-m);
    }

    .memory-entry:not(.is-editing) {
      flex-direction: row;
      align-items: flex-start;
      justify-content: space-between;
    }

    .memory-entry p {
      margin: 0;
      flex: 1;
      white-space: pre-wrap;
    }

    .memory-entry wa-textarea {
      width: 100%;
    }

    .memory-entry-actions {
      display: flex;
      flex-shrink: 0;
      gap: var(--wa-space-2xs);
    }

    .hint {
      margin: var(--wa-space-2xs) 0 0;
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
    }

    .table-wrap {
      overflow: auto;
      border: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      border-radius: var(--wa-border-radius-m);
    }

    table.providers {
      width: 100%;
      border-collapse: collapse;
      min-width: 64rem;
    }

    th,
    td {
      padding: var(--wa-space-2xs) var(--wa-space-s);
      border-bottom: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      text-align: left;
      vertical-align: middle;
    }

    th {
      font-size: var(--wa-font-size-xs);
      font-weight: 600;
      color: var(--wa-color-text-quiet);
      background: var(--wa-color-surface-lowered);
      white-space: nowrap;
    }

    tr.is-default td {
      background: color-mix(in srgb, var(--wa-color-brand-fill-normal) 8%, transparent);
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    .col-on {
      width: 2.5rem;
    }

    .col-id,
    td.col-id {
      width: 14rem;
      min-width: 14rem;
    }

    td.col-id wa-dropdown.provider-id {
      display: block;
      width: 100%;
    }

    td.col-id wa-dropdown.provider-id wa-input {
      width: 100%;
      min-width: 12rem;
    }

    td.col-id wa-dropdown.provider-id::part(menu) {
      min-width: 14rem;
    }

    .col-key {
      width: 11rem;
    }

    .col-models {
      min-width: 26rem;
    }

    .col-default {
      width: 5.5rem;
      white-space: nowrap;
    }

    .col-actions {
      width: 2.75rem;
      text-align: end;
    }

    td wa-input,
    td wa-select {
      width: 100%;
    }

    .models-cell {
      display: flex;
      gap: var(--wa-space-2xs);
      align-items: flex-start;
      min-width: 14rem;
    }

    .models-cell wa-input,
    .models-cell wa-select {
      flex: 1;
      min-width: 18rem;
      --tag-max-size: 28ch;
    }

    .models-error {
      margin-top: var(--wa-space-3xs);
      color: var(--wa-color-danger-on-quiet);
      font-size: var(--wa-font-size-xs);
    }

    code {
      font-family: var(--wa-font-family-code, var(--wa-font-mono));
      font-size: 0.9em;
    }
  `}};w([I({attribute:!1})],Q.prototype,`input`,void 0),w([M()],Q.prototype,`settings`,void 0),w([M()],Q.prototype,`presets`,void 0),w([M()],Q.prototype,`approvalMode`,void 0),w([M()],Q.prototype,`memoryEnabled`,void 0),w([M()],Q.prototype,`availableModels`,void 0),w([M()],Q.prototype,`loadingModels`,void 0),w([M()],Q.prototype,`modelErrors`,void 0),w([M()],Q.prototype,`memoryStores`,void 0),w([M()],Q.prototype,`builtinEntries`,void 0),w([M()],Q.prototype,`memoryDraft`,void 0),w([M()],Q.prototype,`editingMemoryId`,void 0),w([M()],Q.prototype,`editingMemoryText`,void 0),Q=w([z(`docks-ai-settings-editor`)],Q),n(),u.start(),r(),u.addSystemPromptEnhancer(g),T.registerContribution(te,d),le.put(`aiRuntime`,u),T.registerContribution(de,{name:_,label:`AI`,icon:`robot`,editorId:_,component:e=>j`<docks-ai-view id="${e}"></docks-ai-view>`}),E.registerEditorInputHandler({editorId:re,label:`AI Settings`,ranking:1e3,canHandle:e=>e.key===m,handle:async e=>(e.component=t=>j`<docks-ai-settings-editor id="${t}" .input=${e}></docks-ai-settings-editor>`,e)}),C({command:{id:h,name:`Build plan`,description:`Switch the chat to Agent and implement the plan file`,parameters:[{name:`path`,description:`Workspace path of a *.plan.md file`,required:!0}]},handler:{execute:async e=>{let t=String(e.params?.path??``).trim(),n=$(`docks-ai-view`);n?t&&($(`docks-tabs#sidebar-auxiliary`)?.activate(_),await n.buildFromPlan(t)):k(`AI chat is not open`)}}});function $(e,t=document){let n=t.querySelector(e);if(n)return n;for(let n of t.querySelectorAll(`*`))if(n.shadowRoot){let t=$(e,n.shadowRoot);if(t)return t}return null}C({command:{id:v,name:`Open AI Settings`,description:`Configure AI model providers`,parameters:[]},handler:{execute:()=>{let e={title:`AI Settings`,data:{},key:m,icon:`gear`,state:{}};E.loadEditor(e)}}});