"use client";
export default function Error({error,reset}:{error:Error & {digest?:string}; reset:()=>void}){
  return <main className="mx-auto max-w-xl px-6 py-24 text-center"><h1 className="font-display text-3xl">Something went wrong</h1><p className="mt-2 opacity-80">{error.message||"An unexpected error occurred."}</p><button onClick={reset} className="btn btn-primary mt-6">Try again</button></main>;
}
