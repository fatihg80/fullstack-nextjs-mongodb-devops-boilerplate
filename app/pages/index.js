import { useEffect, useState } from "react";

export default function Home(){
  const [status,setStatus]=useState("checking...");
  useEffect(()=>{
    fetch("/api/health").then(r=>r.json()).then(d=>setStatus(`${d.status} (db: ${d.db||"n/a"})`)).catch(()=>setStatus("error"));
  },[]);
  return (
    <main style={{padding:24,fontFamily:"system-ui"}}>
      <h1>Fullstack Next.js + Mongo — DevOps Monorepo</h1>
      <p>Status: <b>{status}</b></p>
      <ul>
        <li>MongoDB via Atlas or local container</li>
        <li>CI via GitHub Actions</li>
        <li>Terraform + Ansible + Kubernetes + Monitoring</li>
      </ul>
    </main>
  );
}
