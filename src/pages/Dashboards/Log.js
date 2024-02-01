import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import useSWR from "swr";

function Log() {

    async function fetcher() {

        const log = await fetch()

    }

    const { data, isLoading, error } = useSWR("/api/log", fetcher)

    return (
        <>
            <Grid container direction="row">
                <Grid>
                    <Typography variant="h3" component="h1">
                        Log Entry
                    </Typography>
                </Grid>
                <Grid>

                </Grid>
            </Grid>
        </>
    );


};

export default Log;