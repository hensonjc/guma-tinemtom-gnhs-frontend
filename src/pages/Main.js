import DashboardCard from "../components/DashboardCard";
import Grid from '@mui/material/Unstable_Grid2';

function Main({ link }) {

    return (<>
        <Grid container direction="column">
            <Grid xs={12} md={6} lg={6}>
                <h2>Overview</h2>
            </Grid>
        </Grid>
        <Grid container justifyContent="space-around" direction={"row"} marginTop="3vh">
            <Grid xs={12} md={4} lg={2}>
                <DashboardCard link={`${link}/households?count=true`} countKey="count" label="Households" color="#f3e5f5" textColor="#ab47bc" iconType="household" />
            </Grid>
            <Grid xs={12} md={4} lg={2}>
                <DashboardCard link={`${link}/patients?count=true`} countKey="count" label="Surveyees" color="#f3e5f5" textColor="#ab47bc" iconType="surveyee" />
            </Grid>
            <Grid xs={12} md={4} lg={2}>
                <DashboardCard link={`${link}/accounts?count=true`} countKey="count" label="Accounts" color="#f3e5f5" textColor="#ab47bc" iconType="account" />
            </Grid>
        </Grid>
    </>);

};

export default Main;