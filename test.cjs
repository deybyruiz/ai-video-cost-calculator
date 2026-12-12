const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const fields={clips:30,budget:100,target:150};
const report=new Function('document',html.split('<script>')[1].split('function add(')[0]+'; return (r=sample)=>calculate(r);')({getElementById:id=>({value:fields[id]})});
assert.deepEqual(report()[2].map(r=>r[7]),[27,33,36]);
assert.equal(report([['Test',.6,2,25]])[2][0][9],62);
assert.throws(()=>report([['Bad',-1,2,0]]));
console.log('3 checks passed');
