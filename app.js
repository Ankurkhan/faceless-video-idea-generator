const DATA = {
  funny: {
    hooks:["POV: the calendar says Monday again","When the chai finishes before the work starts","My phone battery has better timing than me"],
    props:["a cup of chai and a wall calendar","a phone, charger and alarm clock","a notebook and three pens"],
    twists:["the last pen works only after the meeting ends","the alarm rings on the holiday, not the workday","the chai refill arrives exactly when guests leave"]
  },
  surprise: {
    hooks:["Wait for the last second","This box was not supposed to open","Nobody expected what was under the notebook"],
    props:["a small box and sticky notes","an envelope and a coin","a bag with three compartments"],
    twists:["the missing item was in the first pocket all along","the note says: check behind you","the coin lands on its edge"]
  },
  relatable: {
    hooks:["Every student knows this moment","That one drawer in every house","When you remember the task at midnight"],
    props:["study notes and a highlighter","a drawer full of cables","a phone and a to-do list"],
    twists:["the highlighted line is the only one not in the test","the needed cable is the shortest one","the task was already done yesterday"]
  }
};
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
let current = "";
function generate(){
  const mood=document.querySelector("#mood").value, d=DATA[mood];
  const hook=pick(d.hooks), props=pick(d.props), twist=pick(d.twists);
  current = `Hook (0-2s): ${hook}\nProps: ${props}\nSetup (2-8s): Show the problem using only your hands.\nTwist (8-12s): ${twist}.\nEnding (12-15s): Freeze on the reaction text.\nCaption: ${hook} 😅 #shorts #faceless #relatable`;
  document.querySelector("#output").textContent=current;
}
document.querySelector("#generate").addEventListener("click",generate);
document.querySelector("#copy").addEventListener("click",async()=>{
  if(current) await navigator.clipboard.writeText(current);
});
generate();
