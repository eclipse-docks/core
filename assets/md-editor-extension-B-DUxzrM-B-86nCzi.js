import{N as e,mt as t,r as n,st as r,tt as i,u as a,z as o}from"./canvas-bridge-core.js-BeKV1EzC.js";import{C as s,_ as c,g as l,p as u,v as d,w as f,x as p,y as m}from"./canvas-bridge-canvas.js-D2E74L6t.js";import"./widget-V6rZPijT.js";n.registerEditorInputHandler({editorId:`system.md-editor`,label:`Markdown`,icon:`book`,canHandle:e=>e instanceof o&&e.getName().toLowerCase().endsWith(`.md`),handle:async e=>{let t={title:e.getWorkspacePath(),data:e,key:e.getWorkspacePath(),icon:`book`,state:{}};return t.component=e=>s`
            <docks-md-editor id="${e}" .input=${t}></docks-md-editor>`,t},ranking:1e3});var h=class extends a{constructor(...e){super(...e),this.ready=!1,this.mode=`preview`,this.rendered=``,this.sourceText=``,this.sourceUri=`markdown.md`,this.onContentChange=()=>{let e=this.widget?.getContent()??this.sourceText;e!==this.sourceText&&(this.sourceText=e,this.input?.data instanceof o&&this.markDirty(!0))}}async doInitUI(){let t=this.input?.data;t instanceof o?(this.sourceText=String(await t.getContents()??``),this.sourceUri=t.getWorkspacePath()):typeof t==`string`&&t.startsWith(`http`)?(this.sourceText=await(await fetch(t)).text(),this.sourceUri=`remote.md`):typeof t==`string`&&(this.sourceText=t),this.rendered=e(this.sourceText),this.mode=this.input?.state?.mode===`source`?`source`:`preview`,this.scrollMode=this.mode===`source`?`none`:`scroller`,this.ready=!0}doClose(){this.widget?.dispose(),this.input=void 0,this.sourceText=``,this.rendered=``,this.ready=!1}updated(e){super.updated(e),this.mode===`source`&&this.widget?.layout()}async save(){let t=this.getContent()??``,n=this.input?.data;n instanceof o&&await n.saveContents(t),this.rendered=e(t),this.markDirty(!1)}getContent(){return this.widget?.getContent()??this.sourceText}getSelection(){return this.widget?.getSelection()??null}getSnippet(e=5){return this.widget?.getSnippet(e)??null}getLanguage(){return`markdown`}isLanguage(e){return e.toLowerCase()===`markdown`}getFilePath(){let e=this.input?.data;return e instanceof o?e.getWorkspacePath():null}async reloadFromFile(){let t=this.input?.data;if(!(t instanceof o))return;let n=String(await t.getContents()??``);this.sourceText=n,this.rendered=e(n),this.widget?.getModel()?.setValue(n),this.markDirty(!1)}isPlanFile(){let e=this.getFilePath();if(!e)return!1;let t=e.split(/[/\\]/).pop()??``;return/^plan-.+\.plan\.md$/i.test(t)}async buildPlan(){let e=this.getFilePath();e&&i.hasCommand(`build_plan`)&&(this.isDirty()&&await this.save(),await i.execute(`build_plan`,i.createExecutionContext({path:e})))}toggleMode(){this.sourceText=this.widget?.getContent()??this.sourceText;let t=this.mode===`preview`?`source`:`preview`;this.mode=t,this.input&&(this.input.state.mode=t),this.scrollMode=t===`source`?`none`:`scroller`,t===`preview`&&(this.rendered=e(this.sourceText))}renderToolbar(){if(!this.ready)return p;let e=this.mode===`preview`,t=e?`Source`:`Preview`,n=this.isPlanFile()&&i.hasCommand(`build_plan`);return s`
            ${n?s`
                    <wa-button appearance="plain" size="s" title="Build this plan" @click=${()=>void this.buildPlan()}>
                        ${r(`play`,{slot:`start`})}
                        Build
                    </wa-button>
                `:p}
            <wa-button appearance="plain" size="s" title=${t} @click=${()=>this.toggleMode()}>
                ${r(e?`code`:`eye`,{slot:`start`})}
                ${t}
            </wa-button>
        `}renderContent(){if(!this.ready)return s``;let e=this.mode===`preview`;return s`
            <div class="md-preview ${e?``:`md-hidden`}">${u(this.rendered)}</div>
            <docks-monaco-widget
                class=${e?`md-hidden`:``}
                .value=${this.sourceText}
                .language=${`markdown`}
                .uri=${this.sourceUri}
                .readOnly=${!(this.input?.data instanceof o)}
                @content-change=${this.onContentChange}>
            </docks-monaco-widget>
        `}static{this.styles=f`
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
    `}};t([d({attribute:!1})],h.prototype,`input`,void 0),t([c()],h.prototype,`ready`,void 0),t([c()],h.prototype,`mode`,void 0),t([c()],h.prototype,`rendered`,void 0),t([l(`docks-monaco-widget`)],h.prototype,`widget`,void 0),h=t([m(`docks-md-editor`)],h);export{h as DocksMDEditor};