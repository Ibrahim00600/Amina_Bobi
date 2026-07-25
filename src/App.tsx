import React from 'react'
import JokeGenerator from './components/JokeGenerator'

export default function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Amina_Bobi — Random Joke Generator</h1>
      </header>
      <main className="app-main">
        <JokeGenerator />
      </main>
      <footer className="app-footer">Built with ❤️ using JokeAPI (https://v2.jokeapi.dev)</footer>
    </div>
  )
}
