import "./register.css"
export default function Register(){
    const register =async (e)=>{
            e.preventDefault();
            const email =e.target.email.value;
            const password=e.target.password.value;
            await("http:localhost:5000/register",{
                method:"POST",
                Headers:{
                    "Content-type":"application/json"
                },
                body:JSON.stringify({email,password})
            })
            alert ("Registered Successfully")
    };
    return(
        <form className="form" onSubmit={register}>
            <h2>Register</h2>
            <input name="email" placeholder="Enter Email"/>
            <input name="password" placeholder="Enter Password" type="password"/>
            <button>Register</button>
        </form>
    )
}