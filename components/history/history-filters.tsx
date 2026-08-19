"use client"
import { Search, Download } from "lucide-react";

interface Props{
 search:string;
 setSearch:(
  value:string
 )=>void;
 provider:string;
 setProvider:(
  value:string
 )=>void;
 decision:string;
 setDecision:(
  value:string
 )=>void;
}

export default function HistoryFilters({
 search,
 setSearch,
 provider,
 setProvider,
 decision,
 setDecision,
}:Props) {
return ( <div className="mb-8 rounded-3xl bg-white p-6 shadow-sm">

  <div className="grid gap-4 lg:grid-cols-5">

    <div className="relative lg:col-span-2">

      <Search
        size={18}
        className="absolute left-4 top-4 text-slate-400"
      />

      <input
        value={search}
        onChange={(e)=>{
          setSearch(e.target.value)
        }}
        type="text"
        placeholder="Search candidate or certificate..."
        className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
      />

    </div>

    <select 
    value={provider}
    onChange={(e)=>{
      setProvider(
        e.target.value
      )
    }}
    className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">

      <option value="">All Providers</option>
      <option value="coursera">Coursera</option>
      <option value="udemy">Udemy</option>

    </select>

    <select 
    value={decision}
    onChange={(e)=>{
      setDecision(e.target.value);
    }}
    className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">

      <option value="">All Decisions</option>
      <option value="GENUINE">Genuine</option>
      <option value="SUSPICIOUS">Suspicious</option>
      <option value="FAKE">Fraudulent</option>

    </select>

    <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700">

      <Download size={18} />

      Export

    </button>

  </div>

</div>


);
}
