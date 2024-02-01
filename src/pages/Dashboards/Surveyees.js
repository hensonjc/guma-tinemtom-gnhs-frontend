import Grid from '@mui/material/Unstable_Grid2';

import DataDisplayer from '../../components/DataDisplayer';

function Surveyees({ link }) {

    return (
        <Grid container direction="column" rowSpacing={2}>
            <Grid>
                <h2>Surveyees</h2>
            </Grid>
            <DataDisplayer link={`${link}/patients`} itemLinkBase={"/dashboard/surveyee"} type="surveyee" dataKey="accounts" countKey="count" />
        </Grid>
    );

};

export default Surveyees;