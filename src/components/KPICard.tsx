import React from 'react'

export default function KPICard({title,value,delta}:{title:string;value:string;delta?:string}){
  return (
    <div className="card">
      <p className="text-sm text-gray-500">{title}</p>
      <div className="mt-2 flex items-baseline justify-between">
        <h3 className="text-2xl font-semibold">{value}</h3>
        {delta && <span className="text-sm text-green-600">{delta}</span>}
      </div>
    </div>
  )
}
