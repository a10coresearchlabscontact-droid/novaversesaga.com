import assert from "node:assert/strict";
import {selectExperience as pick,readPreference,writePreference,experiencePath,MUSIC_KEY,EFFECTS_KEY} from "../core/hub.mjs";
const cases=[
 [{width:390,portrait:true,touch:true},"mobile"],
 [{width:430,portrait:true},"mobile"],
 [{width:768,portrait:true,touch:true},"mobile"],
 [{width:900,portrait:true},"mobile"],
 [{width:901,portrait:true},"desktop"],
 [{width:1440,portrait:false},"desktop"],
 [{width:844,portrait:false,touch:true},"desktop"],
 [{width:500,portrait:false,touch:true},"mobile"],
 [{width:390,portrait:true,preference:"desktop"},"desktop"],
 [{width:1440,portrait:false,preference:"mobile"},"mobile"]
];
for (const [input,expected] of cases) assert.equal(pick(input),expected);
assert.throws(()=>pick({width:0,portrait:true}),RangeError);
const values=new Map();const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
assert.equal(readPreference(storage,MUSIC_KEY,"false"),"false");
assert.equal(writePreference(storage,MUSIC_KEY,true),true);
assert.equal(readPreference(storage,MUSIC_KEY,"false"),"true");
assert.equal(readPreference(storage,EFFECTS_KEY,"true"),"true");
const denied={getItem(){throw Error("denied")},setItem(){throw Error("denied")}};
assert.equal(readPreference(denied,MUSIC_KEY,"false"),"false");
assert.equal(writePreference(denied,MUSIC_KEY,true),false);
assert.equal(experiencePath("desktop"),"./desktop/home.html");
assert.equal(experiencePath("mobile"),"./home.html");
assert.throws(()=>experiencePath("invalid"),RangeError);
console.log("PASS: 20 assertions (routing, preferences, restricted storage)");
