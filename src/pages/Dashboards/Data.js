import Grid from '@mui/material/Unstable_Grid2';
import Button from '@mui/material/Button';

function Data({ link }) {

    async function onClickHandler(type) {

        switch (type) {

            case "all-survey-responses-csv":
                const dataReq = await fetch(`${link}/data`, { credentials: 'include' });
                const data = await dataReq.blob();
                const url = window.URL.createObjectURL(data);
                const linkEl = document.createElement('a');
                linkEl.href = url;
                linkEl.download = "data.csv";
                linkEl.click();
                break;
            case "all-survey-responses-child-csv":
                const dataReqChild = await fetch(`${link}/data?age=child`, { credentials: 'include' });
                const dataChild = await dataReqChild.blob();
                const urlChild = window.URL.createObjectURL(dataChild);
                const linkElChild = document.createElement('a');
                linkElChild.href = urlChild;
                linkElChild.download = "data.csv";
                linkElChild.click();
                break;
            case "all-survey-responses-json":
                const dataReqJson = await fetch(`${link}/data?exportAs=json`, { credentials: 'include' });
                const dataJson = await dataReqJson.blob();
                const urlJson = window.URL.createObjectURL(dataJson);
                const linkElJson = document.createElement('a');
                linkElJson.href = urlJson;
                linkElJson.download = "data.json";
                linkElJson.click();
                break;
            case "all-survey-responses-child-json":
                const dataReqChildJson = await fetch(`${link}/data?exportAs=json&age=child`, { credentials: 'include' });
                const dataChildJson = await dataReqChildJson.blob();
                const urlChildJson = window.URL.createObjectURL(dataChildJson);
                const linkElChildJson = document.createElement('a');
                linkElChildJson.href = urlChildJson;
                linkElChildJson.download = "data.json";
                linkElChildJson.click();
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
            <Grid container direction="column">
                <Grid>
                    <h4>Export all Survey Responses</h4>
                    <p>You can export the entire database into a CSV or JSON below.</p>
                    <p>For an excel/sheets-compatible file to be used for analysis, use the CSV option.</p>
                    <p>For quick and performant exporting, use the JSON option.</p>
                </Grid>
                <Grid direction="row">
                    <Button onClick={() => onClickHandler("all-survey-responses-csv")}>Export All Adults as CSV</Button>
                    <Button onClick={() => onClickHandler("all-survey-responses-child-csv")}>Export All Children as CSV</Button>
                    <Button onClick={() => onClickHandler("all-survey-responses-json")}>Export All Adults as JSON</Button>
                    <Button onClick={() => onClickHandler("all-survey-responses-child-json")}>Export All Children as JSON</Button>
                </Grid>
            </Grid>
        </Grid>
    );


};

export default Data;