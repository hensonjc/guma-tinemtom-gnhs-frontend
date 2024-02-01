import Grid from '@mui/material/Unstable_Grid2';
import Button from '@mui/material/Button';

function Data({ link }) {

    async function onClickHandler(type) {

        switch (type) {

            case "all-survey-responses":
                const dataReq = await fetch(`${link}/data`, { credentials: 'include' });
                const data = await dataReq.blob();
                const url = window.URL.createObjectURL(data);
                const linkEl = document.createElement('a');
                linkEl.href = url;
                linkEl.download = "data.csv";
                linkEl.click();
                break;
            default:
                break;

        }

    }

    return (
        <Grid container direction="column" rowSpacing={2}>
            <Grid>
                <h2>Data Management</h2>
            </Grid>
            <Grid>
                <h3>Data Exporting</h3>
            </Grid>
            <Grid>
                <h4>Export all Survey Responses</h4>
                <Button onClick={() => onClickHandler("all-survey-responses")}>Export as CSV</Button>
            </Grid>
        </Grid>
    );


};

export default Data;