import{$ as e,P as t,Y as n,g as r,mt as i,nt as a,r as o,st as s,tt as c,u as l}from"./canvas-bridge-core.js-BJkCC5H5.js";import{C as u,_ as d,a as f,i as p,r as m,u as h,v as g,w as _,y as v}from"./canvas-bridge-canvas.js-D2E74L6t.js";var y,b=class extends l{static{y=this}constructor(...e){super(...e),this.settings={},this.categoryTree=[],this.selectedPath=null,this.detailRows=[],this.detailTitle=``,this.searchQuery=``,this.detailForPath=null,this.treeRef=p()}async doInitUI(){await this.loadSettings(),h(n,()=>this.loadSettings())}async loadSettings(){this.isDirty()||(this.settings=await e.getAll()??{},this.buildCategoryTree(),this.selectedPath&&this.updateDetailForPath(this.selectedPath))}buildCategoryTree(){let t=e.getCategories(),n=new Set(t.map(e=>e.id)),r=[];for(let e of t){let t=e.schema?.properties,n=this.settings[e.id],i=this.buildChildNodes(`${e.id}`,t,n),a=e.schema?.title??e.label;this.matchesSearch(a,e.id)&&r.push({path:e.id,label:a,children:i,expanded:!0})}for(let e of Object.keys(this.settings)){if(n.has(e))continue;let t=this.settings[e],i=this.buildChildNodes(e,void 0,t);this.matchesSearch(e,e)&&r.push({path:e,label:e,children:i,expanded:!0})}this.categoryTree=r}buildChildNodes(e,t,n){let r=[];if(t)for(let[i,a]of Object.entries(t)){let t=`${e}.${i}`,o=a?.title??i,s=y.isRecord(n)?n[i]:void 0,c=this.buildChildNodes(t,a?.properties,s);this.matchesSearch(o,t)&&r.push({path:t,label:o,children:c,expanded:!1})}if(y.isRecord(n)&&!t)for(let[t,i]of Object.entries(n)){let n=`${e}.${t}`,a=this.buildChildNodes(n,void 0,i);this.matchesSearch(t,n)&&r.push({path:n,label:t,children:a,expanded:!1})}return r}matchesSearch(e,t){if(!this.searchQuery.trim())return!0;let n=this.searchQuery.toLowerCase();return e.toLowerCase().includes(n)||t.toLowerCase().includes(n)}static isRecord(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}refreshAfterEdit(){this.markDirty(!0),this.selectedPath&&this.updateDetailForPath(this.selectedPath)}getValueAtPath(e){let t=e.split(`.`).filter(Boolean);if(t.length===0)return this.settings;let n=this.settings;for(let e of t){if(typeof n!=`object`||!n)return;n=n[e]}return n}setAtInMemory(e,t){let n=e.split(`.`).filter(Boolean);n.length!==0&&(this.settings=this.deepSet(this.settings,n,t))}deepSet(e,t,n){if(t.length===1){let r=t[0];if(Array.isArray(e)){let t=parseInt(r,10);if(isNaN(t)||t<0)return e;let i=[...e];return i[t]=n,i}return{...e,[r]:n}}let[r,...i]=t;if(Array.isArray(e)){let t=parseInt(r,10);if(isNaN(t)||t<0)return e;let a=[...e],o=a[t],s=typeof o==`object`&&o?o:{};return a[t]=this.deepSet(s,i,n),a}let a=e,o=a[r],s=typeof o==`object`&&o?o:{};return{...a,[r]:this.deepSet(s,i,n)}}getArrayItemLabel(e,t){if(y.isRecord(e)){if(typeof e.id==`string`)return e.id;if(typeof e.name==`string`)return e.name}return`Item ${t}`}async updateDetailForPath(t){let n=e.getSchemaForSettingKey(t),r=this.getValueAtPath(t),i=y.isRecord(r)?r:null,a=Array.isArray(r),o;if(this.isStringList(n)){let e=t.split(`.`).pop()??t;o=[{key:e,path:t,title:n?.title??e,description:n?.description??``,schema:n,value:r}]}else if(a){let e=r,n=[];e.forEach((e,r)=>{let i=`${t}.${r}`,a=this.getArrayItemLabel(e,r);y.isRecord(e)?Object.keys(e).forEach(t=>{n.push({key:t,path:`${i}.${t}`,title:t,description:``,schema:void 0,value:e[t],parentPath:i,groupLabel:a})}):n.push({key:String(r),path:i,title:a,description:`Array element ${r}.`,schema:void 0,value:e,parentPath:t,groupLabel:a})}),o=n}else if(i!==null||n?.properties){let e=n?.properties,r=i??{};o=Object.keys(e||r).map(n=>{let i=`${t}.${n}`,a=e?.[n],o=r[n];return{key:n,path:i,title:a?.title??n,description:a?.description??``,schema:a,value:o,parentPath:t}})}else if(r!=null&&typeof r!=`object`){let e=t.split(`.`).pop()??t;o=[{key:e,path:t,title:e,description:`Edit value (no schema).`,schema:void 0,value:r}]}else o=[];if(o.forEach(e=>{e.title===void 0&&(e.title=e.key)}),this.selectedPath!==t)return;let s=e.getCategories().find(e=>e.id===t);this.detailForPath=t,this.detailTitle=s?.label??n?.title??t,this.detailRows=o}selectPath(e){this.selectedPath=e,this.updateDetailForPath(e)}updated(e){super.updated?.(e),e.has(`selectedPath`)&&this.selectedPath!==this.detailForPath&&(this.selectedPath?this.updateDetailForPath(this.selectedPath):(this.detailForPath=null,this.detailRows=[],this.detailTitle=``))}setRowValue(e,t){this.setAtInMemory(e.path,t),this.refreshAfterEdit()}setRowValueFromJson(e,t){try{this.setRowValue(e,JSON.parse(t))}catch{this.refreshAfterEdit()}}renameKey(e,t,n){if(n.trim()===``||n===t)return;let r=this.getValueAtPath(e);if(!y.isRecord(r))return;let i=r[t],a={...r};delete a[t],a[n.trim()]=i,this.setAtInMemory(e,a),this.refreshAfterEdit()}deleteKey(e,t){let n=this.getValueAtPath(e);if(!y.isRecord(n))return;let r={...n};delete r[t],this.setAtInMemory(e,r),this.refreshAfterEdit()}async addKeyToGroup(e){let n=await t(`New key name:`,``);n?.trim()&&(this.setAtInMemory(`${e}.${n.trim()}`,null),this.refreshAfterEdit())}deleteTopLevelKey(e){if(!(e in this.settings))return;let t={...this.settings};delete t[e],this.settings=t,this.markDirty(!0),this.selectedPath===e&&(this.selectedPath=null,this.detailForPath=null,this.detailRows=[],this.detailTitle=``),this.buildCategoryTree(),this.selectedPath&&this.updateDetailForPath(this.selectedPath)}renderDetailControl(e){let t=e.schema,n=t?.type,r=t?.enum,i=e.value;if(r&&Array.isArray(r)&&r.length>0){let n=r.map(e=>String(e)),a=i==null?t?.default===void 0?n[0]:String(t.default):String(i);return u`
                <wa-select
                    value=${a}
                    @change=${t=>this.setRowValue(e,t.target.value)}
                    size="s">
                    ${n.map(e=>u`<wa-option value=${e}>${e}</wa-option>`)}
                </wa-select>
            `}if(n===`boolean`){let n=i===!0||i===void 0&&t?.default===!0;return u`
                <wa-switch
                    ?checked=${n}
                    @change=${t=>this.setRowValue(e,t.target.checked)}
                    size="s">
                </wa-switch>
            `}if(n===`number`){let n=typeof i==`number`?i:typeof t?.default==`number`?t.default:0;return u`
                <wa-number-input
                    .value=${String(n)}
                    @change=${t=>this.setRowValue(e,Number(t.target.value))}
                    size="s">
                </wa-number-input>
            `}if(this.isStringList(t))return this.renderStringList(e);let a=typeof i==`object`&&!!i;if(a&&!t&&y.isRecord(i))return this.renderObjectFields(e.path,i,0);if(a){let t=JSON.stringify(i,null,2);return u`
                <wa-textarea
                    .value=${t}
                    @blur=${t=>this.setRowValueFromJson(e,t.target.value)}
                    rows="3">
                </wa-textarea>
            `}return this.renderPrimitiveControl(e,i)}isStringList(e){return e?.type===`array`&&e.items?.type===`string`}stringList(e){let t=this.getValueAtPath(e.path);if(Array.isArray(t))return t.map(e=>typeof e==`string`?e:``);let n=e.schema?.default;return Array.isArray(n)?n.filter(e=>typeof e==`string`):[]}writeStringList(e,t,n){this.setAtInMemory(e.path,t),n?this.refreshAfterEdit():this.isDirty()||this.markDirty(!0)}renderStringList(e){let t=this.stringList(e);return u`
            <div class="string-list">
                ${t.map((t,n)=>u`
                    <div class="string-list-row">
                        <wa-input
                            .value=${t}
                            placeholder="wss://"
                            size="s"
                            @input=${t=>{let r=this.stringList(e).slice();r[n]=t.target.value,this.writeStringList(e,r,!1)}}>
                        </wa-input>
                        <docks-command
                            size="s"
                            icon="trash"
                            title="Remove"
                            .action=${()=>this.writeStringList(e,this.stringList(e).filter((e,t)=>t!==n),!0)}>
                        </docks-command>
                    </div>
                `)}
                <docks-command size="s" icon="plus" title="Add" .action=${()=>this.writeStringList(e,[...this.stringList(e),``],!0)}>Add</docks-command>
            </div>
        `}renderPrimitiveControl(e,t){return typeof t==`boolean`?u`
                <wa-switch
                    ?checked=${t}
                    @change=${t=>this.setRowValue(e,t.target.checked)}
                    size="s">
                </wa-switch>
            `:typeof t==`number`?u`
                <wa-number-input
                    .value=${String(t)}
                    @change=${t=>this.setRowValue(e,Number(t.target.value))}
                    size="s">
                </wa-number-input>
            `:u`
                <wa-input
                .value=${t==null?``:String(t)}
                @input=${t=>this.setRowValue(e,t.target.value)}
                size="s">
            </wa-input>
        `}renderObjectFields(e,t,n){if(n>=2){let n=JSON.stringify(t,null,2),r={key:``,path:e,title:``,description:``,value:t};return u`
                <wa-textarea
                    .value=${n}
                    @blur=${e=>this.setRowValueFromJson(r,e.target.value)}
                    rows="3">
                </wa-textarea>
            `}let r=Object.entries(t);return u`
            <div class="nested-object" >
                ${r.map(([t,r])=>{let i=`${e}.${t}`,a={key:t,path:i,title:t,description:``,value:r,parentPath:e},o=y.isRecord(r);return u`
                        <div class="nested-row">
                            <wa-input
                                .value=${t}
                                size="s"
                                style="width: 140px;"
                                @blur=${n=>{let r=n.target.value.trim();r&&r!==t&&this.renameKey(e,t,r)}}>
                            </wa-input>
                            <span class="nested-sep">:</span>
                            ${o?this.renderObjectFields(i,r,n+1):Array.isArray(r)?u`
                                        <wa-textarea
                                            .value=${JSON.stringify(r,null,2)}
                                            rows="2"
                                            style="min-width: 200px;"
                                            @blur=${e=>this.setRowValueFromJson(a,e.target.value)}>
                                        </wa-textarea>
                                    `:this.renderPrimitiveControl(a,r)}
                        </div>
                    `})}
            </div>
        `}renderDetailPanel(){if(!this.selectedPath)return u`
                <div class="detail-placeholder">
                    ${s(`docks settings`,{label:`Settings`})}
                    <p>Select a category from the tree</p>
                </div>
            `;if(this.detailForPath!==this.selectedPath)return u`
                <div class="detail-panel">
                    <div class="detail-heading-row">
                        <h2 class="detail-heading">${this.selectedPath}</h2>
                    </div>
                    <div class="detail-placeholder">
                        <p>Loading…</p>
                    </div>
                </div>
            `;let e=this.detailRows.filter(e=>{if(!this.searchQuery.trim())return!0;let t=this.searchQuery.toLowerCase();return e.title.toLowerCase().includes(t)||e.description.toLowerCase().includes(t)}),t=this.selectedPath?this.getValueAtPath(this.selectedPath):void 0,n=y.isRecord(t),r=this.selectedPath!==null&&!this.selectedPath.includes(`.`),i=n||r;return u`
            <div class="detail-panel">
                <div class="detail-heading-row">
                    <h2 class="detail-heading">${this.detailTitle}</h2>
                    ${i?u`
                        <docks-command size="s" icon="plus" title="Add setting" .action=${()=>this.addKeyToGroup(this.selectedPath)}>Add</docks-command>
                    `:``}
                    ${r?u`
                        <docks-command size="s" icon="trash" title="Delete category" .action=${()=>this.deleteTopLevelKey(this.selectedPath)}></docks-command>
                    `:``}
                </div>
                <wa-scroller class="detail-scroller" orientation="vertical">
                    ${e.length===0?u`
                        <div class="detail-empty">
                            ${this.detailRows.length===0?u`<p>No settings in this category. Add keys in the JSON file or register a JSON Schema for this path.</p>`:u`<p>No matching settings for the current search.</p>`}
                        </div>
                    `:m(e,e=>e.path,(t,n)=>{let r=n>0?e[n-1]:null,i=t.groupLabel&&r?.groupLabel!==t.groupLabel,a=!!t.groupLabel;return u`
                                    ${i?u`
                                        <div class="detail-group-header">
                                            <span>${t.groupLabel}</span>
                                            <docks-command size="s" icon="plus" title="Add setting" .action=${()=>this.addKeyToGroup(t.parentPath)}>Add</docks-command>
                                        </div>
                                    `:``}
                                    <div class="setting-row ${a?`setting-row-in-group`:``}">
                                        <div class="setting-meta">
                                            ${t.parentPath==null?u`<span class="setting-title">${t.title}</span>`:u`
                                                <wa-input
                                                    .value=${t.key}
                                                    size="s"
                                                    class="editable-key setting-control-key"
                                                    @blur=${e=>{let n=e.target.value.trim();n&&n!==t.key&&this.renameKey(t.parentPath,t.key,n)}}>
                                                </wa-input>
                                            `}
                                            ${t.description?u`<p class="setting-description">${t.description}</p>`:``}
                                        </div>
                                        <div class="setting-control">${this.renderDetailControl(t)}</div>
                                        ${t.parentPath==null?``:u`
                                            <docks-command size="s" icon="trash" title="Delete setting" .action=${()=>this.deleteKey(t.parentPath,t.key)}></docks-command>
                                        `}
                                    </div>
                                `})}
                </wa-scroller>
            </div>
        `}renderCategoryNode(e){let t=e.children.length>0,n=this.selectedPath===e.path;return u`
            <wa-tree-item ?expanded=${e.expanded}>
                <div
                    class="tree-node-content ${n?`selected`:``}"
                    @click=${()=>this.selectPath(e.path)}
                    role="button"
                    tabindex="0"
                    @keydown=${t=>t.key===`Enter`&&this.selectPath(e.path)}>
                    <span class="tree-node-label">${e.label}</span>
                </div>
                ${t?e.children.map(e=>this.renderCategoryNode(e)):``}
            </wa-tree-item>
        `}setAllExpanded(e){let t=this.treeRef.value;t&&t.querySelectorAll(`wa-tree-item`).forEach(t=>{t.expanded=e}),this.categoryTree=this.categoryTree.map(t=>this.setExpanded(t,e)),this.requestUpdate()}setExpanded(e,t){return{...e,expanded:t,children:e.children.map(e=>this.setExpanded(e,t))}}async addKey(){let e=await t(`Enter new top-level key name:`,``);e?.trim()&&(this.setAtInMemory(e.trim(),null),this.markDirty(!0),this.buildCategoryTree())}save(){e.setAll(this.settings).then(()=>{this.markDirty(!1)}).catch(e=>{console.error(`Failed to save settings:`,e)})}renderToolbar(){return u`
            <wa-input
                placeholder="Search settings"
                .value=${this.searchQuery}
                @input=${e=>{this.searchQuery=e.target.value,this.buildCategoryTree()}}
                size="s"
                class="toolbar-search">
            </wa-input>
            <docks-command size="s" icon="plus" title="Add Key" .action=${()=>this.addKey()}>Add Key</docks-command>
            <docks-command size="s" icon="chevron-down" title="Expand All" .action=${()=>this.setAllExpanded(!0)}>Expand All</docks-command>
            <docks-command size="s" icon="chevron-right" title="Collapse All" .action=${()=>this.setAllExpanded(!1)}>Collapse All</docks-command>
        `}renderContent(){return u`
            <div class="settings-editor-container">
                <wa-split-panel position="25" class="split-panel-fill">
                    <div slot="start" class="left-panel">
                        <wa-scroller class="tree-scroller" orientation="vertical">
                            ${this.categoryTree.length===0?u`
                                <div class="empty-state">
                                    ${s(`docks settings`,{label:`Settings`})}
                                    <p>No settings.</p>
                                </div>
                            `:u`
                                <wa-tree ${f(this.treeRef)}>
                                    ${this.categoryTree.map(e=>this.renderCategoryNode(e))}
                                </wa-tree>
                            `}
                        </wa-scroller>
                    </div>
                    <div slot="end" class="right-panel">
                        ${this.renderDetailPanel()}
                    </div>
                </wa-split-panel>
            </div>
        `}static{this.styles=_`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        .settings-editor-container {
            flex: 1;
            min-height: 0;
            display: flex;
            flex-direction: column;
        }

        .left-panel, .right-panel {
            display: flex;
            flex-direction: column;
            min-height: 0;
            overflow: hidden;
        }

        .tree-scroller, .detail-scroller {
            flex: 1;
            min-height: 0;
        }

        .tree-node-content {
            cursor: pointer;
            user-select: none;
        }

        .tree-node-content.selected {
            font-weight: 600;
        }

        .detail-placeholder {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            text-align: center;
            padding: 32px;
        }

        .detail-panel {
            display: flex;
            flex-direction: column;
            height: 100%;
            overflow: hidden;
        }

        .detail-heading-row {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 16px;
            padding: 0 16px;
        }

        .detail-heading {
            margin: 0;
            flex: 1;
        }

        .detail-scroller {
            padding: 0 16px 16px;
        }

        .detail-empty {
            padding: 24px 0;
        }

        .detail-group-header {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 12px;
            margin-bottom: 4px;
        }

        .detail-group-header:first-child {
            margin-top: 0;
        }

        .nested-row {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 6px;
        }

        .setting-row {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: flex-start;
            padding: 12px 0;
        }

        .setting-row-in-group {
            padding-left: 20px;
        }

        .setting-meta {
            flex: 0 0 auto;
            min-width: 140px;
        }

        .setting-title {
            font-weight: 600;
            display: block;
            margin-bottom: 4px;
        }

        .setting-control {
            flex: 1;
            min-width: 0;
            display: flex;
        }

        .setting-row command {
            flex-shrink: 0;
        }

        .setting-control wa-input,
        .setting-control wa-textarea,
        .setting-control wa-number-input,
        .setting-control wa-select {
            flex: 1;
            min-width: 0;
            width: 100%;
        }

        .setting-meta .setting-control-key {
            width: 160px;
        }

        .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 32px;
            text-align: center;
        }

        .nested-object {
            margin-left: 8px;
            padding-left: 8px;
            border-left: 2px solid var(--wa-color-neutral-85);
        }

        .string-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
            width: 100%;
        }

        .string-list-row {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .string-list-row wa-input {
            flex: 1;
            min-width: 0;
        }

        .toolbar-search {
            width: 200px;
            margin-right: 8px;
        }

        .split-panel-fill {
            height: 100%;
        }
    `}};i([g({attribute:!1})],b.prototype,`input`,void 0),i([d()],b.prototype,`settings`,void 0),i([d()],b.prototype,`categoryTree`,void 0),i([d()],b.prototype,`selectedPath`,void 0),i([d()],b.prototype,`detailRows`,void 0),i([d()],b.prototype,`detailTitle`,void 0),i([d()],b.prototype,`searchQuery`,void 0),b=y=i([v(`docks-settings-tree`)],b);var x=e=>{o.registerEditorInputHandler({editorId:`system.settings-tree`,label:`Settings`,ranking:1e3,canHandle:e=>e.key===`.system.settings`,handle:async e=>(e.component=t=>u`
                <docks-settings-tree id="${t}" .input=${e}></docks-settings-tree>
            `,e)}),c.registerHandler(`open_settings`,{ranking:100,execute:()=>{o.loadEditor({title:`Settings`,data:{},key:`.system.settings`,icon:`gear`,state:{}})}}),a.registerContribution(r,{command:`open_settings`,icon:`gear`,label:`Settings`})};export{x as default};