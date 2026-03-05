export default function Home() {
  const string = "A simple app to demonstrate spinning characters.";

  return (
    <div className="flex flex-col min-h-screen items-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl mt-8">Spinning Chars</h1>
      <div className="mt-4 text-lg animate-pulse h-[calc(100vh-10rem)] flex items-center justify-center">
          {[...string].map((char, index) => (
            <div 
              key={index}
              className="animate-bounce py-20"
              style={{ animationDelay: `${index * 100}ms` }} 
            >
              <span
                key={index}
                className="inline-block animate-spin mx-0.5"
              >
                {char}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
