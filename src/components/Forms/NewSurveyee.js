import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';

import { useState, useRef } from "react";

import { constants } from '../../utils/constants';

import useSWR from "swr";

function NewSurveyee({ closer, notifier }) {

    const [gender, setGender] = useState('');
    const firstNameRef = useRef();
    const lastNameRef = useRef();
    const ageRef = useRef();
    const raceRef = useRef();

    const fetcher = async function() {

        const body = {
            firstName: firstNameRef.current.value,
            lastName: lastNameRef.current.value,
            gender: gender,
            age: ageRef.current.value,
            race: raceRef.current.value
        }

        const createPatientReq = await fetch(`${constants.BACKEND_ADDRESS}/patient/create`, {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            method: "POST",
            body: JSON.stringify(body)
        });

        const createPatient = await createPatientReq.json();

        if (!createPatient.notEnoughPermissionsErr) {
            notifier("Created Surveyee with ID: " + createPatient?.account?._id);
        }
        else if (createPatient.notEnoughPermissionsErr) {
            notifier("You do not have enough permissions to create a new surveyee.");
        } else {
            notifier("An unknown error occurred while creating a surveyee.");
        }

        
        return { createPatient };

    }

    const { data, error, isLoading, mutate } = useSWR("/api/surveyee/new", fetcher, 
    { revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false, keepPreviousData: false, revalidateOnMount: false });

    const handleSexChange = (event) => {

      setGender(event.target.value);

    };

    const onSubmitHandler = (e) => {

        e.preventDefault();
        mutate();
        closer();

    };

    return (
        <form>
            <FormControl sx={{display: "flex", justifyContent: "space-around", gap: "20px"}}>
                <TextField id="firstName" inputRef={firstNameRef} label="First Name" variant="standard" />
                <TextField id="lastName" inputRef={lastNameRef} label="Last Name" variant="standard" />
                <TextField id="age" inputRef={ageRef} label="Age" variant="standard" />
                <TextField id="race" inputRef={raceRef} label="Race" variant="standard" />
                <Select
                value={gender}
                label="Sex"
                onChange={handleSexChange}
                id="sex"
                displayEmpty
                >   
                    <MenuItem value={""} disabled>Sex</MenuItem>
                    <MenuItem value={"M"}>Male</MenuItem>
                    <MenuItem value={"F"}>Female</MenuItem>
                </Select>
                <Button type="submit" variant="contained" onClick={onSubmitHandler}>{ isLoading ? "Creating..." : "Create Patient"}</Button>
            </FormControl>
        </form>
    );


};

export default NewSurveyee;