import React, { Suspense } from 'react';
import County from './County';

const fetchPromices = fetch('https://openapi.programming-hero.com/api/all')
.then((res)=>res.json())

const App = () => {
  return (
    <>
      <Suspense fallback={<h3>Loading....</h3>}>
        <h2>Welcome to my web</h2>
        <County fetchPromices={fetchPromices}></County>
      </Suspense>
    </>
  );
};

export default App;