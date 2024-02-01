import Grid from '@mui/material/Unstable_Grid2';

import DataDisplayer from '../../components/DataDisplayer';

function Accounts({ link }) {

    return (
        <Grid container direction="column" rowSpacing={2}>
            <Grid>
                <h2>Accounts</h2>
            </Grid>
            <DataDisplayer link={`${link}/accounts`} itemLinkBase="/dashboard/account" type="account" dataKey="accounts" countKey="count" />
        </Grid>
    );

};

export default Accounts;