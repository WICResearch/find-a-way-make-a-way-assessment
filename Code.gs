/**
 * WV WIC | Find a Way. Make a Way. | Access & Participation Needs Assessment
 * Version 2.0. Paste into the Apps Script project bound to the approved Google Sheet.
 * Do NOT deploy a public endpoint or enable live collection until agency approvals are in place.
 */
const FORM = "find-a-way-needs-assessment";
const VERSION = "2.0";
const RESPONSE_TAB = "Responses_v2";
const TEST_TAB = "Test_Responses_v2";
const DICTIONARY_TAB = "Survey_Data_Dictionary_v2";
const Q = [
  {
    "id": "county",
    "label": "What county do you currently live in?",
    "type": "select",
    "options": [
      "Barbour",
      "Berkeley",
      "Boone",
      "Braxton",
      "Brooke",
      "Cabell",
      "Calhoun",
      "Clay",
      "Doddridge",
      "Fayette",
      "Gilmer",
      "Grant",
      "Greenbrier",
      "Hampshire",
      "Hancock",
      "Hardy",
      "Harrison",
      "Jackson",
      "Jefferson",
      "Kanawha",
      "Lewis",
      "Lincoln",
      "Logan",
      "Marion",
      "Marshall",
      "Mason",
      "McDowell",
      "Mercer",
      "Mineral",
      "Mingo",
      "Monongalia",
      "Monroe",
      "Morgan",
      "Nicholas",
      "Ohio",
      "Pendleton",
      "Pleasants",
      "Pocahontas",
      "Preston",
      "Putnam",
      "Raleigh",
      "Randolph",
      "Ritchie",
      "Roane",
      "Summers",
      "Taylor",
      "Tucker",
      "Tyler",
      "Upshur",
      "Wayne",
      "Webster",
      "Wetzel",
      "Wirt",
      "Wood",
      "Wyoming",
      "Outside West Virginia",
      "Prefer not to answer"
    ]
  },
  {
    "id": "household",
    "label": "Which of the following best describes your household?",
    "type": "multi",
    "options": [
      "Currently pregnant",
      "Recently had a baby",
      "Currently breastfeeding",
      "Parent or caregiver of an infant",
      "Parent or caregiver of a child under age 5",
      "None of the above",
      "Prefer not to answer"
    ],
    "exclusive": [
      "None of the above",
      "Prefer not to answer"
    ]
  },
  {
    "id": "participation_status",
    "label": "What is your current WIC participation status?",
    "type": "radio",
    "options": [
      "Currently participating in WIC",
      "Previously participated in WIC",
      "Never participated in WIC",
      "Unsure",
      "Prefer not to answer"
    ]
  },
  {
    "id": "familiarity",
    "label": "How familiar are you with the services WIC provides?",
    "type": "radio",
    "options": [
      "Very familiar",
      "Somewhat familiar",
      "Slightly familiar",
      "Not familiar at all",
      "Prefer not to answer"
    ]
  },
  {
    "id": "barriers",
    "label": "What challenges have you experienced or encountered when considering WIC services?",
    "type": "multi",
    "options": [
      "Transportation difficulties",
      "Distance to the WIC office",
      "Work or school schedule conflicts",
      "Childcare difficulties",
      "Limited appointment availability",
      "Difficulty contacting the WIC office",
      "Difficulty completing paperwork or providing documentation",
      "Unsure whether I qualify",
      "Unfamiliar with WIC services",
      "Internet or technology limitations",
      "Language or communication barriers",
      "Concerns about privacy, judgment or stigma",
      "Previous negative experience",
      "Difficulty using WIC food benefits",
      "No longer eligible",
      "Do not feel I need WIC services",
      "No barriers experienced",
      "Other",
      "Prefer not to answer"
    ],
    "exclusive": [
      "No barriers experienced",
      "Prefer not to answer"
    ],
    "other": true,
    "labels": {
      "Currently participating in WIC": "What challenges have you experienced while participating in WIC?",
      "Previously participated in WIC": "What factors contributed to your household no longer participating in WIC?",
      "Never participated in WIC": "What factors have prevented or discouraged you from participating in WIC?"
    }
  },
  {
    "id": "barrier_impact",
    "label": "How much do these challenges affect your ability to access or participate in WIC?",
    "type": "radio",
    "options": [
      "Not at all",
      "Slightly",
      "Moderately",
      "Significantly",
      "Completely prevent participation",
      "Not applicable",
      "Prefer not to answer"
    ]
  },
  {
    "id": "travel_difficulty",
    "label": "How easy or difficult is it for you to travel to your local WIC office?",
    "type": "radio",
    "options": [
      "Very easy",
      "Somewhat easy",
      "Neither easy nor difficult",
      "Somewhat difficult",
      "Very difficult",
      "I do not know where my local WIC office is",
      "Not applicable",
      "Prefer not to answer"
    ]
  },
  {
    "id": "reliable_access",
    "label": "Do you have reliable access to the following?",
    "type": "multi",
    "options": [
      "Reliable transportation",
      "A smartphone",
      "Reliable internet access",
      "A computer or tablet",
      "A working phone number",
      "None of the above",
      "Prefer not to answer"
    ],
    "exclusive": [
      "None of the above",
      "Prefer not to answer"
    ]
  },
  {
    "id": "benefit_challenges",
    "label": "Have you experienced any challenges using your WIC food benefits?",
    "type": "multi",
    "options": [
      "Difficulty finding WIC-approved foods",
      "Approved foods unavailable at my store",
      "Difficulty identifying eligible products",
      "Transportation to grocery stores",
      "Problems at checkout",
      "Difficulty understanding benefits",
      "Unsure how to prepare WIC-approved foods",
      "Benefits expire before I can use them",
      "No challenges experienced",
      "Other",
      "Not applicable",
      "Prefer not to answer"
    ],
    "exclusive": [
      "No challenges experienced",
      "Not applicable",
      "Prefer not to answer"
    ],
    "other": true,
    "showFor": [
      "Currently participating in WIC",
      "Previously participated in WIC"
    ]
  },
  {
    "id": "solutions",
    "label": "Which resources or services would make WIC easier for your family to access or use?",
    "type": "multi",
    "options": [
      "More flexible appointment times",
      "Remote or telephone appointments, when available",
      "WIC services at community locations",
      "Transportation assistance",
      "Online eligibility screening",
      "Referrals through trusted community organizations",
      "Appointment reminders",
      "Information about nearby WIC offices and retailers",
      "Help locating WIC-approved foods",
      "Recipes using WIC-approved foods",
      "Additional breastfeeding support",
      "Clearer information about eligibility and benefits",
      "Other",
      "None of the above",
      "Prefer not to answer"
    ],
    "exclusive": [
      "None of the above",
      "Prefer not to answer"
    ],
    "other": true
  },
  {
    "id": "partner_comfort",
    "label": "How comfortable would you be receiving assistance connecting to WIC through a trusted community organization?",
    "type": "radio",
    "options": [
      "Very comfortable",
      "Somewhat comfortable",
      "Neutral",
      "Somewhat uncomfortable",
      "Very uncomfortable",
      "Unsure",
      "Prefer not to answer"
    ]
  },
  {
    "id": "additional_feedback",
    "label": "What else could West Virginia WIC do to make its services more accessible or helpful to your family?",
    "type": "text",
    "options": [],
    "max": 600
  }
];

function columns_() {
  const cols = [
    {key:"submitted_at_utc",question:"System timestamp",type:"ISO-8601 UTC",description:"Server receipt time"},
    {key:"response_id",question:"System response ID",type:"String",description:"Random per submission; not a participant identifier"},
    {key:"survey_version",question:"Survey version",type:"String",description:VERSION},
    {key:"voluntary_consent",question:"Voluntary agreement to submit",type:"Boolean",description:"TRUE for accepted submissions"}
  ];
  Q.forEach((q,i)=>{
    const name="Q"+(i+1)+": "+q.label;
    let detail=q.type==="multi"?"Pipe-delimited selected choices; blank means skipped or not shown.":q.type==="text"?"Optional text, max "+q.max+" characters; do not include identifying details.": "Exact selected option; blank means skipped.";
    if(q.showFor) detail+=" Shown only for: "+q.showFor.join("; ")+".";
    if(q.labels) detail+=" Wording varies by WIC participation status.";
    cols.push({key:q.id,question:name,type:q.type,description:detail,options:q.options.join(" | ")});
    if(q.other) cols.push({key:q.id+"_other",question:name,type:"text",description:"Optional other detail; recorded only when Other is selected; max 200 characters."});
    if(q.type==="multi") q.options.forEach((option,n)=>{
      cols.push({key:q.id+"_"+String(n+1).padStart(2,"0"),question:name,type:"0/1/blank",description:"1 = selected; 0 = not selected with substantive response; blank = question skipped/not shown or prefer not to answer (except the prefer-not indicator).",options:option});
    });
  });
  return cols;
}
function spreadsheet_(){
  const id=PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
  if(!id)throw new Error("Run setupAssessment first.");
  return SpreadsheetApp.openById(id);
}
function ensureSheet_(ss,name,headers){
  const sh=ss.getSheetByName(name)||ss.insertSheet(name);
  if(sh.getLastRow()===0){
    if(sh.getMaxColumns()<headers.length)sh.insertColumnsAfter(sh.getMaxColumns(),headers.length-sh.getMaxColumns());
    sh.getRange(1,1,1,headers.length).setValues([headers]).setFontWeight("bold").setBackground("#075361").setFontColor("#ffffff").setWrap(true);
    sh.setFrozenRows(1);
    sh.setRowHeight(1,42);
    sh.setColumnWidths(1,headers.length,170);
  }else{
    if(sh.getLastColumn()!==headers.length||sh.getRange(1,1,1,headers.length).getValues()[0].some((v,i)=>v!==headers[i]))throw new Error("Unexpected header layout in "+name+". No data was changed.");
  }
  return sh;
}
/** Run once from the editor. Safe to rerun; won't erase prior responses or other tabs. */
function setupAssessment(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if(!ss)throw new Error("Open Apps Script from Extensions in the intended response spreadsheet.");
  const props=PropertiesService.getScriptProperties();
  const existing=props.getProperty("SPREADSHEET_ID");
  if(existing&&existing!==ss.getId())throw new Error("Existing configuration points to a different spreadsheet.");
  const cols=columns_(), headers=cols.map(x=>x.key);
  ensureSheet_(ss,RESPONSE_TAB,headers);
  ensureSheet_(ss,TEST_TAB,headers);
  const dict=ensureSheet_(ss,DICTIONARY_TAB,["Column","Survey question","Type","Coding / notes","Allowed choices / indicator"]);
  if(dict.getLastRow()===1){
    dict.getRange(2,1,cols.length,5).setValues(cols.map(c=>[c.key,c.question,c.type,c.description,c.options||""])).setWrap(true).setVerticalAlignment("top");
    dict.setColumnWidth(1,235);dict.setColumnWidth(2,380);dict.setColumnWidth(3,120);dict.setColumnWidth(4,420);dict.setColumnWidth(5,420);
  }
  props.setProperty("SPREADSHEET_ID",ss.getId());
  if(!props.getProperty("COLLECTION_MODE"))props.setProperty("COLLECTION_MODE","disabled");
  console.log("Setup complete; live and test response tabs and data dictionary created. Current mode: "+props.getProperty("COLLECTION_MODE"));
}
/** Run for fictional end-to-end tests only. */
function enableTestCollection(){spreadsheet_();PropertiesService.getScriptProperties().setProperty("COLLECTION_MODE","test");}
/** Run ONLY after research, WV WIC leadership, privacy/security and communications approval. */
function enableLiveCollection(){spreadsheet_();PropertiesService.getScriptProperties().setProperty("COLLECTION_MODE","live");}
/** Run to stop accepting public submissions immediately on the server. */
function disableCollection(){PropertiesService.getScriptProperties().setProperty("COLLECTION_MODE","disabled");}

function isObject_(v){return v!==null&&typeof v==="object"&&!Array.isArray(v);}
function safeText_(v,max){
  if(v===undefined||v==="")return "";
  if(typeof v!=="string"||v.length>max)throw new Error("Invalid text answer.");
  // Strip control characters and neutralize spreadsheet formulas.
  return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"").trim();
}
function cell_(v){return typeof v==="string"&&/^[\s]*[=+\-@]/.test(v)?"'"+v:v;}
function validate_(p){
  if(!isObject_(p)||p.form!==FORM||p.version!==VERSION||!["test","live"].includes(p.mode)||p.consent!==true||typeof p.submission_id!=="string"||!/^(?:[a-f0-9]{32}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i.test(p.submission_id)||!isObject_(p.answers))throw new Error("Invalid submission.");
  const answers=p.answers, normalized={};
  const allowed=new Set(Q.flatMap(q=>q.other?[q.id,q.id+"_other"]:[q.id]));
  if(Object.keys(answers).some(k=>!allowed.has(k)))throw new Error("Unexpected answer field.");
  for(const q of Q){
    if(q.showFor&&!q.showFor.includes(answers.participation_status)){continue;}
    const raw=answers[q.id];
    if(q.type==="multi"){
      if(raw===undefined){normalized[q.id]=[];}else{
        if(!Array.isArray(raw)||raw.length>q.options.length||new Set(raw).size!==raw.length||raw.some(x=>!q.options.includes(x)))throw new Error("Invalid multiple-choice answer.");
        if(raw.length>1&&raw.some(x=>(q.exclusive||[]).includes(x)))throw new Error("Conflicting multiple-choice answers.");
        normalized[q.id]=q.options.filter(o=>raw.includes(o));
      }
      if(q.other&&normalized[q.id].includes("Other"))normalized[q.id+"_other"]=safeText_(answers[q.id+"_other"],200);
    }else if(q.type==="text"){normalized[q.id]=safeText_(raw,q.max);}
    else{
      if(raw!==undefined&&raw!==""&&!q.options.includes(raw))throw new Error("Invalid choice.");
      normalized[q.id]=raw||"";
    }
  }
  return normalized;
}
function row_(p,a){
  const out=[new Date().toISOString(),p.submission_id,VERSION,true];
  Q.forEach(q=>{
    const v=a[q.id], multi=q.type==="multi";
    out.push(cell_(multi?(v||[]).join(" | "):v||""));
    if(q.other)out.push(cell_(a[q.id+"_other"]||""));
    if(multi)q.options.forEach(o=>{
      if(!v||!v.length)out.push("");
      else if(v.includes("Prefer not to answer")&&o!=="Prefer not to answer")out.push("");
      else out.push(v.includes(o)?1:0);
    });
  });
  return out;
}
function saveResponse_(p){
  const a=validate_(p);
  const lock=LockService.getScriptLock();
  lock.waitLock(15000);
  try{
    const ss=spreadsheet_(), sh=ensureSheet_(ss,p.mode==="test"?TEST_TAB:RESPONSE_TAB,columns_().map(c=>c.key));
    const count=sh.getLastRow()-1;
    if(count>0&&sh.getRange(2,2,count,1).createTextFinder(p.submission_id).matchEntireCell(true).findNext())return p.submission_id;
    const row=row_(p,a);
    sh.getRange(sh.getLastRow()+1,1,1,row.length).setValues([row]);
    SpreadsheetApp.flush();
    return p.submission_id;
  }finally{lock.releaseLock();}
}
/** Run in editor before deployment. Writes one fictional response to the TEST tab. */
function testAssessment(){
  const p={form:FORM,version:VERSION,mode:"test",submission_id:Utilities.getUuid(),consent:true,answers:{county:"Roane",household:["Parent or caregiver of a child under age 5"],participation_status:"Never participated in WIC",familiarity:"Somewhat familiar",barriers:["Transportation difficulties","Unsure whether I qualify"],barrier_impact:"Moderately",travel_difficulty:"Somewhat difficult",reliable_access:["A smartphone"],solutions:["Transportation assistance","Referrals through trusted community organizations"],partner_comfort:"Very comfortable",additional_feedback:"FICTIONAL TEST — delete after validation."}};
  const id=saveResponse_(p);saveResponse_(p); // Duplicate submission ID should not create another row.
  console.log("Test response saved (duplicate retry suppressed): "+id);
}
function receipt_(success,test){
  const title=success?(test?"Test response saved":"Thank you for your feedback!"):"Your response was not saved";
  const msg=success?(test?"The fictional response was saved to the separate test tab.":"Your survey response has been successfully recorded. Thank you for helping West Virginia WIC improve services."):"Please return to the survey using your browser's Back button and try again later. If the issue continues, notify the survey coordinator. Do not send personal information by email.";
  return HtmlService.createHtmlOutput('<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>body{font-family:Arial,sans-serif;background:#f4f7f5;color:#17363a;padding:24px;line-height:1.5}main{max-width:600px;margin:48px auto;background:white;border-top:6px solid #075361;border-radius:12px;padding:32px;box-shadow:0 4px 18px #103d3810}h1{font-size:1.7rem;color:#075361}</style></head><body><main><h1>'+title+'</h1><p>'+msg+'</p><small>WV WIC · Find a Way. Make a Way.</small></main></body></html>').setTitle(title);
}
function doPost(e){
  try{
    const raw=e&&e.parameter&&e.parameter.payload;
    if(typeof raw!=="string"||raw.length>24000)throw new Error("Invalid request.");
    const p=JSON.parse(raw);
    const mode=PropertiesService.getScriptProperties().getProperty("COLLECTION_MODE");
    if(!["test","live"].includes(mode)||p.mode!==mode)throw new Error("Collection disabled or wrong mode.");
    saveResponse_(p);
    return receipt_(true,mode==="test");
  }catch(err){
    // Avoid logging participant answers or the raw request.
    console.error("Assessment submission failed.");
    return receipt_(false,false);
  }
}
function doGet(){return HtmlService.createHtmlOutput("<h1>WV WIC assessment endpoint</h1><p>This endpoint accepts survey submissions only.</p>");}
