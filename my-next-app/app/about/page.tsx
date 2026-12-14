import { redirect } from "next/dist/server/api-utils"
import Button from "@/components/Button";
// this is the convention ki jabbhi app k andar folder bnake file bnaoge toh uska naam , page.tsx hi rkhoge
export default function About(){
    return (
        <>
        <h1> this is my about page </h1>
        <Button/>
        
        </>

    )
}

// ab bus url p likh doge toh redirect hojaoge