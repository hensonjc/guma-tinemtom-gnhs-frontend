import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Input from '@mui/material/Input';
import FormLabel from '@mui/material/FormLabel';
import Dialog from '@mui/material/Dialog';
import { Typography } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import Chip from '@mui/material/Chip';

import DataDisplayer from '../DataDisplayer';

import { constants } from '../../utils/constants';

import { useRef, useEffect, useState } from "react";

import { useOutletContext } from "react-router-dom";

import useSWR from "swr";

function UpdateHousehold({ id, closer, prefilledData }) {

    const householdNameRef = useRef();
    const householdAddressRef = useRef();
    const householdTownRef = useRef();
    const adultSurveyeeIdRef = useRef();
    const childSurveyeeIdRef = useRef();
    const scheduledDateRef = useRef();

    const [ isSurveyeeDialogOpen, setIsSurveyeeDialogOpen ] = useState(false);
    const [ surveyeeStaging, setSurveyeeStaging ] = useState([]);

    const [ householdMembers, setHouseholdMembers ] = useState();

    const [ sendNotification ] = useOutletContext();

    useEffect(() => {

        if (prefilledData) {

            householdNameRef.current.value = prefilledData.householdName;
            householdAddressRef.current.value = prefilledData.householdAddress;
            householdTownRef.current.value = prefilledData.householdTown;
            adultSurveyeeIdRef.current.value = prefilledData.adultSurveyee ? prefilledData.adultSurveyee : null;
            childSurveyeeIdRef.current.value = prefilledData.childSurveyee ? prefilledData.childSurveyee : null;
            scheduledDateRef.current.value = (new Date(prefilledData.scheduledDate).toLocaleDateString('en-CA', { timeZone: 'Pacific/Port_Moresby' }));

            setHouseholdMembers(prefilledData.otherHouseholdMembers.join(", "));

        }

    }, [prefilledData]);

    useEffect(() => {

        if (isSurveyeeDialogOpen) {

            setSurveyeeStaging(() => {
                
                if (householdMembers === "" || householdMembers === null || householdMembers === undefined) {
                    return [];
                };
                return householdMembers.split(", ").map((member) => {
                    return member.trim();
                });

            });

        }

    }, [isSurveyeeDialogOpen]);

    const fetcher = async function() {

        // remove spaces in householdMembers

        householdMembers.replace(/\s/g, "");

        // code below if something like "sodfkskdk, slfkskdfksk, laskdkskdfksd", parse to array.

        const otherHouseholdMembers = householdMembers.split(",").map((member) => {
            return member.trim();
        });

        console.log(otherHouseholdMembers);

        const body = {
            householdName: householdNameRef.current.value,
            householdAddress: householdAddressRef.current.value,
            householdTown: householdTownRef.current.value,
            adultSurveyee: adultSurveyeeIdRef.current.value,
            childSurveyee: childSurveyeeIdRef.current.value,
            scheduledDate: scheduledDateRef.current.value,
            otherHouseholdMembers: otherHouseholdMembers
        }

        const updateHouseholdReq = await fetch(`${constants.BACKEND_ADDRESS}/household/h/${id}`, {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            method: "PATCH",
            body: JSON.stringify(body)
        });

        const updateHousehold = await updateHouseholdReq.json();

        if (updateHousehold.error) {

            sendNotification("You have an error with your inputs. Please try again.");

        } else {

            sendNotification("Successfully updated household.");

        }

        return { updateHousehold };

    }

    const { data, error, isLoading, mutate } = useSWR("/api/surveyee/new", fetcher, 
    { revalidateIfStale: false, revalidateOnFocus: false, 
        revalidateOnReconnect: false, keepPreviousData: false, revalidateOnMount: false });

    const onSubmitHandler = (e) => {

        e.preventDefault();
        mutate();
        closer();

    };

    const dialogStyle = {
        bgcolor: 'background.paper',
        border: '1px solid #000',
        boxShadow: 24,
        p: 4,
        textAlign: "center"
      };

    const addSurveyeeHelper = function(id) {
        if (!surveyeeStaging.includes(id)) {
            setSurveyeeStaging((prev) => [...prev, id]);
        } else {
            sendNotification("Already in staging area.");
        }
    }

    const deleteSurveyeeHelper = function(id) {
        if (surveyeeStaging.includes(id)) {
            setSurveyeeStaging((prev) => prev.filter((surveyee) => surveyee !== id));
        } else {
            sendNotification("Not in staging area.");
        }
    }

    return (
        <>
            <form>
                <FormControl sx={{display: "flex", justifyContent: "space-around", gap: "20px"}}>
                    <TextField inputRef={householdNameRef} label="Household Name" variant="standard" />
                    <TextField inputRef={householdAddressRef} label="Household Address" variant="standard" />
                    <TextField inputRef={householdTownRef} label="Household Town" variant="standard" />
                    <TextField inputRef={adultSurveyeeIdRef} label="Adult Surveyee" variant="standard" />
                    <TextField inputRef={childSurveyeeIdRef} label="Child Surveyee" variant="standard" />
                    <TextField value={householdMembers} label="Other Household Members" onChange={(e) => setHouseholdMembers(e.target.value)} variant="filled" />
                    <Button type="button" variant="contained" onClick={() => {setIsSurveyeeDialogOpen(true)}} disabled={adultSurveyeeIdRef.current?.value || childSurveyeeIdRef.current?.value}>Household Builder</Button>
                    <FormControl fullWidth>
                        <FormLabel sx={{fontSize: "0.75rem"}}>Scheduled Date:</FormLabel>
                        <Input type="date" inputRef={scheduledDateRef} />
                    </FormControl>
                    <Button type="submit" variant="contained" onClick={onSubmitHandler}>{ isLoading ? "Updating..." : "Update Household"  }</Button>
                </FormControl>
            </form>
            <Dialog open={isSurveyeeDialogOpen} onClose={() => {
                setIsSurveyeeDialogOpen(false);
                setSurveyeeStaging([]);
            }} fullWidth maxWidth="md">
                <Grid sx={dialogStyle}>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Household Surveyee Builder
                    </Typography>
                    <Grid container sx={{display: "flex", padding: "10px"}}>
                        {
                            surveyeeStaging.length > 0 ? surveyeeStaging.map((surveyee) => {
                                if (surveyee !== "" || surveyee !== null || surveyee !== undefined || surveyee !== " ") {
                                    return (
                                        <Chip key={surveyee} label={surveyee} onDelete={() => deleteSurveyeeHelper(surveyee)} />
                                    )   
                                }
                            }) : null
                        }
                    </Grid>
                    <DataDisplayer link={`${constants.BACKEND_ADDRESS}/patients`} itemLinkBase={"/dashboard/surveyee"} type="surveyee" dataKey="accounts" countKey="count" isInHouseholdEditor={true} householdEditorAction={addSurveyeeHelper} />
                    <Button type="button" variant="contained" sx={{marginTop: "15px"}} onClick={() => {
                        let newSurveyeeString = "";
                        console.log("Surveyee Staging: ", surveyeeStaging);
                        surveyeeStaging.forEach((surveyee, index) => {
                            console.log(surveyee, index);
                            if (index == 0) {
                                newSurveyeeString = surveyee;
                            }
                            else {
                                newSurveyeeString = newSurveyeeString + ", " + surveyee;
                            }
                            
                        });
                        setHouseholdMembers(newSurveyeeString);
                        setIsSurveyeeDialogOpen(false);
                        }}>Save and Close</Button>
                </Grid>
            </Dialog>
        </>
    );  

};

export default UpdateHousehold;