// Source candidate: not deployed or authorized to activate by source merge.
// A ScriptLock only serializes this project. Direct writers must be excluded and tested before activation.
// Existing private Audit_Log holds transaction receipts; the redacted GitHub ledger remains canonical.
const MAP_BLOB="08baa5de62ba9d60a50551d1156d41d4aa7ba81a";
const TARGETS={
  "1001": {
    "tab": "Leads",
    "header": 3,
    "identity": "Lead ID",
    "fields": {
      "14": "Next action",
      "18": "Source reference"
    }
  },
  "1004": {
    "tab": "Opportunities",
    "header": 3,
    "identity": "Opportunity ID",
    "fields": {
      "17": "Next action",
      "20": "Source reference"
    }
  },
  "1006": {
    "tab": "Follow_Ups",
    "header": 3,
    "identity": "Follow-up ID",
    "fields": {
      "10": "Latest confirmed status",
      "11": "Required action",
      "15": "Dependency/risk",
      "16": "Source/thread"
    }
  },
  "2001": {
    "tab": "Pipeline_6M",
    "header": 2,
    "identity": "Lead ID",
    "fields": {
      "11": "Recommended next action"
    }
  },
  "2002": {
    "tab": "Historical_5Y",
    "header": 2,
    "identity": "History ID",
    "fields": {
      "8": "Next review action",
      "9": "Evidence thread / message ID"
    }
  }
};
const AUDIT_ID=1010, AUDIT_HEADERS=["Audit ID","Timestamp","Object type","Object ID","Event type","Field changed","Old value","New value","Reason","Actor/process","Approval reference","Source reference","Notes"], PREFIX="EA-AUD-WR-";
function sha256_(text) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,text,Utilities.Charset.UTF_8).map(b=>("0"+((b+256)%256).toString(16)).slice(-2)).join("");
}

function fail_(code){throw new Error(code);}

function hex_(s,n){return typeof s==="string"&&s.length===n&&/^[0-9a-f]+$/.test(s);}

function validConfig_(c){
  return !!c&&c.enabled===true&&typeof c.targetId==="string"&&/^[A-Za-z0-9_-]{20,}$/.test(c.targetId)
    &&typeof c.ownerEmail==="string"&&c.ownerEmail.includes("@")
    &&hex_(c.sourceSha,40)&&c.mappingBlob===MAP_BLOB
    &&typeof c.authorityRef==="string"&&/^[A-Za-z0-9_.:/-]{1,120}$/.test(c.authorityRef)
    &&hex_(c.deploymentReceipt,64)&&hex_(c.exclusiveWriterReceipt,64)&&hex_(c.auditAllocationReceipt,64);
}

function payload_(changes,which){return JSON.stringify(changes.map(x=>[x.sheetId,x.row,x.column,x.rowId,x[which]]));}

function validate_(c,q,hash){
  if(!validConfig_(c))fail_("WRITER_DISABLED_OR_UNQUALIFIED");
  if(!q||typeof q!=="object"||Object.keys(q).sort().join(",")!=="authorityRef,changes,expectedBeforeDigest,mappingBlob,operationId,sourceEvidenceDigest,sourceSha")fail_("INVALID_REQUEST");
  if(typeof q.operationId!=="string"||!/^[A-Za-z0-9_-]{16,80}$/.test(q.operationId)||q.sourceSha!==c.sourceSha||q.mappingBlob!==MAP_BLOB||q.authorityRef!==c.authorityRef||!hex_(q.sourceEvidenceDigest,64)||!hex_(q.expectedBeforeDigest,64))fail_("AUTHORITY_OR_REVISION_MISMATCH");
  if(!Array.isArray(q.changes)||q.changes.length<1||q.changes.length>12)fail_("INVALID_CHANGE_COUNT");
  const seen=new Set(),a=q.changes.map(x=>{
    if(!x||Object.keys(x).sort().join(",")!=="after,before,column,row,rowId,sheetId")fail_("INVALID_CHANGE");
    const s=TARGETS[x.sheetId];
    if(!s||!Number.isInteger(x.sheetId)||!Number.isInteger(x.column)||!Object.prototype.hasOwnProperty.call(s.fields,x.column)||!Number.isInteger(x.row)||x.row<=s.header||x.row>2000)fail_("UNAPPROVED_FIELD_OR_ROW");
    if(typeof x.rowId!=="string"||!/^EA-[A-Z0-9-]{2,80}$/.test(x.rowId))fail_("INVALID_ROW_ID");
    for(const k of ["before","after"])if(typeof x[k]!=="string"||!x[k].length||x[k].length>3000||x[k].includes("\u0000"))fail_("UNSUPPORTED_CELL_VALUE");
    if(x.before===x.after)fail_("NOOP_CHANGE");
    const key=[x.sheetId,x.row,x.column].join(":");if(seen.has(key))fail_("DUPLICATE_CELL");seen.add(key);
    return {sheetId:x.sheetId,row:x.row,column:x.column,rowId:x.rowId,before:x.before,after:x.after};
  }).sort((x,y)=>x.sheetId-y.sheetId||x.row-y.row||x.column-y.column);
  const old=payload_(a,"before"),next=payload_(a,"after");
  if(old.length+next.length>24000)fail_("PAYLOAD_TOO_LARGE");
  if(hash(old)!==q.expectedBeforeDigest)fail_("EXPECTED_DIGEST_MISMATCH");
  const digest=hash(JSON.stringify([q.operationId,q.sourceSha,q.mappingBlob,q.authorityRef,q.sourceEvidenceDigest,old,next]));
  return {changes:a,old,next,digest,key:PREFIX+hash(q.operationId),source:q.sourceEvidenceDigest,authority:q.authorityRef};
}

function cell_(s,row,col){return s.cells[row+":"+col]||{};}

function literal_(s,row,col){const v=cell_(s,row,col).userEnteredValue;return v&&Object.keys(v).length===1&&typeof v.stringValue==="string"?v.stringValue:undefined;}

function verifyTargets_(snap,p,which){
  for(const x of p.changes){
    const t=TARGETS[x.sheetId],s=snap[x.sheetId];
    if(!s||s.title!==t.tab||s.rowCount>2000||x.row>s.rowCount||x.column>s.columnCount||literal_(s,t.header,1)!==t.identity||literal_(s,t.header,x.column)!==t.fields[x.column])fail_("TARGET_SCHEMA_MISMATCH");
    let matches=0;for(let r=t.header+1;r<=s.rowCount;r++){const id=literal_(s,r,1);if(cell_(s,r,1).userEnteredValue&&id===undefined)fail_("ROW_ID_MISSING_MOVED_OR_DUPLICATE");if(id===x.rowId)matches++;}
    if(matches!==1||literal_(s,x.row,1)!==x.rowId)fail_("ROW_ID_MISSING_MOVED_OR_DUPLICATE");
    const cell=cell_(s,x.row,x.column);
    if(cell.dataValidation||literal_(s,x.row,x.column)!==x[which])fail_("CELL_CONFLICT_OR_UNSUPPORTED");
  }
}

function inspectAudit_(snap,p){
  const s=snap[AUDIT_ID];
  if(!s||s.title!=="Audit_Log"||s.rowCount>2000||s.columnCount<AUDIT_HEADERS.length||s.columnCount>52||!AUDIT_HEADERS.every((h,i)=>literal_(s,3,i+1)===h))fail_("AUDIT_SCHEMA_MISMATCH");
  const receipts={},allIds=new Set();let last=3;
  for(let r=4;r<=s.rowCount;r++){
    for(let i=1;i<=s.columnCount;i++)if(cell_(s,r,i).userEnteredValue)last=r;
    const id=literal_(s,r,1);if(cell_(s,r,1).userEnteredValue&&id===undefined)fail_("INVALID_WRITER_RECEIPT_ID");if(!id)continue;
    if(allIds.has(id))fail_("DUPLICATE_AUDIT_ID");allIds.add(id);
    if(!id.startsWith(PREFIX))continue;
    if(!/^EA-AUD-WR-[0-9a-f]{64}-[PC]$/.test(id))fail_("INVALID_WRITER_RECEIPT_ID");
    const key=id.slice(0,-2),phase=id.slice(-1),v=receipts[key]||={};
    const row=Array.from({length:13},(_,i)=>literal_(s,r,i+1));
    if(row[2]!=="CRM_WRITER"||row[3]!==key||row[4]!== (phase==="P"?"PREPARED":"COMMITTED")||!hex_(row[12],64))fail_("INVALID_WRITER_RECEIPT");
    v[phase]=row;
  }
  for(const [key,v] of Object.entries(receipts)){
    if(v.C&&!v.P)fail_("ORPHAN_COMMIT_RECEIPT");
    if(v.P&&v.C&&[6,7,10,11,12].some(i=>v.P[i]!==v.C[i]))fail_("RECEIPT_CONFLICT");
    if(key!==p.key&&v.P&&!v.C)fail_("PRIOR_UNRESOLVED_TRANSACTION");
  }
  const own=receipts[p.key]||{};
  for(const row of Object.values(own))if(row[6]!==p.old||row[7]!==p.next||row[10]!==p.authority||row[11]!==p.source||row[12]!==p.digest)fail_("IDEMPOTENCY_CONFLICT");
  return {prepared:!!own.P,committed:!!own.C,room:s.rowCount-last};
}

function appendReceipt_(p,phase,now){
  const values=[p.key+"-"+phase,now,"CRM_WRITER",p.key,phase==="P"?"PREPARED":"COMMITTED","CONTROLLED_TEXT_BATCH",p.old,p.next,"Source-bound guarded CRM transaction","EA-CRM-OPS writer",p.authority,p.source,p.digest].map(v=>({userEnteredValue:{stringValue:v}}));
  return {appendCells:{sheetId:AUDIT_ID,rows:[{values}],fields:"userEnteredValue"}};
}

function businessRequests_(p){
  return p.changes.map(x=>({updateCells:{start:{sheetId:x.sheetId,rowIndex:x.row-1,columnIndex:x.column-1},rows:[{values:[{userEnteredValue:{stringValue:x.after}}]}],fields:"userEnteredValue"}}));
}

function safeCode_(err){
  const known=["WRITER_DISABLED_OR_UNQUALIFIED","INVALID_REQUEST","AUTHORITY_OR_REVISION_MISMATCH","INVALID_CHANGE_COUNT","INVALID_CHANGE","UNAPPROVED_FIELD_OR_ROW","INVALID_ROW_ID","UNSUPPORTED_CELL_VALUE","NOOP_CHANGE","DUPLICATE_CELL","PAYLOAD_TOO_LARGE","EXPECTED_DIGEST_MISMATCH","TARGET_SCHEMA_MISMATCH","ROW_ID_MISSING_MOVED_OR_DUPLICATE","CELL_CONFLICT_OR_UNSUPPORTED","AUDIT_SCHEMA_MISMATCH","DUPLICATE_AUDIT_ID","INVALID_WRITER_RECEIPT_ID","INVALID_WRITER_RECEIPT","ORPHAN_COMMIT_RECEIPT","RECEIPT_CONFLICT","PRIOR_UNRESOLVED_TRANSACTION","IDEMPOTENCY_CONFLICT","TARGET_METADATA_MISMATCH","INCONSISTENT_READ"];
  return known.includes(err&&err.message)?err.message:"PROVIDER_OR_RUNTIME_ERROR";
}

function transact_(c,q,io){
  let p,s,a,phase="PREFLIGHT";
  try{
    p=validate_(c,q,io.hash);
    s=io.snapshot(p.changes);a=inspectAudit_(s,p);
    if(a.committed){
      try{verifyTargets_(s,p,"after");return {status:"ALREADY_COMMITTED",receipt:p.key,changed:0};}
      catch(e){return {status:"POST_COMMIT_DRIFT",receipt:p.key,code:safeCode_(e),changed:0};}
    }
    if(a.prepared)return {status:"RECONCILIATION_REQUIRED",receipt:p.key,code:"PREPARED_WITHOUT_COMMIT"};
    if(a.room<2)return {status:"BLOCKED",code:"AUDIT_CAPACITY"};
    verifyTargets_(s,p,"before");
    phase="PREPARE_ATTEMPTED";
    try{io.batch([appendReceipt_(p,"P",io.now())]);}
    catch(e){
      try{const state=inspectAudit_(io.snapshot(p.changes),p);return {status:"RECONCILIATION_REQUIRED",receipt:p.key,code:state.prepared?"PREPARE_PRESENT_AFTER_ERROR":"PREPARE_OUTCOME_UNKNOWN"};}
      catch(_){return {status:"RECONCILIATION_REQUIRED",receipt:p.key,code:"PREPARE_OUTCOME_UNKNOWN"};}
    }
    s=io.snapshot(p.changes);a=inspectAudit_(s,p);
    if(!a.prepared||a.committed||a.room<1)return {status:"RECONCILIATION_REQUIRED",receipt:p.key,code:"PREPARE_READBACK_FAILED"};
    verifyTargets_(s,p,"before");
    phase="COMMIT_ATTEMPTED";
    let ambiguous=false;
    try{io.batch([...businessRequests_(p),appendReceipt_(p,"C",io.now())]);}catch(e){ambiguous=true;}
    try{
      s=io.snapshot(p.changes);a=inspectAudit_(s,p);
      if(!a.prepared||!a.committed)return {status:"RECONCILIATION_REQUIRED",receipt:p.key,code:"COMMIT_RECEIPT_MISSING"};
      verifyTargets_(s,p,"after");
      return {status:ambiguous?"COMMITTED_VERIFIED_AFTER_ERROR":"COMMITTED_VERIFIED",receipt:p.key,changed:p.changes.length};
    }catch(e){return {status:"RECONCILIATION_REQUIRED",receipt:p.key,code:safeCode_(e)};}
  }catch(e){return {status:phase==="PREFLIGHT"?"BLOCKED":"RECONCILIATION_REQUIRED",code:safeCode_(e),...(p?{receipt:p.key}:{})};}
}

function colName_(n){let s="";while(n>0){n--;s=String.fromCharCode(65+n%26)+s;n=Math.floor(n/26);}return s;}

function ranges_(name,a1){return "'"+name.replace(/'/g,"''")+"'!"+a1;}

function realSnapshot_(targetId,changes){
  const props="spreadsheetId,sheets(properties(sheetId,title,gridProperties(rowCount,columnCount)))";
  const meta=Sheets.Spreadsheets.get(targetId,{fields:props});
  if(meta.spreadsheetId!==targetId||!Array.isArray(meta.sheets))fail_("TARGET_METADATA_MISMATCH");
  const ids=new Set([AUDIT_ID,...changes.map(x=>x.sheetId)]),out={},ranges=[];
  for(const id of ids){
    const p=meta.sheets.find(x=>x.properties.sheetId===id)?.properties,t=id===AUDIT_ID?"Audit_Log":TARGETS[id].tab;
    if(!p||p.title!==t||!p.gridProperties||!Number.isInteger(p.gridProperties.rowCount)||p.gridProperties.rowCount>2000||!Number.isInteger(p.gridProperties.columnCount)||p.gridProperties.columnCount>52)fail_("TARGET_METADATA_MISMATCH");
    out[id]={title:t,rowCount:p.gridProperties.rowCount,columnCount:p.gridProperties.columnCount,cells:{}};
    const a=out[id];ranges.push(ranges_(t,id===AUDIT_ID?"A1:"+colName_(a.columnCount)+a.rowCount:"A1:A"+a.rowCount));
  }
  for(const x of changes){
    const a=out[x.sheetId],t=TARGETS[x.sheetId];
    if(x.row>a.rowCount||x.column>a.columnCount)fail_("TARGET_METADATA_MISMATCH");
    ranges.push(ranges_(a.title,colName_(x.column)+t.header));
    ranges.push(ranges_(a.title,colName_(x.column)+x.row));
  }
  const data=Sheets.Spreadsheets.get(targetId,{ranges:[...new Set(ranges)],includeGridData:true,fields:"spreadsheetId,sheets(properties(sheetId,title,gridProperties(rowCount,columnCount)),data(startRow,startColumn,rowData(values(userEnteredValue,dataValidation))))"});
  if(data.spreadsheetId!==targetId||!Array.isArray(data.sheets))fail_("TARGET_METADATA_MISMATCH");
  const observed=new Set();
  for(const sheet of data.sheets){
    const p=sheet.properties,a=out[p.sheetId];if(!a||p.title!==a.title||p.gridProperties.rowCount!==a.rowCount||p.gridProperties.columnCount!==a.columnCount)fail_("TARGET_METADATA_MISMATCH");observed.add(p.sheetId);
    for(const block of sheet.data||[]){
      const startR=block.startRow||0,startC=block.startColumn||0;
      (block.rowData||[]).forEach((row,i)=>(row.values||[]).forEach((value,j)=>{
        const key=(startR+i+1)+":"+(startC+j+1);
        if(Object.prototype.hasOwnProperty.call(a.cells,key)&&JSON.stringify(a.cells[key])!==JSON.stringify(value))fail_("INCONSISTENT_READ");
        a.cells[key]=value;
      }));
    }
  }
  if(observed.size!==ids.size)fail_("TARGET_METADATA_MISMATCH");
  return out;
}

function eaCrmWrite(request){
  let lock;
  try{
    const raw=PropertiesService.getScriptProperties().getProperty("EA_CRM_WRITER_CONFIG");
    const c=raw?JSON.parse(raw):null;
    if(!validConfig_(c))return {status:"BLOCKED",code:"WRITER_DISABLED_OR_UNQUALIFIED"};
    if(Session.getEffectiveUser().getEmail()!==c.ownerEmail||Session.getActiveUser().getEmail()!==c.ownerEmail)return {status:"BLOCKED",code:"PRINCIPAL_MISMATCH"};
    lock=LockService.getScriptLock();if(!lock.tryLock(5000))return {status:"BLOCKED",code:"WRITER_LOCK_BUSY"};
    return transact_(c,request,{hash:sha256_,now:()=>new Date().toISOString(),snapshot:changes=>realSnapshot_(c.targetId,changes),batch:requests=>Sheets.Spreadsheets.batchUpdate({requests},c.targetId)});
  }catch(e){return {status:"BLOCKED_OR_AMBIGUOUS",code:safeCode_(e)};}
  finally{if(lock&&lock.hasLock())lock.releaseLock();}
}

if(typeof module!=="undefined")module.exports={eaCrmWrite,transact_,payload_,MAP_BLOB,AUDIT_HEADERS,realSnapshot_,TARGETS};
