import{S as e,T as t,_ as n,b as r,m as i,v as a,w as o,y as s}from"./canvas-bridge-canvas.js-c5nWQhiQ.js";import{P as c,d as l,mt as u,r as d,st as f,tt as p,z as m}from"./canvas-bridge-core.js-4YzYyXPE.js";import"./widget-BGvwAXNi.js";d.registerEditorInputHandler({editorId:`system.md-editor`,label:`Markdown`,icon:`book`,canHandle:e=>e instanceof m&&e.getName().toLowerCase().endsWith(`.md`),handle:async e=>{let t={title:e.getWorkspacePath(),data:e,key:e.getWorkspacePath(),icon:`book`,state:{}};return t.component=e=>o`
            <docks-md-editor id="${e}" .input=${t}></docks-md-editor>`,t},ranking:1e3});var h=class extends l{constructor(...e){super(...e),this.ready=!1,this.mode=`preview`,this.rendered=``,this.sourceText=``,this.sourceUri=`markdown.md`,this.onContentChange=()=>{let e=this.widget?.getContent()??this.sourceText;e!==this.sourceText&&(this.sourceText=e,this.input?.data instanceof m&&this.markDirty(!0))}}async doInitUI(){let e=this.input?.data;e instanceof m?(this.sourceText=String(await e.getContents()??``),this.sourceUri=e.getWorkspacePath()):typeof e==`string`&&e.startsWith(`http`)?(this.sourceText=await(await fetch(e)).text(),this.sourceUri=`remote.md`):typeof e==`string`&&(this.sourceText=e),this.rendered=c(this.sourceText),this.mode=this.input?.state?.mode===`source`?`source`:`preview`,this.scrollMode=this.mode===`source`?`none`:`scroller`,this.ready=!0}doClose(){this.widget?.dispose(),this.input=void 0,this.sourceText=``,this.rendered=``,this.ready=!1}updated(e){super.updated(e),this.mode===`source`&&this.widget?.layout()}async save(){let e=this.getContent()??``,t=this.input?.data;t instanceof m&&await t.saveContents(e),this.rendered=c(e),this.markDirty(!1)}getContent(){return this.widget?.getContent()??this.sourceText}getSelection(){return this.widget?.getSelection()??null}getSnippet(e=5){return this.widget?.getSnippet(e)??null}getLanguage(){return`markdown`}isLanguage(e){return e.toLowerCase()===`markdown`}getFilePath(){let e=this.input?.data;return e instanceof m?e.getWorkspacePath():null}async reloadFromFile(){let e=this.input?.data;if(!(e instanceof m))return;let t=String(await e.getContents()??``);this.sourceText=t,this.rendered=c(t),this.widget?.getModel()?.setValue(t),this.markDirty(!1)}isPlanFile(){let e=this.getFilePath();if(!e)return!1;let t=e.split(/[/\\]/).pop()??``;return/^.+\.plan\.md$/i.test(t)}async buildPlan(){let e=this.getFilePath();e&&p.hasCommand(`build_plan`)&&(this.isDirty()&&await this.save(),await p.execute(`build_plan`,p.createExecutionContext({path:e})))}toggleMode(){this.sourceText=this.widget?.getContent()??this.sourceText;let e=this.mode===`preview`?`source`:`preview`;this.mode=e,this.input&&(this.input.state.mode=e),this.scrollMode=e===`source`?`none`:`scroller`,e===`preview`&&(this.rendered=c(this.sourceText))}renderToolbar(){if(!this.ready)return e;let t=this.mode===`preview`,n=t?`Source`:`Preview`,r=this.isPlanFile()&&p.hasCommand(`build_plan`);return o`
            ${r?o`
                    <wa-button appearance="plain" size="s" title="Build this plan" @click=${()=>void this.buildPlan()}>
                        ${f(`play`,{slot:`start`})}
                        Build
                    </wa-button>
                `:e}
            <wa-button appearance="plain" size="s" title=${n} @click=${()=>this.toggleMode()}>
                ${f(t?`code`:`eye`,{slot:`start`})}
                ${n}
            </wa-button>
        `}renderContent(){if(!this.ready)return o``;let e=this.mode===`preview`;return o`
            <div class="md-preview ${e?``:`md-hidden`}">${i(this.rendered)}</div>
            <docks-monaco-widget
                class=${e?`md-hidden`:``}
                .value=${this.sourceText}
                .language=${`markdown`}
                .uri=${this.sourceUri}
                .readOnly=${!(this.input?.data instanceof m)}
                @content-change=${this.onContentChange}>
            </docks-monaco-widget>
        `}static{this.styles=t`
        :host {
            display: block;
            height: 100%;
            min-height: 0;
        }
        .md-preview {
            padding: var(--wa-space-m, 0.75rem);
            box-sizing: border-box;
        }
        .md-preview.md-hidden, docks-monaco-widget.md-hidden { display: none; }
        docks-monaco-widget { display: block; height: 100%; min-height: 0; }
    `}};u([s({attribute:!1})],h.prototype,`input`,void 0),u([a()],h.prototype,`ready`,void 0),u([a()],h.prototype,`mode`,void 0),u([a()],h.prototype,`rendered`,void 0),u([n(`docks-monaco-widget`)],h.prototype,`widget`,void 0),h=u([r(`docks-md-editor`)],h);export{h as DocksMDEditor};