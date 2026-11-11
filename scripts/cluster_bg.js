// White rounded backgrounds behind each cluster row made by cluster_layout.js, sent to the back.
(async()=>{
  const CFG={ nameRe:/^LevelData_(\d+)(\s.*)?$/, group:10, clusters:5, pad:90, radius:60 };
  const page=figma.currentPage, P=CFG.pad;
  const items=page.children;
  const rows=[];
  for(let g=0;g<CFG.clusters;g++){
    const lo=g*CFG.group+1,hi=g*CFG.group+CFG.group;
    const parts=items.filter(n=>{
      let m=CFG.nameRe.exec(n.name)||/^num (\d+)$/.exec(n.name);
      if(m){const i=+m[1];return i>=lo&&i<=hi;}
      return n.name===`label ${lo}-${hi}`;
    });
    if(!parts.length) continue;
    const x1=Math.min(...parts.map(n=>n.x)), y1=Math.min(...parts.map(n=>n.y));
    const x2=Math.max(...parts.map(n=>n.x+n.width)), y2=Math.max(...parts.map(n=>n.y+n.height));
    rows.push({lo,hi,n:parts.length,x1,y1,x2,y2});
  }
  const X1=Math.min(...rows.map(r=>r.x1)), X2=Math.max(...rows.map(r=>r.x2));
  const out=[];
  for(const r of rows){
    const bg=figma.createRectangle();
    bg.name=`cluster bg ${r.lo}-${r.hi}`;
    bg.x=X1-P; bg.y=r.y1-P*0.6; bg.resize(X2-X1+2*P, r.y2-r.y1+P*1.2);
    bg.cornerRadius=CFG.radius;
    bg.fills=[{type:'SOLID',color:{r:1,g:1,b:1}}];
    bg.strokes=[{type:'SOLID',color:{r:0.82,g:0.82,b:0.85}}];
    bg.strokeWeight=6;
    page.appendChild(bg);
    out.push(bg);
  }
  // send backgrounds behind everything on the page, keeping their order
  out.slice().reverse().forEach(bg=>page.insertChild(0,bg));
  return JSON.stringify(rows.map(r=>[r.lo,r.n]));
})()
