const $=s=>document.querySelector(s);
const chat=$("#chat"), statusText=$("#statusText"), mic=$("#mic"), micLabel=$("#micLabel");
let recognition=null, listening=false;
function addMessage(who,text){const el=document.createElement("div");el.className="msg "+(who==="YOU"?"user":"jarvis");const b=document.createElement("b");b.textContent=who;const p=document.createElement("p");p.textContent=text;el.append(b,p);chat.append(el);chat.scrollTop=chat.scrollHeight}
function speak(text){if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.96;u.pitch=.82;const voices=speechSynthesis.getVoices();const v=voices.find(x=>/en-US/i.test(x.lang)&&/male|david|mark|guy/i.test(x.name))||voices.find(x=>/en-US/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u)}
async function respond(text){
 const q=text.trim();if(!q)return;addMessage("YOU",q);$("#prompt").value="";statusText.textContent="Processing your request…";
 const lower=q.toLowerCase();let answer="";
 if(/\b(time|clock)\b/.test(lower))answer="The time is "+new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})+".";
 else if(/\b(date|day)\b/.test(lower))answer="Today is "+new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})+".";
 else if(lower.includes("what can you do")||lower.includes("capabilities"))answer="I can tell you the time and date, open selected websites, and speak replies. Connect an AI backend to enable open-ended AI conversations.";
 else if(lower.includes("open youtube")){answer="Opening YouTube.";window.open("https://www.youtube.com","_blank","noopener");}
 else if(lower.includes("open google")){answer="Opening Google.";window.open("https://www.google.com","_blank","noopener");}
 else {
   try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q})});if(!r.ok)throw Error("API unavailable");const d=await r.json();answer=d.reply||"I couldn't generate a response."}
   catch(e){answer="I heard you. My AI brain is not connected yet. Set up the optional secure backend described in README to enable intelligent answers."}
 }
 addMessage("JARVIS",answer);statusText.textContent="Standing by for your next command.";speak(answer)
}
$("#composer").addEventListener("submit",e=>{e.preventDefault();respond($("#prompt").value)});
document.querySelectorAll("[data-q]").forEach(b=>b.addEventListener("click",()=>respond(b.dataset.q)));
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){recognition=new SR();recognition.lang="en-US";recognition.interimResults=false;recognition.maxAlternatives=1;recognition.onresult=e=>respond(e.results[0][0].transcript);recognition.onerror=()=>{statusText.textContent="Voice input unavailable. Check microphone permission.";};recognition.onend=()=>{listening=false;mic.classList.remove("listening");micLabel.textContent="TAP TO SPEAK"}}
mic.addEventListener("click",()=>{if(!recognition){statusText.textContent="Speech recognition is not supported in this browser. Try Chrome.";return}if(listening){recognition.stop();return}try{recognition.start();listening=true;mic.classList.add("listening");micLabel.textContent="LISTENING…";statusText.textContent="I'm listening."}catch(e){statusText.textContent="Allow microphone access and try again."}});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
