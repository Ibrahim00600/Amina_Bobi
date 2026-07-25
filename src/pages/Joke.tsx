import React from 'react'
import JokeGenerator from '../components/JokeGenerator'

export default function JokePage(){
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Random Joke Generator</h1>
      <div className="card">
        <JokeGenerator />
      </div>
    </div>
  )
}
