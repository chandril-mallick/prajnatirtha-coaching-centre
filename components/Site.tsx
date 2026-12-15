"use client";
import {useEffect,useState} from "react";
const phone="07044373265", wa="https://wa.me/917044373265";
const courses=[
{id:"foundation",cat:"Foundation",title:"Class 5–8 Foundation",desc:"All subjects, strong basics, homework discipline and regular tests.",price:800},
{id:"secondary",cat:"Secondary",title:"Class 9–10 Board Batch",desc:"All subjects for all boards with chapter tests and revision.",price:1000},
{id:"science",cat:"Class 11–12",title:"Physics • Chemistry • Biology",desc:"Specialised science teachers, numerical practice and board preparation.",price:1500},
{id:"hs",cat:"Class 11–12",title:"Class 11–12 All Subjects",desc:"Everything except Commerce — complete higher-secondary support.",price:1500},
{id:"english",cat:"Skills",title:"Spoken English",desc:"Speaking confidence, grammar in use and everyday communication.",price:1000},
{id:"speaking",cat:"Skills",title:"Public Speaking & Interview Prep",desc:"Presentation, confidence and interview readiness.",price:1200}];
const reviews=[["Shreya","Very good teaching and personal attention for every student."],["Biplab","Concepts are explained clearly. Best coaching in this area."],["Sagar","Teachers are supportive and regular tests help a lot."],["Bhagabaty","My child improved a lot after joining Prajnatirtha."]];
const faqs=[["Which classes do you teach?","Class 5 to 12, all boards."],["Do you teach Physics, Chemistry and Biology?","Yes, for Class 11–12 with specialised teachers."],["Is Commerce available in Class 11–12?","Class 11–12 covers all subjects except Commerce."],["What are the timings?","Open daily 7 AM – 10 PM. Batch timing is confirmed on enquiry."],["How can I enquire?","Call or WhatsApp 07044373265, or use the admission form below."]];
function H({k,t,s}:{k:string,t:string,s?:string}){return <div className="mb-8"><p className="text-[#B8911F] font-bold tracking-[.25em] text-xs">{k}</p><h2 className="text-3xl md:text-5xl font-extrabold mt-2">{t}</h2>{s&&<p className="text-slate-600 mt-3 max-w-2xl">{s}</p>}</div>}
export default function Site(){
const [onboard,setOnboard]=useState(true),[step,setStep]=useState(0),[filter,setFilter]=useState("All"),[faq,setFaq]=useState(""),[open,setOpen]=useState(-1),[form,setForm]=useState({name:"",cls:"Class 10",course:courses[1].title,guardian:"",mobile:""}),[done,setDone]=useState(false);
useEffect(()=>{if(localStorage.getItem("praj-onboard"))setOnboard(false)},[]);
const close=()=>{localStorage.setItem("praj-onboard","1");setOnboard(false)};
const list=filter==="All"?courses:courses.filter(c=>c.cat===filter);
return <main className="font-sans">
{onboard&&<div className="fixed inset-0 z-[80] bg-[#0B1F4A] text-white flex flex-col items-center justify-center p-6 text-center">
<img src="/logo-light.svg" className="w-72 max-w-[85vw]" alt="Prajnatirtha Coaching Centre"/>
<h1 className="text-3xl md:text-5xl font-extrabold mt-8">{["Learn Strong. Score Higher.","Class 5–12 • All Boards","Your Success Starts Here"][step]}</h1>
<p className="text-slate-300 mt-3">{["Specialised teachers with 10+ years of experience.","Physics, Chemistry, Biology, Spoken English and more.","5.0★ rated by 53 Google reviews."][step]}</p>
<div className="flex gap-2 mt-8">{[0,1,2].map(i=><span key={i} className={`h-2 w-8 rounded ${i===step?"bg-[#C9A227]":"bg-white/30"}`}/>)}</div>
<div className="flex gap-3 mt-8"><button onClick={close} className="px-5 py-3 border border-white/40 rounded-full">Skip</button>
{step<2?<button onClick={()=>setStep(step+1)} className="px-7 py-3 bg-[#C9A227] text-[#0B1F4A] font-bold rounded-full">Continue →</button>:<><a href="#courses" onClick={close} className="px-7 py-3 bg-[#C9A227] text-[#0B1F4A] font-bold rounded-full">Explore Courses</a><a href="#admission" onClick={close} className="px-7 py-3 bg-white text-[#0B1F4A] font-bold rounded-full">Admission Enquiry</a></>}</div></div>}

<header className="hidden lg:flex sticky top-0 z-50 bg-white border-b items-center justify-between px-10 py-2">
<img src="/logo.svg" className="h-16" alt="Prajnatirtha"/>
<nav className="flex gap-7 font-semibold">{["About","Courses","Results","Gallery","Reviews","FAQ","Contact"].map(x=><a key={x} href={"#"+x.toLowerCase()}>{x}</a>)}</nav>
<a href="/checkout" className="bg-[#C9A227] px-6 py-3 rounded-full font-bold">Enroll Now</a></header>
<div className="lg:hidden flex justify-center py-3 bg-white"><img src="/logo.svg" className="h-14" alt="Prajnatirtha"/></div>

<section id="home" className="bg-[#0B1F4A] text-white">
<div className="max-w-7xl mx-auto px-5 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
<div><span className="bg-white text-[#0B1F4A] px-4 py-2 rounded-full font-bold text-sm">★ 5.0 · 53 Google Reviews</span>
<h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-6">Strong Concepts.<br/><span className="text-[#E7C65A]">Bright Results.</span></h1>
<p className="text-slate-200 text-lg mt-5">Class 5–12 coaching for all boards in Madhyamgram — specialised teachers, 10+ years of experience, and personal attention for every student.</p>
<div className="flex flex-wrap gap-3 mt-8"><a href="/checkout" className="bg-[#C9A227] text-[#0B1F4A] px-7 py-4 rounded-full font-extrabold">Enroll Now →</a><a href={wa} className="bg-[#128C4A] px-7 py-4 rounded-full font-bold">WhatsApp Us</a></div>
<div className="grid grid-cols-3 gap-4 mt-10 border-t border-white/20 pt-6 text-center"><div><b className="text-2xl">5–12</b><p className="text-slate-300 text-sm">Classes</p></div><div><b className="text-2xl">10+</b><p className="text-slate-300 text-sm">Years Teachers</p></div><div><b className="text-2xl">2018</b><p className="text-slate-300 text-sm">Established</p></div></div></div>
<img src="/images/hero.jpg" className="w-full h-[420px] object-cover rounded-[2rem]" alt="Students learning at Prajnatirtha"/>
</div></section>

<section id="about" className="max-w-7xl mx-auto px-5 py-16 grid lg:grid-cols-2 gap-10 items-center">
<div><H k="ABOUT US" t="A trusted place to learn, since 2018" s="Prajnatirtha Coaching Centre helps students build clear concepts, disciplined study habits and exam confidence — from Class 5 foundation to Class 12 boards."/>
<ul className="space-y-3 font-semibold">{["✓ All boards — CBSE, ICSE, WBBSE & more","✓ Specialised subject teachers","✓ Regular tests, revision & doubt clearing","✓ Spoken English, public speaking & interview prep"].map(x=><li key={x}>{x}</li>)}</ul></div>
<img src="/images/science.jpg" className="w-full h-96 object-cover rounded-[2rem]" alt="Science classroom"/>
</section>

<section id="courses" className="bg-white py-16"><div className="max-w-7xl mx-auto px-5">
<H k="COURSES" t="Choose your course" s="Indicative monthly fee shown. Final fee and batch timing confirmed by the centre on enquiry."/>
<div className="flex gap-2 flex-wrap mb-6">{["All","Foundation","Secondary","Class 11–12","Skills"].map(f=><button key={f} onClick={()=>setFilter(f)} className={`px-5 py-2 rounded-full font-bold ${filter===f?"bg-[#0B1F4A] text-white":"bg-[#FFFBF2] border"}`}>{f}</button>)}</div>
<div className="divide-y border-y">{list.map(c=><div key={c.id} className="py-6 grid md:grid-cols-[1fr_auto] gap-4 items-center">
<div><p className="text-[#B8911F] font-bold text-xs tracking-widest">{c.cat.toUpperCase()}</p><h3 className="text-2xl font-extrabold mt-1">{c.title}</h3><p className="text-slate-600 mt-1">{c.desc}</p></div>
<div className="flex md:flex-col items-center gap-3"><b className="text-xl">₹{c.price}/month</b><a href={`/checkout?course=${c.id}`} className="bg-[#C9A227] px-6 py-3 rounded-full font-bold">Enroll Now</a></div></div>)}</div>
</div></section>

<section className="max-w-7xl mx-auto px-5 py-16"><H k="HOW WE TEACH" t="Simple method. Serious results."/>
<div className="grid md:grid-cols-4 gap-8">{[["01","Understand","Concepts explained in simple language."],["02","Practise","Daily practice and homework discipline."],["03","Test","Chapter tests and board-pattern exams."],["04","Revise","Doubt clearing and final revision."]].map(x=><div key={x[0]} className="border-l-4 border-[#C9A227] pl-4"><b className="text-[#B8911F]">{x[0]}</b><h3 className="font-extrabold text-xl mt-1">{x[1]}</h3><p className="text-slate-600">{x[2]}</p></div>)}</div>
<div className="mt-14 grid md:grid-cols-3 gap-6 text-lg font-semibold">{["Personal attention","Specialised teachers","Regular parent updates","Affordable fees","All boards covered","Confidence building"].map(x=><p key={x}>✓ {x}</p>)}</div></section>

<section id="results" className="bg-[#0B1F4A] text-white py-16"><div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-10 items-center">
<div><p className="text-[#E7C65A] font-bold tracking-[.25em] text-xs">RESULTS</p><h2 className="text-4xl font-extrabold mt-2">Our toppers make us proud</h2>
<div className="grid grid-cols-3 gap-4 mt-8 text-center">{[588,574,562].map(n=><div key={n} className="border border-white/25 rounded-2xl py-6"><b className="text-4xl text-[#E7C65A]">{n}</b><p className="text-slate-300">Marks</p></div>)}</div>
<p className="text-slate-300 mt-4">Top scores from our student result poster.</p></div>
<img src="/images/toppers.jpg" className="w-full h-96 object-cover rounded-[2rem]" alt="Student toppers"/></div></section>

<section id="gallery" className="max-w-7xl mx-auto px-5 py-16"><H k="GALLERY" t="Life at Prajnatirtha"/>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
{[["/images/spoken.jpg","Spoken English & Public Speaking"]].map(x=><figure key={x[0]} className="col-span-2"><img src={x[0]} className="w-full h-72 object-cover rounded-2xl" alt={x[1]}/><figcaption className="font-semibold mt-2">{x[1]}</figcaption></figure>)}
<div className="bg-[#C9A227] rounded-2xl p-6 flex flex-col justify-center"><b className="text-4xl">5.0★</b><p className="font-semibold">53 Google reviews</p></div>
<div className="bg-[#0B1F4A] text-white rounded-2xl p-6 flex flex-col justify-center"><b className="text-3xl">7 AM–10 PM</b><p>Open every day</p></div>
</div></section>

<section id="reviews" className="bg-white py-16"><div className="max-w-7xl mx-auto px-5">
<H k="GOOGLE REVIEWS" t="Parents & students trust us" s="5.0★ average from 53 Google reviews."/>
<div className="rail">{reviews.map(r=><article key={r[0]} className="min-w-[82vw] sm:min-w-[360px] border rounded-3xl p-6"><p className="text-[#C9A227] text-xl">★★★★★</p><p className="text-lg mt-3">“{r[1]}”</p><b className="block mt-4">{r[0]}</b><span className="text-slate-500 text-sm">Google review</span></article>)}</div>
<a className="inline-block mt-6 font-bold underline" href="https://www.google.com/maps/search/Prajnatirtha+Coaching+Centre+Madhyamgram" target="_blank">Read Reviews on Google →</a></div></section>

<section id="faq" className="max-w-4xl mx-auto px-5 py-16"><H k="FAQ" t="Questions, answered"/>
<input value={faq} onChange={e=>setFaq(e.target.value)} placeholder="Search FAQs…" className="w-full border rounded-full px-5 py-4 bg-white mb-4"/>
{faqs.filter(f=>(f[0]+f[1]).toLowerCase().includes(faq.toLowerCase())).map((f,i)=><div key={f[0]} className="border-b"><button onClick={()=>setOpen(open===i?-1:i)} className="w-full text-left py-5 font-bold flex justify-between">{f[0]}<span>{open===i?"−":"+"}</span></button>{open===i&&<p className="pb-5 text-slate-600">{f[1]}</p>}</div>)}
</section>

<section id="admission" className="bg-[#0B1F4A] text-white py-16"><div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-12">
<div><p className="text-[#E7C65A] font-bold tracking-[.25em] text-xs">ADMISSION</p><h2 className="text-4xl font-extrabold mt-2">Start with a simple enquiry</h2>
<ol className="mt-8 space-y-4 text-lg">{["Choose a course","Share student details","We confirm batch & fee on WhatsApp","Join your first class"].map((x,i)=><li key={x}><b className="text-[#E7C65A]">{i+1}.</b> {x}</li>)}</ol>
<a href="/checkout" className="inline-block mt-8 bg-[#C9A227] text-[#0B1F4A] px-7 py-4 rounded-full font-extrabold">Enroll Now & Preview Payment →</a></div>
<div className="bg-white text-[#0B1F4A] rounded-[2rem] p-6">
{done?<div className="text-center py-10"><p className="text-5xl">✅</p><h3 className="text-2xl font-extrabold mt-4">Enquiry ready!</h3><p className="text-slate-600 mt-2">Send it on WhatsApp to confirm your batch.</p><a target="_blank" href={`${wa}?text=${encodeURIComponent(`Hello Sir, admission enquiry for ${form.name}, ${form.cls}, ${form.course}. Guardian: ${form.guardian}, Mobile: ${form.mobile}`)}`} className="inline-block mt-6 bg-[#128C4A] text-white px-7 py-4 rounded-full font-bold">Send on WhatsApp</a></div>:
<form onSubmit={e=>{e.preventDefault();if(form.name&&/^[6-9]\d{9}$/.test(form.mobile))setDone(true);else alert("Please enter student name and a valid 10-digit mobile number.")}} className="space-y-4">
<h3 className="text-2xl font-extrabold">Admission Enquiry</h3>
<input required placeholder="Student name" className="w-full border rounded-xl px-4 py-3" onChange={e=>setForm({...form,name:e.target.value})}/>
<select className="w-full border rounded-xl px-4 py-3" onChange={e=>setForm({...form,cls:e.target.value})}>{[5,6,7,8,9,10,11,12].map(n=><option key={n}>Class {n}</option>)}</select>
<select className="w-full border rounded-xl px-4 py-3" onChange={e=>setForm({...form,course:e.target.value})}>{courses.map(c=><option key={c.id}>{c.title}</option>)}</select>
<input placeholder="Parent / guardian name" className="w-full border rounded-xl px-4 py-3" onChange={e=>setForm({...form,guardian:e.target.value})}/>
<input required placeholder="10-digit mobile / WhatsApp" className="w-full border rounded-xl px-4 py-3" onChange={e=>setForm({...form,mobile:e.target.value})}/>
<button className="w-full bg-[#0B1F4A] text-white py-4 rounded-full font-extrabold">Continue →</button></form>}
</div></div></section>

<section id="contact" className="max-w-7xl mx-auto px-5 py-16"><H k="CONTACT" t="Visit us in Madhyamgram"/>
<div className="grid lg:grid-cols-2 gap-10"><div className="space-y-5 text-lg">
<p>📍 <b>Address</b><br/>Humaipur Road, Sarat Kanan, Patuli, Shibtala, Madhyamgram, Kolkata 700155</p>
<p>📞 <b>Phone / WhatsApp</b><br/><a className="font-bold" href="tel:+917044373265">{phone}</a></p>
<p>🕖 <b>Hours</b><br/>Open daily · 7:00 AM – 10:00 PM</p>
<div className="flex gap-3"><a href="tel:+917044373265" className="bg-[#0B1F4A] text-white px-6 py-3 rounded-full font-bold">Call Now</a><a href={wa} className="bg-[#128C4A] text-white px-6 py-3 rounded-full font-bold">WhatsApp</a><a target="_blank" href="https://www.google.com/maps/search/Prajnatirtha+Coaching+Centre+Madhyamgram+700155" className="border px-6 py-3 rounded-full font-bold">Directions →</a></div></div>
<iframe title="Map" className="w-full h-80 rounded-[2rem] border" loading="lazy" src="https://www.google.com/maps?q=Prajnatirtha%20Coaching%20Centre%20Madhyamgram%20700155&output=embed"/></div></section>

<footer className="bg-[#071633] text-white py-12"><div className="max-w-7xl mx-auto px-5 grid md:grid-cols-3 gap-8">
<img src="/logo-light.svg" className="h-20" alt="Prajnatirtha"/>
<div>{courses.map(c=><a key={c.id} href={`/checkout?course=${c.id}`} className="block py-1 text-slate-300">{c.title}</a>)}</div>
<div className="text-slate-300"><p>Humaipur Road, Madhyamgram 700155</p><p className="mt-2">{phone}</p><p className="mt-2">Daily 7 AM – 10 PM</p></div></div>
<p className="text-center text-slate-400 mt-10 text-sm">© Prajnatirtha Coaching Centre · Estd. 2018</p></footer>

<nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#0B1F4A] text-white" style={{paddingBottom:"env(safe-area-inset-bottom)"}}>
<div className="grid grid-cols-5 text-center text-[11px] font-bold">
<a href="#home" className="py-3">⌂<br/>Home</a><a href="#courses" className="py-3">▦<br/>Courses</a>
<a href="/checkout" className="relative"><span className="absolute left-1/2 -translate-x-1/2 -top-5 bg-[#C9A227] text-[#0B1F4A] w-14 h-14 rounded-full flex items-center justify-center text-xs font-extrabold border-4 border-[#FFFBF2]">Enroll</span><span className="block pt-10 pb-2">Now</span></a>
<a href="#gallery" className="py-3">▧<br/>Gallery</a><a href={wa} className="py-3">✆<br/>WhatsApp</a></div></nav>
</main>}
