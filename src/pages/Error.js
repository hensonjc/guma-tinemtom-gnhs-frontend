import Grid from '@mui/material/Unstable_Grid2';
import ErrorIcon from '@mui/icons-material/Error';

function Error({ message, height="50vh", textColor="black" }) {

    return (
        <>
            <Grid container direction="column" justifyContent="center" alignItems="center" height={height} width="100vw">
                <Grid>
                    <ErrorIcon />
                </Grid>
                <Grid>
                    <p style={{textAlign: "center", color: textColor}}>{message || "An unknown error occurred."}</p>
                </Grid>
            </Grid>
        </>
    );


};

export default Error;