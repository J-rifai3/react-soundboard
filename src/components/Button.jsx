export default function Button(props) {
  const onClick = () => {
    const audio = new Audio(props.sound);
    audio.play();
  }

  return (
    <button className={`button ${props.color}`} onClick={onClick}>
      <span className="button-text"></span>
      <span className="button-number">{props.number}</span>
    </button>
  )
}