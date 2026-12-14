// type User={
//     name:string;
//     id:number;
//     username:string;
// }

export default async function() {
    const response=await fetch("https://jsonplaceholder.typicode.com/users"
        
    );
    const users =await response.json()
    return(
        // <ol>
        //     {users.map((user: User)=>(<li key={user.id}>{user.name}</li>))}
        // </ol>// now if i want ki filtering ho toh hum is ol ko client element bna denge 
        <Filterusers Users={user}/>
    )
    
}