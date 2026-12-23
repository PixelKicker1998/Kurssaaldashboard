// Disposable worker. Workbook macros, external links and formulas never run.
importScripts('excel.js');
let book;
self.onmessage=({data})=>{
  try{
    if(data.template){
      const sheet=XLSX.utils.aoa_to_sheet([data.template]);
      sheet['!cols']=data.template.map(h=>({wch:Math.max(h.length+6,25)}));
      const wb=XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb,sheet,data.title);
      const file=XLSX.write(wb,{type:'array',bookType:'xlsx'});
      postMessage({file},[file]);return;
    }
    if(data.file){
      book=XLSX.read(data.file,{type:'array',bookFiles:!!data.photos,cellDates:true,cellNF:true,cellHTML:false,cellFormula:true,cellText:false});
      // Only include XML needed for local image relationships and image bytes.
      const parts={};
      if(data.photos&&book.files){
        for(const [name,entry] of Object.entries(book.files)){
          if(/^xl\/(?:workbook\.xml|metadata\.xml|_rels\/workbook\.xml\.rels|(?:worksheets|drawings|richData)\/.*\.(?:xml|rels)|media\/[^/]+\.(?:png|jpe?g|webp))$/i.test(name))
            parts[name.toLowerCase()]=Uint8Array.from(entry.content);
        }
      }
      postMessage({sheets:book.SheetNames,parts});
      return;
    }
    const sheet=book.Sheets[book.SheetNames[data.index]];
    const cells=new Map();
    for(const address of Object.keys(sheet)){
      if(address[0]==='!')continue;
      const cell=sheet[address];
      if(cell.t==='z'||cell.v==null&&!cell.f)continue;
      const {r,c}=XLSX.utils.decode_cell(address);
      if(!cells.has(r))cells.set(r,{});
      const v=cell.v;
      cells.get(r)[c]=cell.f||cell.t==='e'||!['string','number'].includes(typeof v)?false:
        typeof v==='number'&&/^0+$/.test(cell.z||'')?XLSX.utils.format_cell(cell):v;
    }
    const rows=[...cells].sort((a,b)=>a[0]-b[0]).map(([r,cells])=>({line:r+1,cells}));
    postMessage({index:data.index,rows});
  }catch{postMessage({error:true})}
};
