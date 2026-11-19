const callme = ".......I am a React component";
const shaka = "None of your business";

function Card(){
  return(
    <div className="card">
    <h1 className="shaka">{shaka}</h1>
    <h2 className="callme">{callme}</h2>

  </div>
  );
}

export default Card;