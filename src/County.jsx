import React, { use } from 'react';
import Countri from '../Countries/countri';
import './grid.css';


const County = ({fetchPromices}) => { 
    const countriesData =use(fetchPromices)
    const countries = countriesData.countries;
    return (
        <div className='header'>
            <h2> Countries: {countries.length}</h2>
            <div className='grid'>
                {
                countries.map(conuntri=><Countri conuntri={conuntri}></Countri>)
                }
            </div>
        </div>
    );
};

export default County;