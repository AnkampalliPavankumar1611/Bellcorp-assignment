import { useEffect,useState } from "react";
export default function Dashbord(){
    const user = JSON.parse(localStorage.getItem("user"));
    const [transactions,setTransactions]=useState([]);
    useEffect(()=>{
        fetch(`http://localhost:5000/transactions/${user.id}`)
        .then(res=>res.json())
        .then(setTransactions);
        },[]);
        const total = transactions.reduce((sum,t)=>sum+t.amount,0);
    return(
        <>
         <h2>Dashbord</h2>
         <h3>Total Expenses: Rs.{total}</h3>
            {
                transactions.map(t=>(
                    <div  key={t.id}>
                        {t.title}-Rs{t.amount}
                    </div>
                ))
            }
        </>
    )
}