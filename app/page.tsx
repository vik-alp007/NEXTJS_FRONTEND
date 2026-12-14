import Image from "next/image";
import Cardo from "@/components/Card"//"Import the default exported function from this file and give it the name Card."
import Caard from "@/components/Caard";//always🔥jo fun ka naam do weh capital m rhe and components wali file ka bhi 

export default function Home() {
  return (
    <>
    <h1>HELLO UNIVERSE THE KING IS BACK!</h1>
    <Cardo />
    <Caard title="hello i am back" description=" comeback started"/>
    </>

  );
}
