import { Suspense } from 'react';
import { Canvas }  from '@react-three/fiber';

import Loader from '../components/Loader';
import Retro from '../models/Retro';



{/* className="absolute top-28 left-0 right-0 z-10 flex items center justify-center" */}

const Home = () => {
  const adjustRetroForScreenSize = () => {
    let screenScale = null;
    let screenPosition = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];

    if (window.innerWidth < 640) { // Small screens
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [1, 1, 1];
    }
    return [screenScale, screenPosition, rotation];
  }

  const [retroScale, retroPosition, rotation] = adjustRetroForScreenSize();

  return (
    <section className="w-full h-screen flex flex-col justify-center items-center text-center relative">
      {/* <article>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Salut, je suis Ilias</h2>
        <p className=" text-base sm:text-lg md:text-xl mb-6">
          Développeur web freelance spécialisé en React, Tailwind, Node & MongoDB.
        </p>

        <a href="/projects" 
          className="px-6 py-2 sm:px-8 sm:py-3 bg-blue-600 rounded hover:bg-blue-700 transition " 
        >
        Voir mes projets →
        </a>
      </article> */}

      <Canvas 
        className="w-full h-screen bg-transparent"
        camera={{ near: 0.1, far:1000 }}
      >
        {/* 3D content goes here */}
        <Suspense fallback={ <Loader /> }>  
          <directionalLight />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <spotLight position={[-10, -10, -10]} angle={0.3} />
          <hemisphereLight skyColor={0xffffbb} groundColor={0x080820} intensity={0.5} />

          <Retro 
            position={retroPosition}
            scale={retroScale}
            rotation={rotation}
          />
        </Suspense>
      </Canvas>  
    </section>
  );
}

export default Home;
