import{T as e,a as t,b as n,i as r,v as i,w as a,y as o}from"./canvas-bridge-canvas.js-c5nWQhiQ.js";import{d as s,mt as c}from"./canvas-bridge-core.js-4YzYyXPE.js";import"./monaco-widget-CieCa-ty-CbeH5w__.js";var l=class extends s{constructor(...e){super(...e),this.readOnly=!1,this.initialContent=void 0,this.initialUri=void 0,this.initialLanguage=void 0,this.widgetRef=r(),this._onContentChange=()=>{this.markDirty(!0)}}async doInitUI(){let e=this.input.data,t=await e.getContents();this.initialContent=t,this.initialUri=e.getWorkspacePath(),this.initialLanguage=void 0,this.requestUpdate()}getEditor(){return this.widgetRef.value?.getEditor()??void 0}save(){let e=this.widgetRef.value?.getContent()??``;this.input?.data.saveContents(e),this.markDirty(!1)}doClose(){this.widgetRef.value?.dispose()}getLanguage(){return this.widgetRef.value?.getLanguage()??null}isLanguage(e){return this.widgetRef.value?.isLanguage(e)??!1}getContent(){return this.widgetRef.value?.getContent()??null}getSelection(){return this.widgetRef.value?.getSelection()??null}getSnippet(e=5){return this.widgetRef.value?.getSnippet(e)??null}getFilePath(){return this.input?.data?.getWorkspacePath()??null}renderContent(){return this.initialContent===void 0?a`<div class="monaco-editor-placeholder"></div>`:a`
            <docks-monaco-widget
                .value=${this.initialContent}
                .uri=${this.initialUri}
                .language=${this.initialLanguage}
                .readOnly=${this.readOnly}
                @content-change=${this._onContentChange}
                ${t(this.widgetRef)}
            ></docks-monaco-widget>
        `}static{this.styles=e`
        :host {
            display: flex;
            flex-direction: column;
            position: relative;
            width: 100%;
            height: 100%;
        }
        .monaco-editor-placeholder {
            flex: 1;
            min-height: 0;
        }
    `}};c([o({attribute:!1})],l.prototype,`input`,void 0),c([o()],l.prototype,`readOnly`,void 0),c([i()],l.prototype,`initialContent`,void 0),c([i()],l.prototype,`initialUri`,void 0),c([i()],l.prototype,`initialLanguage`,void 0),l=c([n(`docks-monaco-editor`)],l);