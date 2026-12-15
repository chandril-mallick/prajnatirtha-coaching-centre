"use client";
import {useState} from "react";import {useSearchParams} from "next/navigation";
const courses=[["foundation","Class 5–8 Foundation",800],["secondary","Class 9–10 Board Batch",1000],["science","Physics • Chemistry • Biology",1500],["hs","Class 11–12 All Subjects",1500],["english","Spoken English",1000],["speaking","Public Speaking & Interview Prep",1200]] as const;
export default function Checkout(){
const q=useSearchParams().get("course");
const [id,setId]=useState<string>(courses.find(c=>c[0]===q)?.[0]||"secondary");
const course=courses.find(c=>c[0]===id)!;const total=course[2]+500;
const [pay,setPay]=useState("PhonePe"),[name,setName]=useState(""),[mobile,setMobile]=useState(""),[state,setState]=useState<"form"|"processing"|"done">("form");
const submit=()=>{if(!name||!/^[6-9]\d{9}$/.test(mobile)){alert("Enter student name and valid 10-digit mobile.");return}setState("processing");setTimeout(()=>setState("done"),1400)};
return <main className="min-h-screen bg-[#FFFBF2] font-sans text-[#0B1F4A]">
<header className="bg-[#0B1F4A] px-5 py-3 flex items-center justify-between"><a href="/"><img src="/logo-light.svg" className="h-14" alt="Prajnatirtha"/></a><span className="text-white font-bold hidden sm:block">Secure Demo Checkout</span></header>
<div className="max-w-5xl mx-auto px-5 py-10">
{state==="done"?<div className="bg-white rounded-[2rem] p-8 text-center border">
<p className="text-6xl">✅</p><h1 className="text-3xl font-extrabold mt-4">Payment Approved Successfully 🎉</h1>
<p className="text-slate-600 mt-3">{name} · {course[1]} · ₹{total} via {pay}</p>
<p className="mt-2 font-mono text-sm">Transaction ID: PRJ{Date.now().toString().slice(-8)}</p>
<p className="mt-4">Welcome to Prajnatirtha! Confirm your batch timing on WhatsApp and bring a notebook to your first class.</p>
<div className="flex flex-wrap justify-center gap-3 mt-7"><a target="_blank" href={`https://wa.me/917044373265?text=${encodeURIComponent(`Hello Sir, I enrolled ${name} in ${course[1]}. Please confirm batch timing.`)}`} className="bg-[#128C4A] text-white px-7 py-4 rounded-full font-bold">Confirm on WhatsApp</a><a href="/" className="border px-7 py-4 rounded-full font-bold">Go Home</a></div></div>:
<div className="grid lg:grid-cols-[1fr_340px] gap-8">
<div className="space-y-8">
<div><h1 className="text-3xl font-extrabold">Enroll Now</h1><p className="text-slate-600 mt-1">Demo checkout preview — no real money is charged and nothing is stored. Final fee confirmed by the centre.</p></div>
<section className="bg-white border rounded-[2rem] p-6"><h2 className="font-extrabold text-xl mb-4">1. Choose course</h2>
<select value={id} onChange={e=>setId(e.target.value)} className="w-full border rounded-xl px-4 py-4">{courses.map(c=><option key={c[0]} value={c[0]}>{c[1]} — ₹{c[2]}/month</option>)}</select></section>
<section className="bg-white border rounded-[2rem] p-6 space-y-4"><h2 className="font-extrabold text-xl">2. Student details</h2>
<input placeholder="Student name" className="w-full border rounded-xl px-4 py-3" onChange={e=>setName(e.target.value)}/>
<input placeholder="10-digit mobile / WhatsApp" className="w-full border rounded-xl px-4 py-3" onChange={e=>setMobile(e.target.value)}/></section>
<section className="bg-white border rounded-[2rem] p-6"><h2 className="font-extrabold text-xl mb-4">3. Payment method</h2>
<div className="grid sm:grid-cols-2 gap-3">{[["PhonePe","🟣 PhonePe"],["Google Pay","G Pay"],["UPI","UPI · Paytm / BHIM"],["Card","💳 Debit / Credit Card"]].map(m=>
<button key={m[0]} onClick={()=>setPay(m[0])} className={`border rounded-2xl p-5 text-left font-extrabold ${pay===m[0]?"border-[#C9A227] bg-[#FFFBF2] ring-2 ring-[#f3e5b8]":""}`}>{m[1]}<span className="block text-sm font-normal text-slate-500 mt-1">Pay ₹{total} with {m[0]}</span></button>)}</div>
<p className="text-slate-600 mt-4">Open {pay} → scan / confirm amount ₹{total} → enter PIN → payment approved.</p></section>
</div>
<aside className="bg-[#0B1F4A] text-white rounded-[2rem] p-6 h-fit lg:sticky lg:top-6">
<h2 className="font-extrabold text-xl">Order summary</h2>
<div className="space-y-3 mt-5 text-slate-200"><p className="flex justify-between"><span>{course[1]}</span><b>₹{course[2]}</b></p><p className="flex justify-between"><span>Admission fee</span><b>₹500</b></p><p className="flex justify-between border-t border-white/25 pt-3 text-white text-lg"><span>Pay today</span><b>₹{total}</b></p></div>
<button disabled={state==="processing"} onClick={submit} className="w-full bg-[#C9A227] text-[#0B1F4A] py-4 rounded-full font-extrabold mt-7 disabled:opacity-60">{state==="processing"?`Processing with ${pay}…`:`Pay ₹${total} with ${pay}`}</button>
<p className="text-slate-300 text-sm mt-4">Demo only. No real charge, no card/UPI details collected.</p></aside>
</div>}
</div></main>}
