import { TextField, Button } from "@mui/material";
import Grid from '@mui/material/Unstable_Grid2';
import { Link, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";

import useSWR from "swr";
import Loading from "./Loading";

function Auth({ link, title }) {

    const emailRef = useRef();
    const passwordRef = useRef();
    const navigate = useNavigate();
    const [ message, setMessage ] = useState("");

    async function fetcher() {

        const loginReq = await fetch(`${link}/login`, {
            headers: {
                "Content-Type": "application/json"
            },
            method: "POST",
            credentials: "include",
            body: JSON.stringify({
                email: emailRef.current.value,
                password: passwordRef.current.value
            })
        });

        const login = await loginReq.json();

        console.log(login);

        return { login }

    };

    const { data, isError, loading, mutate } = useSWR("/login", fetcher, { revalidateOnMount: false, revalidateOnFocus: false });
    
    if (isError) return <Loading />;
    if (data) {

        if (data.hasOwnProperty("login")) {
            if (data.login.hasOwnProperty("message")) {
                if (data.login.message === "Login Successful.") {
                    
                    return navigate("/dashboard");

                }
            }
        }

    }

    return (
        <>
        <form>
            <Grid container direction="column" spacing={2} justifyContent="center" alignItems="center" >
                    <Grid>
                        <h1 style={{textAlign: "center"}}>{title}</h1>
                        <p>{data?.error ? message : null}</p>
                    </Grid>
                    <Grid>
                        <TextField variant="outlined" label="Email" type="email" style={{width: "100%"}} inputRef={emailRef} />
                    </Grid>
                    <Grid>
                        <TextField variant="outlined" label="Password" type="password" style={{width: "100%"}} inputRef={passwordRef} />
                    </Grid>
                    <Grid>
                        <Button variant="contained" type="submit" onClick={(e) => {
                            e.preventDefault();
                            mutate();
                        }}>{ loading ? <Loading /> : "Log In"}</Button>
                    </Grid>
                    {/* <Grid>
                        <Link to={"/forgotpassword"}><p>Forgot password?</p></Link>
                    </Grid> */}
            </Grid>
        </form>
        </>
    );

};

export default Auth;