export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Salut, je suis Ilias</h2>
      <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-6">
        Développeur web freelance spécialisé en React, Tailwind, Node & MongoDB.
      </p>

      <a href="/projects" 
         className="px-6 py-2 sm:px-8 sm:py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition" 
      >
       Voir mes projets →
     </a>
    </div>
  );
}
