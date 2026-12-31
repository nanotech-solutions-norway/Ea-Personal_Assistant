"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const crypto=require("node:crypto");
const {eaCrmWrite,transact_,payload_,MAP_BLOB,AUDIT_HEADERS,realSnapshot_,TARGETS}=require("./Code.js");
const hash=x=>crypto.createHash("sha256").update(x,"utf8").digest("hex");
const config={enabled:true,targetId:"syntheticSpreadsheetId000001",ownerEmail:"test@example.invalid",sourceSha:"a".repeat(40),mappingBlob:MAP_BLOB,authorityRef:"SYNTHETIC-QUALIFICATION",deploymentReceipt:"b".repeat(64),exclusiveWriterReceipt:"c".repeat(64),auditAllocationReceipt:"d".repeat(64)};
const clone=x=>JSON.parse(JSON.stringify(x));
function set(s,r,c,v){s.cells[r+":"+c]={userEnteredValue:{stringValue:v}};}
function fixture(){
  const data={1001:{title:"Leads",rowCount:12,columnCount:26,cells:{}},1004:{title:"Opportunities",rowCount:12,columnCount:26,cells:{}},1010:{title:"Audit_Log",rowCount:16,columnCount:26,cells:{}}};
  set(data[1001],3,1,"Lead ID");set(data[1001],3,14,"Next action");set(data[1001],4,1,"EA-L26-TEST");set(data[1001],4,14,"Old action");
  set(data[1004],3,1,"Opportunity ID");set(data[1004],3,17,"Next action");set(data[1004],5,1,"EA-O26-TEST");set(data[1004],5,17,"Old opportunity action");
  AUDIT_HEADERS.forEach((h,i)=>set(data[1010],3,i+1,h));
  const changes=[{sheetId:1001,row:4,column:14,rowId:"EA-L26-TEST",before:"Old action",after:"New action"},{sheetId:1004,row:5,column:17,rowId:"EA-O26-TEST",before:"Old opportunity action",after:"New opportunity action"}];
  const q={operationId:"synthetic-operation-00001",sourceSha:config.sourceSha,mappingBlob:MAP_BLOB,authorityRef:config.authorityRef,sourceEvidenceDigest:hash("synthetic evidence"),expectedBeforeDigest:hash(payload_(changes,"before")),changes};
  const calls=[],io={hash,now:()=>"2026-12-11T00:00:00Z",snapshot:()=>clone(data),batch(requests){
    calls.push(clone(requests));
    for(const req of requests){
      if(req.updateCells){const u=req.updateCells;assert.equal(u.fields,"userEnteredValue");data[u.start.sheetId].cells[(u.start.rowIndex+1)+":"+(u.start.columnIndex+1)]=clone(u.rows[0].values[0]);}
      else {const a=req.appendCells,s=data[a.sheetId];assert.equal(a.fields,"userEnteredValue");let row=3;for(const k of Object.keys(s.cells))row=Math.max(row,Number(k.split(":")[0]));a.rows[0].values.forEach((v,i)=>{s.cells[(row+1)+":"+(i+1)]=clone(v);});}
    }
  }};
  return {data,q,calls,io};
}
test("disabled configuration performs no reads or writes",()=>{const f=fixture();f.io.snapshot=()=>{throw Error("unexpected read");};assert.equal(transact_({...config,enabled:false},f.q,f.io).code,"WRITER_DISABLED_OR_UNQUALIFIED");assert.equal(f.calls.length,0);});
test("immutable field is rejected",()=>{const f=fixture();f.q.changes[0].column=1;assert.equal(transact_(config,f.q,f.io).code,"UNAPPROVED_FIELD_OR_ROW");assert.equal(f.calls.length,0);});
test("stale before state blocks before WAL",()=>{const f=fixture();set(f.data[1001],4,14,"Changed elsewhere");assert.equal(transact_(config,f.q,f.io).code,"CELL_CONFLICT_OR_UNSUPPORTED");assert.equal(f.calls.length,0);});
test("formula or validation cell is never overwritten",()=>{const f=fixture();f.data[1001].cells["4:14"].dataValidation={condition:{type:"ONE_OF_LIST"}};assert.equal(transact_(config,f.q,f.io).code,"CELL_CONFLICT_OR_UNSUPPORTED");assert.equal(f.calls.length,0);delete f.data[1001].cells["4:14"].dataValidation;f.data[1001].cells["4:14"]={userEnteredValue:{formulaValue:'="Old action"'}};assert.equal(transact_(config,f.q,f.io).code,"CELL_CONFLICT_OR_UNSUPPORTED");assert.equal(f.calls.length,0);});
test("duplicate or moved identity stops transaction",()=>{const f=fixture();set(f.data[1001],5,1,"EA-L26-TEST");assert.equal(transact_(config,f.q,f.io).code,"ROW_ID_MISSING_MOVED_OR_DUPLICATE");assert.equal(f.calls.length,0);});
test("write ahead then one atomic batch with business changes and commit receipt; replay is read only",()=>{const f=fixture();const x=transact_(config,f.q,f.io);assert.equal(x.status,"COMMITTED_VERIFIED");assert.equal(x.changed,2);assert.equal(f.calls.length,2);assert.equal(f.calls[0].length,1);assert.equal(f.calls[0][0].appendCells.rows[0].values[4].userEnteredValue.stringValue,"PREPARED");assert.equal(f.calls[1].length,3);assert.equal(f.calls[1][2].appendCells.rows[0].values[4].userEnteredValue.stringValue,"COMMITTED");assert.equal(transact_(config,f.q,f.io).status,"ALREADY_COMMITTED");assert.equal(f.calls.length,2);});
test("ambiguous response after committed provider effect recovered by independent read",()=>{const f=fixture(),base=f.io.batch;f.io.batch=x=>{base(x);if(f.calls.length===2)throw Error("synthetic transport loss");};assert.equal(transact_(config,f.q,f.io).status,"COMMITTED_VERIFIED_AFTER_ERROR");assert.equal(f.calls.length,2);});
test("failed commit leaves durable prepare and blocks both replay and new transactions",()=>{const f=fixture(),base=f.io.batch;let n=0;f.io.batch=x=>{n++;if(n===2)throw Error("synthetic transport loss");base(x);};assert.equal(transact_(config,f.q,f.io).status,"RECONCILIATION_REQUIRED");assert.equal(transact_(config,f.q,f.io).code,"PREPARED_WITHOUT_COMMIT");const q={...f.q,operationId:"synthetic-operation-00002"};assert.equal(transact_(config,q,f.io).code,"PRIOR_UNRESOLVED_TRANSACTION");assert.equal(n,2);});
test("before-state change after prepare stops business batch",()=>{const f=fixture(),base=f.io.batch;f.io.batch=x=>{base(x);set(f.data[1001],4,14,"External edit");};assert.equal(transact_(config,f.q,f.io).status,"RECONCILIATION_REQUIRED");assert.equal(f.calls.length,1);});
test("changed payload under existing idempotency key fails closed",()=>{const f=fixture();assert.equal(transact_(config,f.q,f.io).status,"COMMITTED_VERIFIED");f.q.changes[0].after="Different new action";assert.equal(transact_(config,f.q,f.io).code,"IDEMPOTENCY_CONFLICT");assert.equal(f.calls.length,2);});
test("committed replay detects post-commit drift",()=>{const f=fixture();assert.equal(transact_(config,f.q,f.io).status,"COMMITTED_VERIFIED");set(f.data[1001],4,14,"Another writer");assert.equal(transact_(config,f.q,f.io).status,"POST_COMMIT_DRIFT");assert.equal(f.calls.length,2);});
test("real provider adapter requests correct target, raw cells, metadata and bounded ranges",()=>{const f=fixture(),meta=Object.entries(f.data).map(([id,s])=>({properties:{sheetId:Number(id),title:s.title,gridProperties:{rowCount:s.rowCount,columnCount:s.columnCount}}}));let n=0;global.Sheets={Spreadsheets:{get(id,opt){assert.equal(id,config.targetId);n++;if(n===1)return {spreadsheetId:id,sheets:meta};assert.equal(opt.includeGridData,true);assert.ok(opt.fields.endsWith("))))"));assert.ok(opt.ranges.includes("'Leads'!N4"));assert.ok(opt.ranges.includes("'Audit_Log'!A1:Z16"));return {spreadsheetId:id,sheets:meta.map(s=>({...s,data:Object.entries(f.data[s.properties.sheetId].cells).map(([k,v])=>({startRow:Number(k.split(":")[0])-1,startColumn:Number(k.split(":")[1])-1,rowData:[{values:[v]}]}))}))};}}};try{const x=realSnapshot_(config.targetId,f.q.changes);assert.deepEqual(x,f.data);assert.equal(n,2);}finally{delete global.Sheets;}});
test("remote entry blocks wrong principal and busy lock before Sheets calls",()=>{global.PropertiesService={getScriptProperties:()=>({getProperty:()=>JSON.stringify(config)})};global.Session={getEffectiveUser:()=>({getEmail:()=>config.ownerEmail}),getActiveUser:()=>({getEmail:()=>"wrong@example.invalid"})};try{assert.equal(eaCrmWrite({}).code,"PRINCIPAL_MISMATCH");global.Session.getActiveUser=()=>({getEmail:()=>config.ownerEmail});global.LockService={getScriptLock:()=>({tryLock:()=>false,hasLock:()=>false})};assert.equal(eaCrmWrite({}).code,"WRITER_LOCK_BUSY");}finally{delete global.PropertiesService;delete global.Session;delete global.LockService;}});

test("writer allowlist is a subset of the pinned approved controlled-update mapping", () => {
  const { readFileSync } = require("node:fs");
  const { join } = require("node:path");
  const mappingBytes = readFileSync(join(__dirname, "..", "field_mapping.json"));
  const mappingBlob = crypto.createHash("sha1")
    .update(`blob ${mappingBytes.length}\0`)
    .update(mappingBytes)
    .digest("hex");
  assert.equal(mappingBlob, MAP_BLOB);

  const { fields } = JSON.parse(mappingBytes);
  for (const [sheetId, target] of Object.entries(TARGETS)) {
    const mapped = fields.filter(field => field.sheet_id === Number(sheetId));
    const matchesTarget = field => field.tab === target.tab && field.header_row === target.header;
    assert.ok(mapped.some(field => matchesTarget(field) && field.column === "A"
      && field.name === target.identity && field.write_mode === "IMMUTABLE" && !field.enabled));
    for (const [column, name] of Object.entries(target.fields)) {
      const mappedColumn = field => [...field.column]
        .reduce((number, letter) => number * 26 + letter.charCodeAt(0) - 64, 0);
      const matches = mapped.filter(field => matchesTarget(field) && mappedColumn(field) === Number(column));
      assert.equal(matches.length, 1, `${target.tab} column ${column}`);
      assert.equal(matches[0].name, name);
      assert.equal(matches[0].write_mode, "CONTROLLED_UPDATE");
      assert.equal(matches[0].enabled, true);
    }
  }
});

test("synthetic ambiguous prepare never writes business cells and fences retries",()=>{const f=fixture(),base=f.io.batch;f.io.batch=x=>{base(x);throw Error("lost prepare acknowledgement");};assert.equal(transact_(config,f.q,f.io).code,"PREPARE_PRESENT_AFTER_ERROR");assert.equal(f.calls.length,1);assert.equal(f.data[1001].cells["4:14"].userEnteredValue.stringValue,"Old action");assert.equal(f.data[1004].cells["5:17"].userEnteredValue.stringValue,"Old opportunity action");assert.equal(transact_(config,f.q,f.io).code,"PREPARED_WITHOUT_COMMIT");assert.equal(transact_(config,{...f.q,operationId:"synthetic-operation-00002"},f.io).code,"PRIOR_UNRESOLVED_TRANSACTION");assert.equal(f.calls.length,1);});
