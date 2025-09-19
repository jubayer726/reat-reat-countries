import React, { useState } from 'react';
import './Country.css'

const Countri = ({conuntri}) => {
    // console.log(conuntri);
    const [visited, setvisited] = useState(false)

const handleVisited= () =>{
    // if(visited){
    //     setvisited(false)
    // }
    // else{
    //     setvisited(true)
    // }

    // setvisited(visited? false : true);

    setvisited(!visited)

}

    return (
        <div key={conuntri.cca3.cca3} className={`Country ${visited && 'country-visited'}`}> 
            <img src={conuntri.flags.flags.png} alt={conuntri.flags.flags.alt} />
            <h2>Name: {conuntri.name.common}</h2>
            <p>population: {conuntri.population.population}</p>
            <p>Area: {conuntri.area.area} {conuntri.area.area > 300000? "- Big Country" : "- Small Country"}</p>
            <button className='btn' onClick={handleVisited}>{visited ? "Visited": "Not visited"}</button>

        </div>
    );
};

export default Countri;