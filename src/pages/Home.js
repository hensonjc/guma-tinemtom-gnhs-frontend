import Grid from '@mui/material/Unstable_Grid2';
import Auth from "../components/Auth";
import Paper from "@mui/material/Paper";

function Home({ link }) {

    return (
        <Grid container justifyContent="center" alignItems="center" sx={{margin: 0, height: "100vh", width: "100vw", backgroundColor: "#90EE90"}} spacing={1}>
            <Paper sx={{display: "flex", justifyContent: "center", padding: "2rem"}} elevation={3}>
                <Grid container justifyContent="center" alignItems="center" spacing={1}>
                    <Grid xs={12} justifyContent="center" alignItems="center">
                            <Grid>
                                <Auth title="Guma Tinemtom" link={link}/>
                            </Grid>
                        </Grid>
                    <Grid xs={12} justifyContent="center" alignItems="center">
                            <p style={{textAlign: "center"}}>v0.2.0 InDev</p>
                    </Grid>
                </Grid>
            </Paper>
        </Grid>

    );

};

export default Home;