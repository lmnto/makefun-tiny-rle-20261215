import{readdir,readFile,writeFile,mkdir,stat}from"node:fs/promises";
const i=process.env.INPUT_DIR||"/input",o=process.env.OUTPUT_DIR||"/output";
await mkdir(o,{recursive:true});
for(const f of await readdir(i)){
if(!(await stat(i+"/"+f)).isFile())continue;
const s=await readFile(i+"/"+f,"utf8");
let L=s.split("\n");if(L.at(-1)==="")L.pop();
const e=L.slice(1).map(l=>{l=l.replace(/\r$/,"");let r="",c=1;for(let k=1;k<=l.length;k++)l[k]===l[k-1]?c++:(r+=c+l[k-1],c=1);return r}).join("\n");
await writeFile(o+"/"+f+".out",e?e+"\n":"");
}
