import reactLogo from './assets/react.svg'

export default function HitButton({count,handleCLick}){
	return(
		<div className="mt-3">
	        <div className="mt-2 text-center">
	          <img className="img-fluid w-20" src={reactLogo} />
	        </div>
	        <div className="mt-2 text-center">
	          <button className="btn btn-success" onClick={handleCLick}>HIT BUTTON ({count})</button>
	        </div>  
	      </div>
	)
};