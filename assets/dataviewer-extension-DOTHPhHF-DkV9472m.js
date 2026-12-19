import{i as e,t}from"./rolldown-runtime-9C0vUP4u.js";import{T as n,b as r,l as i,p as a,u as o,v as s,w as c,x as l,y as u}from"./canvas-bridge-canvas.js-c5nWQhiQ.js";import{A as d,_t as f,d as p,gt as m,m as h,mt as g,nt as _,r as v,ut as y,z as b}from"./canvas-bridge-core.js-4YzYyXPE.js";function x(){return crypto.randomUUID()}var S=`dataview/publish`,C=`dataview/added`,w;function T(e){return e==null?``:String(e)}function E(e,t){return e.length!==0&&e.every(e=>{let n=e[t];if(n==null)return!0;let r=Number(n);return Number.isFinite(r)})}function D(e,t,n){if(n){let n=Number(e),r=Number(t);return Number.isFinite(n)?Number.isFinite(r)?n-r:-1:+!!Number.isFinite(r)}return T(e).localeCompare(T(t),void 0,{numeric:!0})}var O=class extends l{static{w=this}constructor(...e){super(...e),this.data={columns:[],rows:[]},this.emptyMessage=`No data.`,this.sortColumnIndex=null,this.sortDirection=`asc`,this.filterQuery=``,this.pageSize=25,this.currentPage=0}static{this.PAGE_SIZE_OPTIONS=[10,25,50,100]}get columns(){return Array.isArray(this.data?.columns)?this.data.columns:[]}get rows(){return Array.isArray(this.data?.rows)?this.data.rows:[]}get filteredRows(){let e=this.filterQuery.trim().toLowerCase();return e?this.rows.filter(t=>t.some(t=>T(t).toLowerCase().includes(e))):this.rows}get sortedRows(){let e=this.filteredRows;if(this.sortColumnIndex==null||this.sortColumnIndex<0)return e;let t=this.sortColumnIndex,n=E(e,t),r=this.sortDirection===`asc`?1:-1;return[...e].sort((e,i)=>{let a=e[t],o=i[t];return r*D(a,o,n)})}get totalRows(){return this.sortedRows.length}get pageCount(){let e=this.totalRows;return e===0?1:Math.ceil(e/this.pageSize)}get pagedRows(){let e=this.sortedRows,t=this.clampedPage*this.pageSize;return e.slice(t,t+this.pageSize)}get clampedPage(){let e=this.pageCount;return e<=0?0:Math.min(this.currentPage,e-1)}goToPage(e){let t=Math.max(0,this.pageCount-1);this.currentPage=Math.max(0,Math.min(e,t)),this.requestUpdate()}onPageSizeChange(e){let t=e.target.value,n=parseInt(t,10);!Number.isFinite(n)||n<1||(this.pageSize=n,this.currentPage=0,this.requestUpdate())}onSort(e){this.sortColumnIndex===e?this.sortDirection=this.sortDirection===`asc`?`desc`:`asc`:(this.sortColumnIndex=e,this.sortDirection=`asc`),this.requestUpdate()}onFilterInput(e){this.filterQuery=e.target.value,this.requestUpdate()}clearFilter(){this.filterQuery=``,this.requestUpdate()}getSortAria(e){return this.sortColumnIndex===e?this.sortDirection===`asc`?`ascending`:`descending`:`none`}render(){let{columns:e}=this,t=this.totalRows,n=this.pagedRows,r=this.clampedPage,i=this.pageCount,a=t===0?0:r*this.pageSize+1,o=Math.min((r+1)*this.pageSize,t);return e.length===0&&t===0&&this.rows.length===0?c`<div class="table-empty">${this.emptyMessage}</div>`:c`
      <div class="table-toolbar">
        <wa-input
          class="filter-input"
          placeholder="Filter…"
          .value=${this.filterQuery}
          @input=${this.onFilterInput}
          @wa-clear=${this.clearFilter}
          with-clear
          size="s"
          aria-label="Filter rows"
        >
          <wa-icon slot="start" name="magnifying-glass" label="Filter"></wa-icon>
        </wa-input>
        <div class="paging-controls">
          <wa-select
            class="page-size-select"
            size="s"
            .value=${String(this.pageSize)}
            title="Rows per page"
            @change=${this.onPageSizeChange}
          >
            ${w.PAGE_SIZE_OPTIONS.map(e=>c`<wa-option value=${String(e)}>${e}</wa-option>`)}
          </wa-select>
          <span class="paging-summary" aria-live="polite">
            ${t===0?`0 rows`:`${a}–${o} of ${t}`}
          </span>
          <wa-button
            size="s"
            appearance="plain"
            title="Previous page"
            ?disabled=${i<=1||r<=0}
            @click=${()=>this.goToPage(r-1)}
          >
            <wa-icon name="chevron-left" label="Previous"></wa-icon>
          </wa-button>
          <wa-button
            size="s"
            appearance="plain"
            title="Next page"
            ?disabled=${i<=1||r>=i-1}
            @click=${()=>this.goToPage(r+1)}
          >
            <wa-icon name="chevron-right" label="Next"></wa-icon>
          </wa-button>
        </div>
      </div>
      <div class="table-wrap">
        <table class="result-table">
          <thead>
            <tr>
              ${e.map((e,t)=>c`
                  <th scope="col" role="columnheader" aria-sort=${this.getSortAria(t)}>
                    <button
                      type="button"
                      class="th-sort"
                      @click=${()=>this.onSort(t)}
                      title="Sort by ${e}"
                    >
                      <span class="th-label">${e}</span>
                      ${this.sortColumnIndex===t?c`<wa-icon
                            name=${this.sortDirection===`asc`?`arrow-up`:`arrow-down`}
                            label=${this.sortDirection}
                          ></wa-icon>`:c`<wa-icon name="arrows-up-down" label="Sort"></wa-icon>`}
                    </button>
                  </th>
                `)}
            </tr>
          </thead>
          <tbody>
            ${n.length===0?c`<tr><td colspan=${e.length} class="table-empty-cell">No matching rows.</td></tr>`:n.map(e=>c`
                    <tr>
                      ${e.map(e=>c`<td>${T(e)}</td>`)}
                    </tr>
                  `)}
          </tbody>
        </table>
      </div>
    `}static{this.styles=n`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
    }
    .table-empty {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .table-toolbar {
      flex: none;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.25rem 0;
      flex-wrap: wrap;
    }
    .filter-input {
      max-width: 280px;
    }
    .paging-controls {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-left: auto;
    }
    .page-size-select {
    }
    .paging-summary {
      font-size: 0.8125rem;
      color: var(--wa-color-text-quiet);
      min-width: 5rem;
    }
    .table-wrap {
      flex: 1;
      min-height: 0;
      overflow: auto;
      border: 1px solid var(--wa-color-neutral-border-quiet);
      border-radius: var(--wa-border-radius-medium, 0.25rem);
    }
    .result-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.875rem;
      color: var(--wa-color-text-normal);
    }
    .result-table th,
    .result-table td {
      padding: 0.5rem 0.75rem;
      text-align: left;
      border-bottom: 1px solid var(--wa-color-neutral-border-quiet);
    }
    .result-table th {
      position: sticky;
      top: 0;
      z-index: 1;
      background: var(--wa-color-surface-lowered);
      font-weight: 600;
      white-space: nowrap;
      color: var(--wa-color-text-normal);
      box-shadow: 0 1px 0 0 var(--wa-color-neutral-border-quiet);
    }
    .result-table tbody tr:nth-child(even) td {
      background: var(--wa-color-surface-default);
    }
    .result-table tbody tr:nth-child(odd) td {
      background: var(--wa-color-surface-lowered);
    }
    .result-table tbody tr:hover td {
      background: var(--wa-color-neutral-fill-normal);
    }
    .th-sort {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      width: 100%;
      padding: 0;
      border: none;
      background: none;
      font: inherit;
      cursor: pointer;
      color: inherit;
      text-align: left;
    }
    .th-sort:hover {
      opacity: 0.85;
    }
    .th-label {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .th-sort wa-icon {
      flex-shrink: 0;
      opacity: 0.7;
      font-size: 0.75em;
    }
    .table-empty-cell {
      color: var(--wa-color-text-quiet);
      font-style: italic;
      text-align: center;
    }
  `}};g([u({attribute:!1})],O.prototype,`data`,void 0),g([u({type:String})],O.prototype,`emptyMessage`,void 0),g([s()],O.prototype,`sortColumnIndex`,void 0),g([s()],O.prototype,`sortDirection`,void 0),g([s()],O.prototype,`filterQuery`,void 0),g([s()],O.prototype,`pageSize`,void 0),g([s()],O.prototype,`currentPage`,void 0),O=w=g([r(`docks-data-table`)],O);var k=e(t(((e,t,n)=>{var r;((n,i)=>{typeof r==`function`&&r.amd?r([],i):typeof t==`object`&&e!==void 0?t.exports=i():n.Papa=i()})(n,function e(){var t=typeof self<`u`?self:typeof window<`u`?window:t===void 0?{}:t,n=!t.document&&!!t.postMessage,r=t.IS_PAPA_WORKER||!1,i={},a=0,o={};function s(e){return e.charCodeAt(0)===65279?e.slice(1):e}function c(e){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine=``,this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(e){var t=y(e);t.chunkSize=parseInt(t.chunkSize),e.step||e.chunk||(t.chunkSize=null),this._handle=new p(t),(this._handle.streamer=this)._config=t}.call(this,e),this.parseChunk=function(e,n){var i=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<i){let t=this._config.newline;t||=(a=this._config.quoteChar||`"`,this._handle.guessLineEndings(e,a)),e=[...e.split(t).slice(i)].join(t)}this.isFirstChunk&&x(this._config.beforeFirstChunk)&&(a=this._config.beforeFirstChunk(e))!==void 0&&(e=a),this.isFirstChunk=!1,this._halted=!1;var i=this._partialLine+e,a=(this._partialLine=``,this._handle.parse(i,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(e=a.meta.cursor,i=(this._finished||(this._partialLine=i.substring(e-this._baseIndex),this._baseIndex=e),a&&a.data&&(this._rowCount+=a.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),r)t.postMessage({results:a,workerId:o.WORKER_ID,finished:i});else if(x(this._config.chunk)&&!n){if(this._config.chunk(a,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=a=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(a.data),this._completeResults.errors=this._completeResults.errors.concat(a.errors),this._completeResults.meta=a.meta),this._completed||!i||!x(this._config.complete)||a&&a.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),i||a&&a.meta.paused||this._nextChunk(),a}this._halted=!0},this._sendError=function(e){x(this._config.error)?this._config.error(e):r&&this._config.error&&t.postMessage({workerId:o.WORKER_ID,error:e,finished:!1})}}function l(e){var t;(e||={}).chunkSize||(e.chunkSize=o.RemoteChunkSize),c.call(this,e),this._nextChunk=n?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(e){this._input=e,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(t=new XMLHttpRequest,this._config.withCredentials&&(t.withCredentials=this._config.withCredentials),n||(t.onload=b(this._chunkLoaded,this),t.onerror=b(this._chunkError,this)),t.ontimeout=b(this._chunkTimeout,this),t.open(this._config.downloadRequestBody?`POST`:`GET`,this._input,!n),this._config.downloadTimeout&&!n&&(t.timeout=this._config.downloadTimeout),this._config.downloadRequestHeaders){var e,r=this._config.downloadRequestHeaders;for(e in r)t.setRequestHeader(e,r[e])}var i;this._config.chunkSize&&(i=this._start+this._config.chunkSize-1,t.setRequestHeader(`Range`,`bytes=`+this._start+`-`+i));try{t.send(this._config.downloadRequestBody)}catch(e){this._chunkError(e.message)}n&&t.status===0&&this._chunkError()}},this._chunkLoaded=function(){t.readyState===4&&(t.status<200||400<=t.status?this._chunkError():(this._start+=this._config.chunkSize||t.responseText.length,this._finished=!this._config.chunkSize||this._start>=(e=>(e=e.getResponseHeader(`Content-Range`))===null?-1:parseInt(e.substring(e.lastIndexOf(`/`)+1)))(t),this.parseChunk(t.responseText)))},this._chunkError=function(e){e=t.statusText||e,this._sendError(Error(e))},this._chunkTimeout=function(){this._chunkError(`Request timed out after `+this._config.downloadTimeout+`ms`)}}function u(e){(e||={}).chunkSize||(e.chunkSize=o.LocalChunkSize),c.call(this,e);var t,n,r=typeof FileReader<`u`;this.stream=function(e){this._input=e,n=e.slice||e.webkitSlice||e.mozSlice,r?((t=new FileReader).onload=b(this._chunkLoaded,this),t.onerror=b(this._chunkError,this)):t=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var e=this._input,i=(this._config.chunkSize&&(i=Math.min(this._start+this._config.chunkSize,this._input.size),e=n.call(e,this._start,i)),t.readAsText(e,this._config.encoding));r||this._chunkLoaded({target:{result:i}})},this._chunkLoaded=function(e){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(e.target.result)},this._chunkError=function(){this._sendError(t.error)}}function d(e){var t;c.call(this,e||={}),this.stream=function(e){return t=e,this._nextChunk()},this._nextChunk=function(){var e,n;if(!this._finished)return e=this._config.chunkSize,t=e?(n=t.substring(0,e),t.substring(e)):(n=t,``),this._finished=!t,this.parseChunk(n)}}function f(e){c.call(this,e||={});var t=[],n=!0,r=!1;this.pause=function(){c.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){c.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(e){this._input=e,this._input.on(`data`,this._streamData),this._input.on(`end`,this._streamEnd),this._input.on(`error`,this._streamError)},this._checkIsFinished=function(){r&&t.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),t.length?this.parseChunk(t.shift()):n=!0},this._streamData=b(function(e){try{t.push(typeof e==`string`?e:e.toString(this._config.encoding)),n&&(n=!1,this._checkIsFinished(),this.parseChunk(t.shift()))}catch(e){this._streamError(e)}},this),this._streamError=b(function(e){this._streamCleanUp(),this._sendError(e)},this),this._streamEnd=b(function(){this._streamCleanUp(),r=!0,this._streamData(``)},this),this._streamCleanUp=b(function(){this._input.removeListener(`data`,this._streamData),this._input.removeListener(`end`,this._streamEnd),this._input.removeListener(`error`,this._streamError)},this)}function p(e){var t,n,r,i,a=2**53,s=-a,c=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,l=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,u=this,d=0,f=0,p=!1,g=!1,_=[],v={data:[],errors:[],meta:{}};function b(t){return e.skipEmptyLines===`greedy`?t.join(``).trim()===``:t.length===1&&t[0].length===0}function S(){if(v&&r&&(w(`Delimiter`,`UndetectableDelimiter`,`Unable to auto-detect delimiting character; defaulted to '`+o.DefaultDelimiter+`'`),r=!1),e.skipEmptyLines&&(v.data=v.data.filter(function(e){return!b(e)})),C()){if(v){if(Array.isArray(v.data[0])){for(var t=0;C()&&t<v.data.length;t++)v.data[t].forEach(e);v.data.splice(0,1)}else v.data.forEach(e)}function e(e){_.push(e)}}function n(t,n){for(var r=e.header?{}:[],i=0;i<t.length;i++){var o=i,u=t[i],u=((t,n)=>(t=>(e.dynamicTypingFunction&&e.dynamicTyping[t]===void 0&&(e.dynamicTyping[t]=e.dynamicTypingFunction(t)),!0===(e.dynamicTyping[t]||e.dynamicTyping)))(t)?n===`true`||n===`TRUE`||n!==`false`&&n!==`FALSE`&&((e=>{if(c.test(e)&&(e=parseFloat(e),s<e&&e<a))return 1})(n)?parseFloat(n):l.test(n)?new Date(n):n===``?null:n):n)(o=e.header?i>=_.length?`__parsed_extra`:_[i]:o,u=e.transform?e.transform(u,o):u);o===`__parsed_extra`?(r[o]=r[o]||[],r[o].push(u)):r[o]=u}return e.header&&(i>_.length?w(`FieldMismatch`,`TooManyFields`,`Too many fields: expected `+_.length+` fields but parsed `+i,f+n):i<_.length&&w(`FieldMismatch`,`TooFewFields`,`Too few fields: expected `+_.length+` fields but parsed `+i,f+n)),r}var i;v&&(e.header||e.dynamicTyping||e.transform)&&(i=1,!v.data.length||Array.isArray(v.data[0])?(v.data=v.data.map(n),i=v.data.length):v.data=n(v.data,0),e.header&&v.meta&&(v.meta.fields=_),f+=i)}function C(){return e.header&&_.length===0}function w(e,t,n,r){e={type:e,code:t,message:n},r!==void 0&&(e.row=r),v.errors.push(e)}x(e.step)&&(i=e.step,e.step=function(t){v=t,C()?S():(S(),v.data.length!==0&&(d+=t.data.length,e.preview&&d>e.preview?n.abort():(v.data=v.data[0],i(v,u))))}),this.parse=function(i,a,s){var c=e.quoteChar||`"`,c=(e.newline||=this.guessLineEndings(i,c),r=!1,e.delimiter?x(e.delimiter)&&(e.delimiter=e.delimiter(i),v.meta.delimiter=e.delimiter):((c=((t,n,r,i,a)=>{var s,c,l,u;a||=[`,`,`	`,`|`,`;`,o.RECORD_SEP,o.UNIT_SEP];for(var d=0;d<a.length;d++){for(var f,p=a[d],m=0,g=0,_=0,v=(l=void 0,new h({comments:i,delimiter:p,newline:n,preview:10}).parse(t)),y=0;y<v.data.length;y++)r&&b(v.data[y])?_++:(f=v.data[y].length,g+=f,l===void 0?l=f:0<f&&(m+=Math.abs(f-l),l=f));0<v.data.length&&(g/=v.data.length-_),1.99<g&&(c===void 0||m<c||m===c&&u<g)&&(c=m,s=p,u=g)}return{successful:!!(e.delimiter=s),bestDelimiter:s}})(i,e.newline,e.skipEmptyLines,e.comments,e.delimitersToGuess)).successful?e.delimiter=c.bestDelimiter:(r=!0,e.delimiter=o.DefaultDelimiter),v.meta.delimiter=e.delimiter),y(e));return c.header=C(),e.preview&&e.header&&c.preview++,t=i,n=new h(c),v=n.parse(t,a,s),S(),p?{meta:{paused:!0}}:v||{meta:{paused:!1}}},this.paused=function(){return p},this.pause=function(){p=!0,n.abort(),t=x(e.chunk)?``:t.substring(n.getCharIndex())},this.resume=function(){u.streamer._halted?(p=!1,u.streamer.parseChunk(t,!0)):setTimeout(u.resume,3)},this.aborted=function(){return g},this.abort=function(){g=!0,n.abort(),v.meta.aborted=!0,x(e.complete)&&e.complete(v),t=``},this.guessLineEndings=function(e,t){e=e.substring(0,1048576);var t=RegExp(m(t)+`([^]*?)`+m(t),`gm`),n=(e=e.replace(t,``)).split(`\r`),t=e.split(`
`),e=1<t.length&&t[0].length<n[0].length;if(n.length===1||e)return`
`;for(var r=0,i=0;i<n.length;i++)n[i][0]===`
`&&r++;return r>=n.length/2?`\r
`:`\r`}}function m(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function h(e){var t=(e||={}).delimiter,n=e.newline,r=e.comments,i=e.step,a=e.preview,c=e.fastMode,l=null,u=!1,d=e.quoteChar==null?`"`:e.quoteChar,f=d;if(e.escapeChar!==void 0&&(f=e.escapeChar),(typeof t!=`string`||-1<o.BAD_DELIMITERS.indexOf(t))&&(t=`,`),r===t)throw Error(`Comment character same as delimiter`);!0===r?r=`#`:(typeof r!=`string`||-1<o.BAD_DELIMITERS.indexOf(r))&&(r=!1),n!==`
`&&n!==`\r`&&n!==`\r
`&&(n=`
`);var p=0,h=!1;this.parse=function(o,g,_){if(typeof o!=`string`)throw Error(`Input must be a string`);var v=o.length,y=t.length,b=n.length,S=r.length,C=x(i),w=[],T=[],E=[],D=p=0;if(!o)return z();if(c||!1!==c&&o.indexOf(d)===-1){for(var O=o.split(n),k=0;k<O.length;k++){if(E=O[k],p+=E.length,k!==O.length-1)p+=n.length;else if(_)return z();if(!r||E.substring(0,S)!==r){if(C){if(w=[],F(E.split(t)),B(),h)return z()}else F(E.split(t));if(a&&a<=k)return w=w.slice(0,a),z(!0)}}return z()}for(var A=o.indexOf(t,p),j=o.indexOf(n,p),M=new RegExp(m(f)+m(d),`g`),N=o.indexOf(d,p);;)if(o[p]===d)for(N=p,p++;;){if((N=o.indexOf(d,N+1))===-1)return _||T.push({type:`Quotes`,code:`MissingQuotes`,message:`Quoted field unterminated`,row:w.length,index:p}),L();if(N===v-1)return L(o.substring(p,N).replace(M,d));if(d===f&&o[N+1]===f)N++;else if(d===f||N===0||o[N-1]!==f){A!==-1&&A<N+1&&(A=o.indexOf(t,N+1));var P=I((j=j!==-1&&j<N+1?o.indexOf(n,N+1):j)===-1?A:Math.min(A,j));if(o.substr(N+1+P,y)===t){E.push(o.substring(p,N).replace(M,d)),o[p=N+1+P+y]!==d&&(N=o.indexOf(d,p)),A!==-1&&A<p&&(A=o.indexOf(t,p)),j!==-1&&j<p&&(j=o.indexOf(n,p));break}if(P=I(j),o.substring(N+1+P,N+1+P+b)===n){if(E.push(o.substring(p,N).replace(M,d)),R(N+1+P+b),A!==-1&&A<p&&(A=o.indexOf(t,p)),N=o.indexOf(d,p),C&&(B(),h))return z();if(a&&w.length>=a)return z(!0);break}T.push({type:`Quotes`,code:`InvalidQuotes`,message:`Trailing quote on quoted field is malformed`,row:w.length,index:p}),N++}}else if(r&&E.length===0&&o.substring(p,p+S)===r){if(j===-1)return z();p=j+b,j=o.indexOf(n,p),A!==-1&&A<p&&(A=o.indexOf(t,p))}else if(A!==-1&&(A<j||j===-1))E.push(o.substring(p,A)),p=A+y,A=o.indexOf(t,p);else{if(j===-1)break;if(E.push(o.substring(p,j)),R(j+b),C&&(B(),h))return z();if(a&&w.length>=a)return z(!0)}return L();function F(e){w.push(e),D=p}function I(e){var t=0;return t=e!==-1&&(e=o.substring(N+1,e))&&e.trim()===``?e.length:t}function L(e){return _||(e===void 0&&(e=o.substring(p)),E.push(e),p=v,F(E),C&&B()),z()}function R(e){p=e,F(E),E=[],j=o.indexOf(n,p)}function z(r){if(e.header&&!g&&w.length&&!u){var i=w[0],a=Object.create(null),o=new Set(i);let t=!1;for(let n=0;n<i.length;n++){let r=s(i[n]);if(a[r=x(e.transformHeader)?e.transformHeader(r,n):r]){let e,s=a[r];for(;e=r+`_`+s,s++,o.has(e););o.add(e),i[n]=e,a[r]++,t=!0,(l=l===null?{}:l)[e]=r}else a[r]=1,i[n]=r;o.add(r)}t&&console.warn(`Duplicate headers found and renamed.`),u=!0}return{data:w,errors:T,meta:{delimiter:t,linebreak:n,aborted:h,truncated:!!r,cursor:D+(g||0),renamedHeaders:l}}}function B(){i(z()),w=[],T=[]}},this.abort=function(){h=!0},this.getCharIndex=function(){return p}}function g(e){var t=e.data,n=i[t.workerId],r=!1;if(t.error)n.userError(t.error,t.file);else if(t.results&&t.results.data){var a={abort:function(){r=!0,_(t.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:v,resume:v};if(x(n.userStep)){for(var o=0;o<t.results.data.length&&(n.userStep({data:t.results.data[o],errors:t.results.errors,meta:t.results.meta},a),!r);o++);delete t.results}else x(n.userChunk)&&(n.userChunk(t.results,a,t.file),delete t.results)}t.finished&&!r&&_(t.workerId,t.results)}function _(e,t){var n=i[e];x(n.userComplete)&&n.userComplete(t),n.terminate(),delete i[e]}function v(){throw Error(`Not implemented.`)}function y(e){if(typeof e!=`object`||!e)return e;var t,n=Array.isArray(e)?[]:{};for(t in e)n[t]=y(e[t]);return n}function b(e,t){return function(){e.apply(t,arguments)}}function x(e){return typeof e==`function`}return o.parse=function(n,r){var c=(r||={}).dynamicTyping||!1;if(x(c)&&(r.dynamicTypingFunction=c,c={}),r.dynamicTyping=c,r.transform=!!x(r.transform)&&r.transform,r.downloadTimeout!==void 0){var c=parseInt(r.downloadTimeout);if(isNaN(c))throw Error(`Config downloadTimeout value (`+r.downloadTimeout+`) not parsable by parseInt(val).`);r.downloadTimeout=c}if(!r.worker||!o.WORKERS_SUPPORTED)return c=null,o.NODE_STREAM_INPUT,typeof n==`string`?(n=s(n),c=new(r.download?l:d)(r)):!0===n.readable&&x(n.read)&&x(n.on)?c=new f(r):(t.File&&n instanceof File||n instanceof Object)&&(c=new u(r)),c.stream(n);(c=(()=>{var n;return!!o.WORKERS_SUPPORTED&&(n=(()=>{var n=t.URL||t.webkitURL||null,r=e.toString();return o.BLOB_URL||=n.createObjectURL(new Blob([`var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; `,`(`,r,`)();`],{type:`text/javascript`}))})(),(n=new t.Worker(n)).onmessage=g,n.id=a++,i[n.id]=n)})()).userStep=r.step,c.userChunk=r.chunk,c.userComplete=r.complete,c.userError=r.error,r.step=x(r.step),r.chunk=x(r.chunk),r.complete=x(r.complete),r.error=x(r.error),delete r.worker,c.postMessage({input:n,config:r,workerId:c.id})},o.unparse=function(e,t){var n=!1,r=!0,i=`,`,a=`\r
`,s=`"`,c=s+s,l=!1,u=null,d=!1,f=((()=>{if(typeof t==`object`){if(typeof t.delimiter!=`string`||o.BAD_DELIMITERS.filter(function(e){return t.delimiter.indexOf(e)!==-1}).length||(i=t.delimiter),typeof t.quotes!=`boolean`&&typeof t.quotes!=`function`&&!Array.isArray(t.quotes)||(n=t.quotes),typeof t.skipEmptyLines!=`boolean`&&typeof t.skipEmptyLines!=`string`||(l=t.skipEmptyLines),typeof t.newline==`string`&&(a=t.newline),typeof t.quoteChar==`string`&&(s=t.quoteChar,c=s+s),typeof t.header==`boolean`&&(r=t.header),Array.isArray(t.columns)){if(t.columns.length===0)throw Error(`Option columns is empty`);u=t.columns}t.escapeChar!==void 0&&(c=t.escapeChar+s),t.escapeFormulae instanceof RegExp?d=t.escapeFormulae:typeof t.escapeFormulae==`boolean`&&t.escapeFormulae&&(d=/^[=+\-@\t\r].*$/)}})(),new RegExp(m(s),`g`));if(typeof e==`string`&&(e=JSON.parse(e)),Array.isArray(e)){if(!e.length)return p(u,e,l);if(Array.isArray(e[0]))return p(null,e,l);if(typeof e[0]==`object`)return p(u||Object.keys(e[0]),e,l)}else if(typeof e==`object`)return typeof e.data==`string`&&(e.data=JSON.parse(e.data)),Array.isArray(e.data)&&(e.fields||(e.fields=e.meta&&e.meta.fields||u),e.fields||(e.fields=Array.isArray(e.data[0])?e.fields:typeof e.data[0]==`object`?Object.keys(e.data[0]):[]),Array.isArray(e.data[0])||typeof e.data[0]==`object`||(e.data=[e.data])),p(e.fields||[],e.data||[],l);throw Error(`Unable to serialize unrecognized input`);function p(e,t,n){var o=``,s=(typeof e==`string`&&(e=JSON.parse(e)),typeof t==`string`&&(t=JSON.parse(t)),Array.isArray(e)&&0<e.length),c=!Array.isArray(t[0]);if(s&&r){for(var l=0;l<e.length;l++)0<l&&(o+=i),o+=h(e[l],l);0<t.length&&(o+=a)}for(var u=0;u<t.length;u++){var d=(s?e:t[u]).length,f=!1,p=s?Object.keys(t[u]).length===0:t[u].length===0;if(n&&!s&&(f=n===`greedy`?t[u].join(``).trim()===``:t[u].length===1&&(t[u][0]==null||t[u][0].length===0)),n===`greedy`&&s){for(var m=[],g=0;g<d;g++){var _=c?e[g]:g;m.push(t[u][_])}f=m.join(``).trim()===``}if(!f){for(var v=0;v<d;v++){0<v&&!p&&(o+=i);var y=s&&c?e[v]:v;o+=h(t[u][y],v)}u<t.length-1&&(!n||0<d&&!p)&&(o+=a)}}return o}function h(e,t){var r,a,l;return e==null?``:e.constructor===Date?isNaN(e.getTime())?``:e.toISOString():(l=!1,r=e.toString(),d&&typeof e!=`number`&&typeof e!=`bigint`&&typeof e!=`boolean`&&d.test(r)&&(e=r=`'`+r,l=!0),a=r.replace(f,c),(l=l||!0===n||typeof n==`function`&&n(e,t)||Array.isArray(n)&&n[t]||((e,t)=>{for(var n=0;n<t.length;n++)if(-1<e.indexOf(t[n]))return!0;return!1})(a,o.BAD_DELIMITERS)||-1<a.indexOf(i)||-1<r.indexOf(s)||a.charAt(0)===` `||a.charAt(a.length-1)===` `)?s+a+s:a)}},o.RECORD_SEP=``,o.UNIT_SEP=``,o.BYTE_ORDER_MARK=`﻿`,o.BAD_DELIMITERS=[`\r`,`
`,`"`,o.BYTE_ORDER_MARK],o.WORKERS_SUPPORTED=!n&&!!t.Worker,o.NODE_STREAM_INPUT=1,o.LocalChunkSize=0xa00000,o.RemoteChunkSize=5242880,o.DefaultDelimiter=`,`,o.Parser=h,o.ParserHandle=p,o.NetworkStreamer=l,o.FileStreamer=u,o.StringStreamer=d,o.ReadableStreamStreamer=f,r&&(t.onmessage=function(e){e=e.data,o.WORKER_ID===void 0&&e&&(o.WORKER_ID=e.workerId),typeof e.input==`string`?t.postMessage({workerId:o.WORKER_ID,results:o.parse(e.input,e.config),finished:!0}):(t.File&&e.input instanceof File||e.input instanceof Object)&&(e=o.parse(e.input,e.config))&&t.postMessage({workerId:o.WORKER_ID,results:e,finished:!0})}),(l.prototype=Object.create(c.prototype)).constructor=l,(u.prototype=Object.create(c.prototype)).constructor=u,(d.prototype=Object.create(d.prototype)).constructor=d,(f.prototype=Object.create(c.prototype)).constructor=f,o})}))(),1),A=`dataview/`,j=`dataview/index`,M=new class{init(){this.subscriptionToken===void 0&&(this.subscriptionToken=o(S,e=>{this.handlePublish(e)}))}async handlePublish(e){let t=x(),n=Date.now(),r={id:e.id??t,title:e.title,data:e.data,source:e.source,createdAt:n};await m.persistObject(A+t,r);let a=await m.getObject(j),o=Array.isArray(a)?a:[];o.push({storageKey:t,title:e.title,source:e.source,createdAt:n}),await m.persistObject(j,o),i(C,{storageKey:t,title:e.title,createdAt:n})}async listViews(){let e=await m.getObject(j);return!Array.isArray(e)||e.length===0?[]:typeof e[0]==`string`?e.map(e=>({storageKey:e,title:e,createdAt:0})):[...e].sort((e,t)=>e.createdAt-t.createdAt)}async getView(e){return await m.getObject(A+e)??null}async deleteView(e){let t=await m.getObject(j),n=Array.isArray(t)?t.filter(t=>t.storageKey!==e):[];await m.persistObject(j,n),await m.persistObject(A+e,null)}async clearAllViews(){let e=await m.getObject(j),t=Array.isArray(e)?e:[];await Promise.all(t.map(e=>m.persistObject(A+e.storageKey,null))),await m.persistObject(j,[])}},N=class extends p{constructor(...e){super(...e),this.dataview=null,this.persistedList=[],this.selectedStorageKey=``,this.selectedView=null,this.loadingList=!0,this.autoActivateTab=!0}get displayed(){return this.selectedView??this.dataview}get hasData(){let e=this.displayed;if(!e)return!1;let{columns:t,rows:n}=e.data;return Array.isArray(t)&&Array.isArray(n)&&(t.length>0||n.length>0)}toCsv(e){let{columns:t,rows:n}=e.data,r=e=>{if(e==null)return``;let t=String(e);return/[",\n]/.test(t)?`"${t.replace(/"/g,`""`)}"`:t},i=t.map(r).join(`,`),a=n.map(e=>e.map(r).join(`,`)).join(`
`);return a?`${i}\n${a}`:i}async onExportCsv(){let e=this.displayed;if(e&&this.hasData)try{let t=this.toCsv(e),n=e.title?.trim()||`dataview`,r=new Date().toISOString().replace(/[:.]/g,`-`),i=`${n.replace(/[^a-zA-Z0-9-_]+/g,`_`)}-${r}.csv`,a=await d(`directory`);if(!a)return;await this.executeCommand(`touch`,{path:`${a}/${i}`,contents:t})}catch(e){y(e instanceof Error?e.message:String(e))}}async doInitUI(){let e=await this.getDialogSetting();e&&typeof e.autoActivateTab==`boolean`&&(this.autoActivateTab=e.autoActivateTab),this.subscribe(C,async()=>{await this.refreshPersistedList(!0),this.autoActivateTab&&this.activateContainingTab()}),await this.refreshPersistedList(!1)}async refreshPersistedList(e){this.loadingList=!0,this.requestUpdate();try{if(this.persistedList=await M.listViews(),e&&this.persistedList.length>0){let e=this.persistedList[this.persistedList.length-1];this.selectedStorageKey=e.storageKey,this.selectedView=await M.getView(e.storageKey)}else this.selectedView=this.selectedStorageKey?await M.getView(this.selectedStorageKey):null}catch(e){y(e instanceof Error?e.message:String(e)),this.persistedList=[],this.selectedView=null}finally{this.loadingList=!1,this.requestUpdate()}}async selectStorageKey(e){if(this.selectedStorageKey=e,!e)this.selectedView=null,this.requestUpdate();else{try{this.selectedView=await M.getView(e)}catch(e){y(e instanceof Error?e.message:String(e)),this.selectedView=null}this.requestUpdate()}}async onAutoActivateChange(e){let t=e.target.checked;this.autoActivateTab=t;let n=await this.getDialogSetting()??{};await this.setDialogSetting({...n,autoActivateTab:t})}async onHistorySelect(e){let t=e.detail?.item?.value??``;t&&t!==`__stats__`&&await this.selectStorageKey(t)}async onDeleteView(e,t){e.stopPropagation(),e.preventDefault();try{await M.deleteView(t),this.selectedStorageKey===t&&(this.selectedStorageKey=``,this.selectedView=null),await this.refreshPersistedList(!0)}catch(e){y(e instanceof Error?e.message:String(e))}}async onClearHistory(){try{await M.clearAllViews(),this.selectedStorageKey=``,this.selectedView=null,await this.refreshPersistedList(!1)}catch(e){y(e instanceof Error?e.message:String(e))}}renderToolbar(){let e=this.selectedView??this.dataview,t=this.persistedList.find(e=>e.storageKey===this.selectedStorageKey),n=t?.title??e?.title??(this.persistedList.length>0?`Latest data view`:`No data`),r=t?.createdAt??e?.createdAt?new Date(t?.createdAt??e?.createdAt).toLocaleString():null,i=e?.source??null,o=i?`${n} · ${i}`:n,s=r?`${o} (${r})`:o;return c`
        <wa-dropdown
          placement="bottom-start"
          distance="4"
          size="s"
          hoist
          @wa-select=${e=>this.onHistorySelect(e)}
        >
          <wa-button
            slot="trigger"
            appearance="plain"
            size="s"
            with-caret
            title="Data view history"
          >
            <wa-icon name="clock-rotate-left" label="History"></wa-icon>
          </wa-button>

          <wa-dropdown-item value="__stats__">
            ${this.persistedList.length} data view${this.persistedList.length===1?``:`s`}
            ${this.persistedList.length>0?c`
                  <wa-button
                    slot="details"
                    appearance="plain"
                    size="s"
                    title="Clear history"
                    @click=${()=>this.onClearHistory()}
                  >
                    <wa-icon name="trash" label="Clear history"></wa-icon>
                  </wa-button>
                `:null}
          </wa-dropdown-item>

          ${this.persistedList.map(e=>c`
              <wa-dropdown-item value=${e.storageKey}>
                ${e.source?`${e.title} · ${e.source}`:e.title}
                ${e.createdAt?c`<span style="opacity: 0.7; margin-left: 0.5rem; font-size: 0.75em;">
                      (${new Date(e.createdAt).toLocaleString()})
                    </span>`:null}
                <wa-button
                  slot="details"
                  appearance="plain"
                  size="s"
                  title="Delete data view"
                  @click=${t=>this.onDeleteView(t,e.storageKey)}
                >
                  <wa-icon name="trash" label="Delete"></wa-icon>
                </wa-button>
              </wa-dropdown-item>
            `)}

        </wa-dropdown>

        <wa-divider orientation="vertical"></wa-divider>

        <wa-button
          size="s"
          appearance="plain"
          title="Export current data view to CSV"
          ?disabled=${!this.hasData}
          @click=${()=>this.onExportCsv()}
        >
          <wa-icon name="file-csv" label="Export CSV"></wa-icon>
        </wa-button>

        <wa-switch
          ?checked=${this.autoActivateTab}
          size="s"
          title="Switch to this tab when new results arrive"
          @change=${e=>this.onAutoActivateChange(e)}
          style="margin-top: 0.5rem;"
        >
          Auto-show
        </wa-switch>

        ${a(e,()=>c`<wa-divider orientation="vertical"></wa-divider><span>${s}</span>`)}
    `}renderTable(e){return this.hasData?c`<docks-data-table .data=${e.data}></docks-data-table>`:c`<div class="result-empty">No data.</div>`}renderContent(){let e=this.displayed;return e==null?c`<div class="result-empty">No data.</div>`:this.renderTable(e)}static{this.styles=n`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .result-empty {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
  `}};g([u({attribute:!1})],N.prototype,`dataview`,void 0),g([s()],N.prototype,`persistedList`,void 0),g([s()],N.prototype,`selectedStorageKey`,void 0),g([s()],N.prototype,`selectedView`,void 0),g([s()],N.prototype,`loadingList`,void 0),g([s()],N.prototype,`autoActivateTab`,void 0),N=g([r(`docks-dataview`)],N);function P(e){let t=k.default.parse(e,{header:!0,skipEmptyLines:!0}),n=t.meta.fields??[];return{columns:n,rows:t.data.map(e=>n.map(t=>e[t]))}}M.init(),f.put(`dataviewerService`,M),_.registerContribution(h,{name:`view.dataviewer`,label:`Data Views`,icon:`table`,component:e=>c`<docks-dataview id="${e}"></docks-dataview>`}),v.registerEditorInputHandler({editorId:`system.dataviewer-table`,label:`Table`,icon:`table`,ranking:800,canHandle:e=>{if(!(e instanceof b))return!1;let t=e.getName().toLowerCase();return t.endsWith(`.csv`)||t.endsWith(`.tsv`)},handle:async e=>{e.getName();let{columns:t,rows:n}=P(await e.getContents()??``),r={columns:t,rows:n};return{title:e.getWorkspacePath(),data:r,key:e.getWorkspacePath(),icon:`table`,state:{},component:()=>c`<docks-data-table .data=${r}></docks-data-table>`}}});function F(){}export{F as default};