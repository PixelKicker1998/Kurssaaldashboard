// The workbook stays in a disposable worker. Only typed cell values and
// sheet names reach the interface. Macros, links and formulas never run.
importScripts('excel.js');
let book;
self.onmessage=({data})=>{
  try{
    if(data.file){
      book=XLSX.read(data.file,{type:'array',cellDates:true,cellHTML:false,cellFormula:true,cellText:false});
      postMessage({sheets:book.SheetNames});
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
      cells.get(r)[c]=cell.t==='e'||!['string','number'].includes(typeof v)?false:v;
    }
    const rows=[...cells].sort((a,b)=>a[0]-b[0]).map(([r,cells])=>({line:r+1,cells}));
    postMessage({index:data.index,rows});
  }catch{postMessage({error:true})}
};
