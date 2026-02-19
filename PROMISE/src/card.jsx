import reactLogo from './assets/react.svg'

function Card(){
  const [movies,setMovies] = useState([]);

  return(
    <div className="mt-3">
        <div className="card" style={{width: "18rem"}}>
          <img src={reactLogo} className="card-img-top" alt="..."/>
          <div className="card-body">
            <h5 className="card-title">Card title</h5>
            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
            <a className="btn btn-primary">Go somewhere</a>
          </div>
        </div>
      </div>
 )}; 

export default Card