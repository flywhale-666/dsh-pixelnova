window.__ModuleLoader__.load({id:'dsh-pixelnova',factory(require){
 const R=require('react'), {createElement:h,useState:state,useRef:ref,useEffect:effect,useLayoutEffect:layout}=R
 const labels={title:'图片预览|Image preview',edit:'编辑|Edit',save:'保存选取|Save selection',copy:'复制|Copy',download:'下载|Download',remove:'删除|Remove',close:'关闭|Close',fit:'适应窗口|Fit',full:'全屏|Expand',exit:'退出全屏|Restore',pan:'移动|Pan',crop:'裁剪|Crop',all:'选取整图|Select all',pen:'画笔|Brush',erase:'橡皮|Eraser',rect:'矩形|Box',fill:'实心矩形|Filled box',oval:'椭圆|Ellipse',solid:'实心椭圆|Filled ellipse',arrow:'箭头|Arrow',text:'文字|Text',pixel:'马赛克|Pixelate',size:'粗细|Size',color:'颜色|Color',opacity:'不透明度|Opacity',undo:'撤销|Undo',redo:'重做|Redo',clear:'清空标注|Clear marks',edge:'输出长边|Long edge',cancel:'取消编辑|Cancel edit',copied:'已复制图片|Image copied',err:'操作失败，请尝试下载图片或减小输出尺寸|Action failed. Try downloading or reducing output size.',waiting:'正在保存…|Saving…',failed:'未完成替换，已保留原图。请检查附件数量、大小或上传状态。|Original kept. Check attachment limits and upload status.',discard:'放弃本次编辑？|Discard edits?',del:'从当前草稿移除这张图片？|Remove this image from the draft?',yes:'确认|Confirm',no:'取消|Cancel',hint:'滚轮缩放 · 拖动查看 · 双击全屏|Scroll to zoom · Drag to pan · Double-click to expand',draw:'左键绘制 · 右键擦除 · 拖动四角裁剪|Draw · Right-click to erase · Drag corners to crop',retry:'重试|Retry',drop:'松开添加附件|Drop to attach',loading:'正在加载…|Loading…',zoom:'缩放|Zoom',limit:'图片过大，请使用较小的图片|Image too large. Use a smaller image.',saveHint:'替换草稿原图，新图排在末尾|Replace draft image and append result at end',type:'先输入文字，再单击图片|Enter text, then click the image',select:'拖动框选 · 拖动四角调整|Drag to select · Resize at corners'}
 const css=`.psi,.psrail{--ac:var(--dsw-alias-brand-primary,Highlight);--line:color-mix(in srgb,currentColor 15%,transparent);--hover:var(--dsw-alias-interactive-bg-hover);font:inherit;font-size:13px;line-height:1.4;pointer-events:auto}
 .psrail{display:flex;gap:10px;overflow:auto;padding:6px 12px;min-width:0}.psrail>div{position:relative;flex:none}.psrail button,.psi button,.psi input{color:inherit;font:inherit;border:1px solid var(--line);border-radius:9px;background:transparent;padding:6px 10px;cursor:pointer;white-space:nowrap}.psrail .pic{display:block;padding:0;overflow:hidden;cursor:zoom-in}.psrail img{width:64px;height:64px;object-fit:cover;display:block}.psrail .x{position:absolute;right:-5px;top:-5px;border-radius:50%;padding:0;width:21px;height:21px;background:Canvas;color:CanvasText}.psrail small{display:block;max-width:190px;white-space:normal}.psrail .retry{color:var(--dsw-alias-state-error-primary)}
 dialog.psi{margin:auto;position:fixed;inset:0;padding:0;max-width:none;max-height:none;width:95vw;height:94dvh;border:1px solid var(--line);border-radius:18px;color:CanvasText;background:Canvas;overflow:hidden;box-sizing:border-box;-webkit-app-region:no-drag}.psi[open]{display:flex;flex-direction:column}.psi.big{width:100vw;height:100dvh;border-radius:0}.psi::backdrop{background:rgb(10 15 30 / .52)}.psi .bar{display:flex;align-items:center;gap:7px;padding:10px 14px;flex-wrap:wrap;border-bottom:1px solid var(--line);max-height:30vh;overflow:auto}.psi strong{font-size:15px;margin-right:6px}.psi button:hover,.psrail button:hover{background:var(--hover)}.psi button.on,.psi button.on:hover{color:white;background:var(--ac);border-color:transparent}.psi button:disabled{opacity:.45;cursor:default}.psi .danger{color:var(--dsw-alias-state-error-primary)}.psi input{width:85px;padding:4px;accent-color:var(--ac);cursor:auto}.psi input[type=color]{width:36px;height:30px;padding:2px}.psi .dot{border-radius:50%;width:22px;height:22px;padding:0}.psi .stage{flex:1;position:relative;min-height:0;overflow:hidden;touch-action:none;user-select:none;background:color-mix(in srgb,currentColor 9%,transparent)}.psi .sheet{position:absolute;left:50%;top:50%;overflow:hidden}.psi .sheet>*{position:absolute;inset:0;width:100%;height:100%;max-width:none;pointer-events:none}.psi .box{outline:2px solid var(--ac);box-shadow:0 0 0 30000px rgb(0 0 0 / .45)}.psi .box i{position:absolute;width:14px;height:14px;background:white;border:2px solid var(--ac);pointer-events:auto;transform:translate(-50%,-50%)}.psi .foot{display:flex;align-items:center;justify-content:center;gap:12px;padding:8px;flex-wrap:wrap}.psi .ask{background:Canvas;position:absolute;inset:0;margin:auto;width:fit-content;height:fit-content;max-width:95%;box-shadow:0 0 0 200vmax rgb(0 0 0 / .45);padding:22px;border-radius:12px;z-index:2}.psi .ask button{margin:12px 6px 0}.psi .bar label{display:flex;align-items:center;gap:5px}.psi .bar input[type=text]{width:180px}`
 Object.assign(labels,{save:'保存并替换|Save and replace',all:'重置裁剪|Reset crop',undo:'撤销标注|Undo mark',redo:'重做标注|Redo mark'})
 const clamp=(v,l,r)=>Math.min(r,Math.max(l,v)), button=(text,fn,props={})=>h('button',{type:'button',onClick:fn,...props},text)
 Object.assign(labels,{fold:'折叠工具栏|Collapse toolbar',expand:'展开工具栏|Expand toolbar',custom:'自选|Custom'})
 const studio=`dialog.psi.editing{color-scheme:light;background:#fff;color:#25272b;--ac:#4076e7;--hover:#edf3ff}
 .psi.editing .bar{padding:12px 16px;gap:9px;color:#606369;border-color:#e2e4e9}.psi.editing strong{color:#17181b}.psi.editing .bar button{background:#f8f9fb;border-color:#e1e3e8}.psi.editing .bar button:hover,.psi.editing .bar button.on{color:#3569cb;background:#edf3ff;border-color:#4076e7}.psi.editing .bar button.danger{color:#ad6252}.psi.editing .stage{background:#a7a8aa}.psi.editing .foot{color:#686c74}
 .psi .workspace{position:relative;display:flex;flex-direction:column;align-items:stretch;flex:1;min-height:0;background:#a7a8aa}.psi .palette{position:relative;align-self:flex-start;flex:none;z-index:1;display:flex;max-width:100%;box-sizing:border-box;background:#202321dd;color:#fff;backdrop-filter:blur(8px);border:1px solid #ffffff50;border-width:0 1px 1px 0;border-radius:0 0 10px 0;box-shadow:0 4px 16px #0004;font-size:12px;overflow:hidden}
 .psi .tools,.psi .summary,.psi .tools label,.psi .group{display:flex;align-items:center;gap:7px;white-space:nowrap}.psi .tools{flex-wrap:wrap;padding:9px 12px;overflow:auto;max-height:30vh;box-sizing:border-box}.psi .summary{padding:7px 10px}.psi .palette button{display:inline-flex;justify-content:center;align-items:center;min-height:28px;border-radius:6px;padding:4px 7px;color:#f1f3f5;border-color:#ffffff40}.psi .palette button:hover{background:#ffffff26}.psi .palette button.on{background:#4f8cff;border-color:#9dbdff;color:white}.psi .palette .fold{align-self:stretch;width:30px;flex:none;border:0;border-left:1px solid #ffffff26;border-radius:0;font-size:20px}.psi .palette .dot{width:25px;height:25px;min-height:0;box-sizing:border-box;border:2px solid #fff9;border-radius:50%;outline-offset:2px}.psi .summary .dot{width:20px;height:20px}.psi .tools input{background:#fff;color:#222;border-radius:5px;box-sizing:border-box;height:27px}.psi .tools input[type=range]{width:90px;accent-color:white;color-scheme:dark;padding:0;cursor:pointer;background:transparent}.psi .tools input[type=color]{width:30px}.psi .tools input[type=number]{width:52px}.psi .tools input[type=text]{width:170px}.psi .tools output{width:34px;text-align:right;font-variant-numeric:tabular-nums}.psi .group{gap:1px;border:1px solid #fff4;border-radius:7px;padding:1px;flex-wrap:wrap}.psi .group button{border:0;width:29px;padding:3px}.psi .tools .history{background:#f6f7fa;color:#43474e}.psi .tools .history:hover{background:#dce8ff}`
 const icons={fill:'M3 4h18v16H3Z',rect:'M3 4h18v16H3Z',solid:'M2 12a10 8 0 1 0 20 0a10 8 0 1 0-20 0',oval:'M2 12a10 8 0 1 0 20 0a10 8 0 1 0-20 0',arrow:'M4 20 20 4M9 4h11v11',text:'M4 7V4h16v3M12 4v16M8 20h8',pan:'M2 12h20M12 2v20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',undo:'M4 5v7h7M4 12Q17 0 21 18',redo:'M20 5v7h-7M20 12Q7 0 3 18',pen:'M3 21l1-5L17 3l4 4L8 20ZM14 6l4 4',erase:'M3 14 14 3l7 7-10 10H9ZM8 9l8 8M11 20h10',crop:'M6 2v16h16M2 6h16v16'}
 const icon=k=>h('svg',{width:17,height:17,viewBox:'0 0 24 24',fill:['fill','solid'].includes(k)?'currentColor':'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:icons[k]}))
 const compact=`.psi .palette .tools{flex-wrap:nowrap;gap:clamp(5px,.5vw,7px);padding:8px 10px;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;scrollbar-color:#ffffff60 transparent;max-height:none}
 .psi .tools>*{flex:none}.psi .palette .group{flex-wrap:nowrap;gap:0}.psi .palette .group button,.psi .palette .history{display:inline-flex;align-items:center;justify-content:center;width:clamp(24px,2.1vw,28px);height:27px;min-height:0;box-sizing:border-box;padding:0}
 .psi .palette svg{display:block;width:16px;height:16px;flex:none}.psi .palette button.dot,.psi .palette .summary .dot{border-radius:50%!important;aspect-ratio:1;flex:none;padding:0;overflow:hidden;box-sizing:border-box}.psi .palette button.dot{width:clamp(20px,1.85vw,24px);height:auto;min-height:0}.psi .palette button.dot[aria-pressed=true]{outline:2px solid #fff;outline-offset:2px}
 .psi .palette .dot.checker{background:repeating-conic-gradient(#c4c8ce 0 25%,#45484e 0 50%) center/10px 10px;border-color:#d4d7dc}
 .psi .tools label{gap:4px}.psi .tools input[type=range]{width:clamp(54px,6vw,90px)}.psi .tools input[type=text]{width:118px}.psi .palette .fold{width:26px}.psi .palette .actions{display:flex;gap:5px;align-items:center}`
 icons.clear='M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7'
 function paint(c,s,img){
  const {kind:k,pts,w,color,alpha}=s, [x,y]=pts[0],[u,v]=pts.at(-1),dx=u-x,dy=v-y
  c.save();c.lineJoin=c.lineCap='round';c.strokeStyle=c.fillStyle=color;c.lineWidth=w;c.globalAlpha=alpha;c.beginPath()
  if(k==='clear') c.clearRect(0,0,c.canvas.width,c.canvas.height)
  else if(k==='text'){c.font=`bold ${w}px sans-serif`;c.fillText(s.text,x,y)}
  else if(k==='pixel'){
   const a=Math.floor(Math.min(x,u)),b=Math.floor(Math.min(y,v)),W=Math.ceil(Math.abs(dx)),H=Math.ceil(Math.abs(dy))
   if(W&&H){const m=document.createElement('canvas');m.width=Math.ceil(W/Math.max(5,w));m.height=Math.ceil(H/Math.max(5,w));m.getContext('2d').drawImage(img,a,b,W,H,0,0,m.width,m.height);c.imageSmoothingEnabled=false;c.drawImage(m,a,b,W,H)}
  }else if(k==='rect'||k==='fill')c[k==='fill'?'fillRect':'strokeRect'](x,y,dx,dy)
  else if(k==='oval'||k==='solid'){c.ellipse(x+dx/2,y+dy/2,Math.abs(dx/2),Math.abs(dy/2),0,0,2*Math.PI);k==='solid'?c.fill():c.stroke()}
  else if(k==='arrow'){
   const len=Math.hypot(dx,dy),tip=Math.min(len*.55,w*3.5);c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.moveTo(0,-w/2);for(const p of [[len-tip,-w/2],[len-tip,-tip*.48],[len,0],[len-tip,tip*.48],[len-tip,w/2],[0,w/2]])c.lineTo(...p);c.fill()
  }else{if(k==='erase')c.globalCompositeOperation='destination-out';c.moveTo(x,y);c.lineTo(x+.01,y);for(const p of pts)c.lineTo(...p);c.stroke()}
  c.restore()
 }
 function Editor({p,item,close}){
  const {t}=p,D=ref(),stage=ref(),img=ref(),layer=ref(),drag=ref(),frame=ref(),alive=ref(false),latest=ref(p)
  const [dim,setDim]=state([0,0]),[W,H]=dim,[area,setArea]=state([1,1]),[edit,setEdit]=state(false),[big,setBig]=state(false),[tool,choose]=state('crop'),[color,tint]=state('#eb4949'),[size,width]=state(10),[alpha,opacity]=state(100),[text,type]=state(''),[zoom,scale]=state(0),[pos,move]=state([0,0]),[box,crop]=state(null),[edge,resize]=state(''),[log,setLog]=state([]),[idx,seek]=state(0),[msg,note]=state(''),[ask,confirm]=state(''),[waiting,wait]=state(null)
  const [x,y,w,hgt]=box||[0,0,W,H],mode=edit?tool:'pan',busy=!!waiting
  const base=Math.min(Math.max(1,area[0]-36)/(W||1),Math.max(1,area[1]-36)/(H||1))
  const factor=zoom||1,z=base*factor,percent=Math.round(factor*1000)/10
  function fit(){scale(1);move([0,0])}
  layout(()=>{latest.current=p})
  layout(()=>{alive.current=true;const d=D.current;d.showModal();const ro=new ResizeObserver(()=>setArea([stage.current.clientWidth,stage.current.clientHeight]));ro.observe(stage.current);return()=>{alive.current=false;ro.disconnect();cancelAnimationFrame(frame.current);d.close()}},[])
  function redraw(extra){const c=layer.current?.getContext('2d');if(!c)return;c.clearRect(0,0,W,H);for(let i=0;i<idx;i++)paint(c,log[i],img.current);if(extra)paint(c,extra,img.current)}
  layout(()=>{redraw()},[log,idx,W,H,edit])
  function add(s){setLog([...log.slice(0,idx),s]);seek(idx+1)}
  function reset(){crop(null);resize('');setLog([]);seek(0);setEdit(false);note('');fit()}
  function quit(k){if(busy)return;if(k==='del'||edit&&(idx||box||edge))confirm(k);else if(k==='cancel')reset();else close()}
  function resolve(){confirm('');if(ask==='del'){p.onRemoveAttachment(item.id);close()}else if(ask==='cancel')reset();else close()}
  function zoomTo(n){const q=clamp(n,.1,8);scale(q);move(pos.map(a=>a*q/factor))}
  function point(e){const r=img.current.getBoundingClientRect();return [clamp(Math.round((e.clientX-r.left)/z),0,W),clamp(Math.round((e.clientY-r.top)/z),0,H)]}
  function start(e){if(!W||busy||drag.current||e.button>2)return
   const corner=e.target.dataset.corner;let kind=e.button===1?'pan':edit&&e.button===2?'erase':corner?'crop':mode
   let a=point(e);if(corner)a=[corner[0]==='0'?x+w:x,corner[1]==='0'?y+hgt:y]
   if(kind==='text'&&!text.trim()){note(t('type'));return}
   note('');e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:e.pointerId,kind,pts:[a],w:size,alpha:alpha/100,color,text,origin:[e.clientX-pos[0],e.clientY-pos[1]]}
  }
  function update(e,end=false){const s=drag.current;if(!s||s.id!==e.pointerId)return
   const [a,b]=s.pts[0],[u,v]=point(e);cancelAnimationFrame(frame.current)
   if(s.kind==='pan')move([e.clientX-s.origin[0],e.clientY-s.origin[1]])
   else if(s.kind==='crop'){if(a!==u&&b!==v){crop([Math.min(a,u),Math.min(b,v),Math.abs(u-a),Math.abs(v-b)]);resize('')}}
   else {if(['pen','erase'].includes(s.kind))s.pts.push([u,v]);else s.pts[1]=[u,v];if(end)add(s);else frame.current=requestAnimationFrame(()=>redraw(s))}
   if(end)drag.current=null
  }
  effect(()=>{if(!(waiting instanceof File))return
   const added=p.attachments.find(a=>a.file===waiting&&a.kind==='image'),status=added&&p.uploads[added.id]?.status
   function fail(){wait(null);note(t('failed'))}
   if(added&&(status==='ready'||(!status&&!p.uploads[item.id]))){if(p.canAcceptDrop){p.onRemoveAttachment(item.id);close()}else fail();return}
   if(status==='error'){p.onRemoveAttachment(added.id);fail();return}
   const timer=setTimeout(()=>{if(added)p.onRemoveAttachment(added.id);fail()},added?60000:3500);return()=>clearTimeout(timer)
  },[waiting,p.attachments,p.uploads,p.canAcceptDrop])
  async function output(k){if(busy||!W)return;note('');wait(true)
   try{
    let blob=item.file,name=item.file.name||'image'
    if(edit||k!=='download'){
     const n=edge===''?Math.max(w,hgt):Number(edge),ratio=n/Math.max(w,hgt)
     if(!Number.isInteger(n)||n<1||n>16384||w*hgt*ratio*ratio>40000000)throw Error()
     const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*ratio));c.height=Math.max(1,Math.round(hgt*ratio));const g=c.getContext('2d');g.imageSmoothingQuality='high'
     for(const src of [img.current,layer.current])if(src)g.drawImage(src,x,y,w,hgt,0,0,c.width,c.height)
     blob=await new Promise((ok,bad)=>c.toBlob(b=>b?ok(b):bad(),'image/png'));name=name.replace(/\.[^.]+$/,'')+'-edited.png'
    }
    if(!alive.current)return
    if(k==='copy'){await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);note(t('copied'))}
    if(k==='download'){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}
    if(k==='save'){const f=new File([blob],name,{type:'image/png'});wait(f);latest.current.onAddFiles([f]);return}
   }catch{note(t(k==='save'?'failed':'err'))}wait(null)
  }
  const [folded,fold]=state(false),toggle=t(folded?'expand':'fold')
  const mosaic=tool==='pixel',previousTool=ref('pen')
  function selectColor(c){tint(c);if(mosaic)choose(previousTool.current)}
  function toggleMosaic(){if(mosaic)choose(previousTool.current);else{previousTool.current=['crop','pan','erase'].includes(tool)?'pen':tool;choose('pixel')}note('')}
  const btn=(k,fn,on=false,disabled=false,attrs={})=>button(t(k),fn,{className:on?'on':'',disabled:busy||disabled,...attrs})
  const toolButton=k=>button(icons[k]?icon(k):t(k),()=>{choose(k);note('');if(k==='text'&&size<20)width(36)},{key:k,title:t(k),'aria-label':t(k),'aria-pressed':tool===k,className:tool===k?'on':''})
  function historyButton(k,fn,disabled){return button(icons[k]?icon(k):t(k),fn,{title:t(k),'aria-label':t(k),className:'history',disabled})}
  function key(e){e.stopPropagation();if(busy)return;if(e.key==='Escape'){e.preventDefault();ask?confirm(''):quit('close')}else if(edit&&!ask&&e.target.tagName!=='INPUT'&&(e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){e.preventDefault();seek(clamp(idx+(e.shiftKey||e.key==='y'?1:-1),0,log.length))}}
  return h('dialog',{ref:D,className:'psi'+(big?' big':'')+(edit?' editing':''),role:'dialog','aria-modal':true,'aria-label':t('title'),onKeyDown:key,onCancel:e=>{e.preventDefault();ask?confirm(''):quit('close')},onClick:e=>e.stopPropagation()},h('style',null,studio),
   h('div',{className:'bar',inert:!!ask},h('strong',null,t('title')),h('span',{style:{marginRight:'auto'}},W?`${W} × ${H}`:t('loading')),
    button('−',()=>zoomTo(factor/1.25)),button(percent+'%',fit,{title:t('fit')+' = 100%'}),button('+',()=>zoomTo(factor*1.25)),btn('fit',fit),
    edit?h(R.Fragment,null,btn('all',()=>{crop(null);resize('')}),h('label',null,t('edge'),h('input',{type:'number',min:1,max:16384,value:edge,placeholder:String(Math.max(w,hgt)),onChange:e=>resize(e.target.value)}),'px'),btn('cancel',()=>quit('cancel')),btn('save',()=>output('save'),true,!p.canAcceptDrop,{title:t('saveHint')})):btn('edit',()=>{choose('crop');setEdit(true);note('')},true,!W||W*H>40000000||Math.max(W,H)>16384),
    btn('copy',()=>output('copy'),false,!W),btn('download',()=>output('download'),false,!W),btn('remove',()=>quit('del'),false,false,{className:'danger'}),btn(big?'exit':'full',()=>setBig(!big)),btn('close',()=>quit('close'))),
   h('div',{className:'workspace'},h('style',null,compact),edit&&h('div',{className:'palette',inert:!!ask||busy},
    folded?h('button',{type:'button',className:'summary',style:{border:0,padding:'7px 10px'},title:toggle,'aria-expanded':false,onClick:()=>fold(false)},h('span',{className:mosaic?'dot checker':'dot',style:mosaic?{}:{background:color}}),icons[tool]&&icon(tool),t(tool),` · ${size}px · ${alpha}%`,h('b',null,t('expand')+' »')):h('div',{className:'tools'},
     t('color'),...['#eb4949','#efb93c','#609e53','#518ce2','#101010','#ffffff'].map(c=>button('',()=>selectColor(c),{key:c,className:'dot',title:c,'aria-label':c,'aria-pressed':!mosaic&&c===color,style:{background:c}})),
     button('',toggleMosaic,{className:'dot checker',title:t('pixel'),'aria-label':t('pixel'),'aria-pressed':mosaic}),
     h('label',null,t('custom'),h('input',{type:'color',value:color,onChange:e=>selectColor(e.target.value)})),
     h('label',null,t('size'),h('input',{type:'range',min:1,max:180,value:size,onChange:e=>width(+e.target.value)}),h('input',{type:'number',min:1,max:180,value:size,onChange:e=>width(clamp(Math.round(+e.target.value),1,180))}),'px'),
     h('label',null,t('opacity'),h('input',{type:'range',min:1,max:100,value:alpha,onChange:e=>opacity(+e.target.value)}),h('output',null,alpha+'%')),
     h('div',{className:'group'},...['crop','pen','erase','fill','rect','solid','oval','arrow','text','pan'].map(toolButton)),
     tool==='text'&&h('input',{type:'text',placeholder:t('type'),value:text,onChange:e=>type(e.target.value)}),
     h('div',{className:'actions'},historyButton('undo',()=>seek(idx-1),!idx),historyButton('redo',()=>seek(idx+1),idx===log.length),historyButton('clear',()=>add({kind:'clear',pts:[[0,0]],w:1,color,alpha:1}),!idx))),
    !folded&&button('«',()=>fold(true),{className:'fold',title:toggle,'aria-label':toggle,'aria-expanded':true})),
   h('div',{className:'stage',ref:stage,inert:!!ask,onWheel:e=>zoomTo(factor*Math.exp(-e.deltaY*.002)),onDoubleClick:()=>{if(mode==='pan')setBig(!big)},onContextMenu:e=>e.preventDefault(),onPointerDown:start,onPointerMove:e=>update(e),onPointerUp:e=>update(e,true),onPointerCancel:()=>{cancelAnimationFrame(frame.current);drag.current=null;redraw()},style:{cursor:mode==='pan'?'grab':'crosshair'}},
    h('div',{className:'sheet',style:{width:W*z,height:H*z,transform:`translate(calc(-50% + ${pos[0]}px),calc(-50% + ${pos[1]}px))`}},
     h('img',{src:item.previewUrl,alt:item.file.name,ref:img,onError:()=>note(t('err')),onLoad:e=>{const {naturalWidth:a,naturalHeight:b}=e.target;setDim([a,b]);if(a*b>40000000||Math.max(a,b)>16384)note(t('limit'))}}),edit&&h('canvas',{ref:layer,width:W,height:H}),
     edit&&h('div',{className:'box',style:{left:x*z,top:y*z,width:w*z,height:hgt*z}},...['00','01','10','11'].map(i=>h('i',{'data-corner':i,style:{left:i[0]*100+'%',top:i[1]*100+'%',cursor:i[0]===i[1]?'nwse-resize':'nesw-resize'}}))))),
   ),h('div',{className:'foot',role:'status'},edit&&`${w} × ${hgt}`,busy?t('waiting'):msg||t(edit?tool==='crop'?'select':tool==='text'?'type':'draw':'hint'),edit&&p.attachments.length>1&&h('b',null,t('saveHint'))),
   ask&&h('div',{className:'ask',role:'alertdialog'},h('strong',null,t(ask==='del'?'del':'discard')),h('br'),btn('no',()=>confirm(''),false,false,{autoFocus:true}),btn('yes',resolve,true)))
 }
 function Rail(p){
  const {attachments,t,onAddFiles,canAcceptDrop,onRemoveAttachment,readDrag}=p,[id,open]=state(null),[over,hover]=state(false),item=attachments.find(a=>a.id===id)
  effect(()=>{if(!item)open(null)},[item])
  effect(()=>{
   function drop(e){const d=e.dataTransfer;if(!d)return;const internal=e.target.closest?.('[data-composer-card]')&&d.types.some(v=>v.includes('dsh'));if(!d.types.includes('Files')&&!internal)return
    e.preventDefault();const allowed=canAcceptDrop&&!document.querySelector('[role="dialog"][aria-modal="true"]');if(e.type==='dragover'){d.dropEffect=allowed?'copy':'none';hover(allowed);return}
    hover(false);if(!allowed)return;const f=internal&&readDrag(d),files=f?[f]:[...d.files],dirs=new Set();[...d.items].filter(i=>i.kind==='file').forEach((i,n)=>{if(i.webkitGetAsEntry?.()?.isDirectory)dirs.add(files[n])});if(files.length)onAddFiles(files,dirs)
   }
   const leave=e=>{if(!e.relatedTarget)hover(false)};const pairs=[['dragover',drop],['drop',drop],['dragleave',leave],['dragend',leave]];for(const [k,fn] of pairs)document.addEventListener(k,fn);return()=>{for(const [k,fn] of pairs)document.removeEventListener(k,fn)}
  },[canAcceptDrop,onAddFiles,readDrag])
  if(!attachments.length&&!over)return null
  return h(R.Fragment,null,h('style',null,css),h('div',{className:'psrail'},over&&t('drop'),...attachments.map(a=>{
   const u=p.uploads[a.id],name=a.file.name,err=u?.status==='error'
   return h('div',{key:a.id},a.kind==='image'?button(h('img',{src:a.previewUrl,alt:name}),()=>open(a.id),{className:'pic',title:t('title')+' · '+t('edit')}):h('span',{title:name,style:{display:'block',maxWidth:180,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',padding:10}},name),
    u?.status==='uploading'&&h('small',null,u.total?Math.round(u.loaded/u.total*100)+'%':t('loading')),err&&(u.reason?h('small',null,p.uploadFailureText(u.reason)):button(t('retry'),()=>p.onRetryFile(a.id),{className:'retry'})),button('×',()=>onRemoveAttachment(a.id),{className:'x','aria-label':t('remove')+' '+name}))
  })),item&&h(Editor,{key:id,item,p,close:()=>open(null)}))
 }
 return {inject:['slots','locale','fileDrag'],apply(ctx){
  const ns='pictureStudio',name='conversation.input.attachments'
  for(const [i,lang] of ['zh','en'].entries())ctx.effect(()=>ctx.locale.register(ns,lang,Object.fromEntries(Object.entries(labels).map(([k,v])=>[k,v.split('|')[i]]))))
  ctx.slots.inject(name,()=>ctx.slots.register({name,priority:-50,locale:ns,inject:()=>({readDrag:ctx.fileDrag.read})},Rail))
 }}
}})
