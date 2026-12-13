import{T as e,a as t,b as n,d as r,i,u as a,v as o,w as s}from"./canvas-bridge-canvas.js-c5nWQhiQ.js";import{I as c,J as l,Q as u,Z as d,d as f,g as p,mt as m,nt as h,st as g}from"./canvas-bridge-core.js-EQ2jq08V.js";var _,v=`catalog.root`,y=`No catalog entries yet. Install or enable extensions that contribute catalog items.`,b=class extends f{static{_=this}constructor(...e){super(...e),this.treeRef=i()}doBeforeUI(){this.rebuildTree(),this.contributionsSubscriptionToken=a(l,e=>{(e.target===`catalog.root`||e.target?.startsWith(`catalog.`))&&this.rebuildTree()})}doClose(){this.contributionsSubscriptionToken&&=(r(this.contributionsSubscriptionToken),void 0),super.doClose()}rebuildTree(){let e=h.getContributions(v);this.rootNodes=this.toTreeNodes(e),this.requestUpdate()}renderToolbar(){let e=d.get()instanceof _&&u.get()!==void 0;return s`
            <docks-command
                icon="file-arrow-down"
                title="Checkout"
                ?disabled=${!e}
                .action=${()=>this.runActionForSelection()}
            ></docks-command>
            <docks-command icon="arrows-rotate" title="Refresh Catalog" .action=${()=>this.refresh()}></docks-command>
            <docks-command icon="angles-down" slot="end" title="Expand All" .action=${()=>this.setAllExpanded(!0)}></docks-command>
            <docks-command icon="angles-up" slot="end" title="Collapse All" .action=${()=>this.setAllExpanded(!1)}></docks-command>
        `}toTreeNodes(e){return e.map(e=>{let t={data:e.state,icon:e.icon,label:e.label,leaf:!1};if(e.contributionId){let n=h.getContributions(e.contributionId);t.leaf=n.length===0,t.children=this.toTreeNodes(n)}return t})}wgetParamsFromCatalogData(e){if(!e?.url||e.openInNewTab)return null;let t={url:e.url};return typeof e.filename==`string`&&e.filename.trim()&&(t.filename=e.filename.trim()),t}openInNewTabFromCatalogData(e){return!e?.url||!e.openInNewTab?null:e.url}openCatalogUrl(e){window.open(e,`_blank`,`noopener,noreferrer`)}onItemDblClicked(e){let t=e.currentTarget,n=t?.model;if(!n)return;let r=this.openInNewTabFromCatalogData(n.data);if(r){this.openCatalogUrl(r);return}let i=this.wgetParamsFromCatalogData(n.data);i?this.executeCommand(`wget`,i):!n.leaf&&`expanded`in t&&(t.expanded=!t.expanded)}runActionForSelection(){let e=u.get(),t=e&&this.openInNewTabFromCatalogData(e);if(t){this.openCatalogUrl(t);return}let n=e&&this.wgetParamsFromCatalogData(e);n&&this.executeCommand(`wget`,n)}onSelectionChanged(e){let t=e.detail.selection[0].model;u.set(t.data)}renderContextMenu(){let e=d.get()instanceof _?u.get():void 0,t=e&&`url`in e&&e.url,n=e&&`openInNewTab`in e&&e.openInNewTab;return s`
            ${c({icon:`file-arrow-down`,label:n?`Open download`:`Checkout`,title:n?`Open download in browser`:`Checkout`,disabled:!t,action:()=>this.runActionForSelection()})}
        `}setAllExpanded(e){let t=this.treeRef.value;t&&t.querySelectorAll(`wa-tree-item`).forEach(t=>{t.expanded=e})}refresh(){this.rebuildTree()}createTreeItems(e,t=!1){if(!e)return s``;let n=!!(e.data&&`openInNewTab`in e.data&&e.data.openInNewTab);return s`
            <wa-tree-item
                @dblclick=${this.nobubble(this.onItemDblClicked)}
                .model=${e}
                ?expanded=${t}
            >
                <span class="catalog-tree-label">
                    ${g(e.icon)} ${e.label}
                    ${n?s`<span class="catalog-external-suffix" title="Opens in browser">${g(`arrow-up-right-from-square`)}</span>`:``}
                </span>
                ${e.children?.map(e=>this.createTreeItems(e))}
            </wa-tree-item>
        `}renderContent(){let e=(this.rootNodes?.length??0)>0;return s`
            <div class="catalog-root">
                ${e?s`
                          <wa-tree
                              ${t(this.treeRef)}
                              @wa-selection-change=${this.nobubble(this.onSelectionChanged)}
                              style="--indent-guide-width: 1px;"
                          >
                              ${this.rootNodes.map(e=>this.createTreeItems(e,!0))}
                          </wa-tree>
                      `:s`
                          <docks-no-content
                              message=${y}
                              icon="book"
                          ></docks-no-content>
                      `}
            </div>
        `}static{this.styles=e`
        :host {
            display: flex;
            flex-direction: column;
        }

        .catalog-root {
            height: 100%;
            min-height: 0;
            display: flex;
            flex-direction: column;
        }

        .catalog-root wa-tree {
            flex: 1;
            min-height: 0;
        }

        .catalog-tree-label {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
        }

        .catalog-external-suffix {
            opacity: 0.65;
            font-size: 0.85em;
        }
    `}};m([o()],b.prototype,`rootNodes`,void 0),b=_=m([n(`docks-catalog`)],b),h.registerContribution(p,{name:`catalog`,label:`Catalog`,icon:`book`,component:e=>s`<docks-catalog id="${e}"></docks-catalog>`});