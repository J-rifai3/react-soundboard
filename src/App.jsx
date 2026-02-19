import Button from './components/Button'

export default function App() {
  return (
    <>
      <div className="app">
        <h1>React Soundboard</h1>
      </div>
      <div className="button-container">
        <Button 
          text="Button 1" 
          color="red"
          sound="../src/audio/1.mp3"
          number="1"
        />
        <Button 
          text="Button 2" 
          color="green"
          sound="../src/audio/2.mp3"
          number="2"
        />
        <Button 
          text="Button 3" 
          color="blue"
          sound="../src/audio/3.mp3"
          number="3"
        />
        <Button 
          text="Button 4" 
          color="yellow"
          sound="../src/audio/4.mp3"
          number="4"
        />
        <Button 
          text="Button 5" 
          color="purple"
          sound="../src/audio/5.mp3"
          number="5"
        />
        <Button 
          text="Button 6" 
          color="orange"
          sound="../src/audio/6.mp3"
          number="6"
        />
        <Button 
          text="Button 7" 
          color="pink"
          sound="../src/audio/7.mp3"
          number="7"
        />
        <Button 
          text="Button 8" 
          color="brown"
          sound="../src/audio/8.mp3"
          number="8"
        />
        <Button 
          text="Button 9" 
          color="gray"
          sound="../src/audio/9.mp3"
          number="9"
        />
      </div>
    </>
  )
}