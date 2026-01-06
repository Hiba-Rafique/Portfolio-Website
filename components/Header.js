import Link from "next/link";
export default function Header(){
      return(
      <div className="mb-5 bg-black w-full h-15 border-b-2 border-white p-1 flex items-center justify-center space-x-4 z-10 relative">
        <Link href="/about" className="button text-white cursor-pointer montserrat-font">About</Link>
        <Link href="/" className="button text-white cursor-pointer montserrat-font">Home</Link>
        <Link href="/projects" className="button text-white cursor-pointer montserrat-font">Projects</Link>
      </div>  
      );
}