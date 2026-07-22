import { useState } from 'react';
import './App.css'

function App() {

  const quotes = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay"
  },
  {
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon"
  },
  {
    text: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford"
  },
  {
    text: "The journey of a thousand miles begins with a single step.",
    author: "Lao Tzu"
  },
  {
    text: "What we think, we become.",
    author: "Buddha"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Happiness depends upon ourselves.",
    author: "Aristotle"
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  }
]

let [currentQuote, setCurrentQuote] = useState(0);

  return(
  <section>
    
    <h1>Random Quote Generator</h1>

    <p className='quote'>{quotes[currentQuote].text}</p>

    <p className="Author">{quotes[currentQuote].author}</p>

    <button className="Previous" onClick={()=>{
      if(currentQuote > 0)
      {setCurrentQuote(currentQuote - 1)}
      else{setCurrentQuote(currentQuote)}
      }}>Previous</button>

    <button className="New" onClick={()=>setCurrentQuote(Math.floor(Math.random() * quotes.length))}>New Quote</button>

    <button className="Next" onClick={()=>{
      if(currentQuote < 14)
        {setCurrentQuote(currentQuote + 1)}
      else{setCurrentQuote(currentQuote)}
      }}>Next</button>
  </section>
  )
}

export default App;