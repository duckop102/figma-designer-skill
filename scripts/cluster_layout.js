// Arranges numbered items into rows of GROUP, one row per cluster, with a cluster label on the left and the number under
// each item. Edit CFG, then: opencli browser eval "$(cat cluster_layout.js)" --session figma
(async()=>{
  const CFG={ nameRe:/^LevelData_(\d+)(\s.*)?$/, group:10, rowH:480, x0:-9264, y0:-8589, gap:70, numH:150, rowGap:260,
              labelProtoId:'6035:4', numSize:120, labelDx:-1150 };
  const page=figma.currentPage;
  const imgs={};
  for(const n of page.children){const m=CFG.nameRe.exec(n.name); if(m) imgs[+m[1]]=n;}
  const ids=Object.keys(imgs).map(Number).sort((a,b)=>a-b);
  const proto=page.children.find(n=>n.id===CFG.labelProtoId);
  await figma.loadFontAsync(proto.fontName);
  const X0=CFG.x0, Y0=CFG.y0, GAP=CFG.gap, NUMH=CFG.numH, ROW_GAP=CFG.rowGap;
  const made=[];
  const mk=(txt,size,x,y,name)=>{const t=proto.clone(); t.characters=txt; t.fontSize=size; t.name=name; t.x=x; t.y=y; made.push(t.id); return t;};
  const groups={};
  ids.forEach(i=>{const g=Math.floor((i-1)/CFG.group); (groups[g]=groups[g]||[]).push(i);});
  let row=0;
  for(const g of Object.keys(groups).map(Number).sort((a,b)=>a-b)){
    const y=Y0+row*(CFG.rowH+NUMH+ROW_GAP);
    const lo=g*CFG.group+1, hi=g*CFG.group+CFG.group;
    mk(`${lo} - ${hi}`,proto.fontSize,X0+CFG.labelDx,y+60,`label ${lo}-${hi}`);
    let x=X0;
    for(const i of groups[g]){
      const n=imgs[i];
      n.x=x; n.y=y;
      const t=mk(String(i),CFG.numSize,0,y+n.height+40,`num ${i}`);
      t.x=x+(n.width-t.width)/2;
      x+=n.width+GAP;
    }
    row++;
  }
  return JSON.stringify({placed:ids.length,labels:made.length,rows:row});
})()
