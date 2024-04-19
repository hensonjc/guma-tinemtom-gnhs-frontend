import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

import { constants } from '../../utils/constants';

import { useRef, useEffect, useState } from "react";

import { useOutletContext } from "react-router-dom";

import useSWR from "swr";

function UpdateSurveyee({ id, closer, prefilledData }) {

    const [gender, setGender] = useState('');
    const firstNameRef = useRef();
    const lastNameRef = useRef();
    const ageRef = useRef();
    const raceRef = useRef();

    const [ sendNotification ] = useOutletContext();

    useEffect(() => {

        if (prefilledData) {

            firstNameRef.current.value = prefilledData.firstName;
            lastNameRef.current.value = prefilledData.lastName;
            ageRef.current.value = prefilledData.age;
            raceRef.current.value = prefilledData.race;

            setGender(prefilledData.gender);

        }

    }, [prefilledData]);

    const fetcher = async function() {

        const updateSurveyeeReq = await fetch(`${constants.BACKEND_ADDRESS}/patient/update/${id}`, {
            headers: {
                "Content-Type": "application/json"
            },
            method: "PATCH",
            credentials: "include",
            body: JSON.stringify({
                firstName: firstNameRef.current.value,
                lastName: lastNameRef.current.value,
                age: ageRef.current.value,
                race: raceRef.current.value,
                gender: gender,
                id: id
            })
        });

        const updateSurveyee = await updateSurveyeeReq.json();

        if (updateSurveyee.error) {

            sendNotification("You have an error in your inputs. Please try again.");

        } else {

            sendNotification("Successfully updated surveyee.");

        }

        return { updateSurveyee }
        

    }

    const handleSexChange = (event) => {

        setGender(event.target.value);
  
    };

    const { data, isLoading, error, mutate } = useSWR("/api/surveyee/update", fetcher,
    { keepPreviousData: false, revalidateIfStale: false, 
        revalidateOnReconnect: false, revalidateOnMount: false, revalidateOnFocus: false});



    const onSubmitHandler = (e) => {

        e.preventDefault();
        mutate();
        closer();

    };

    return (<>
        <form>
            <FormControl sx={{display: "flex", justifyContent: "space-around", gap: "20px"}}>
                <TextField inputRef={firstNameRef} label="First Name" variant="standard" />
                <TextField inputRef={lastNameRef} label="Last Name" variant="standard" />
                <TextField inputRef={ageRef} label="Age" variant="standard" />
                <TextField inputRef={raceRef} label="Race" variant="standard" />
                <Select
                value={gender}
                label="Sex"
                onChange={handleSexChange}
                displayEmpty
                >   
                    <MenuItem value={""} disabled>Sex</MenuItem>
                    <MenuItem value={"M"}>Male</MenuItem>
                    <MenuItem value={"F"}>Female</MenuItem>
                </Select>
                <Button type="submit" variant="contained" onClick={onSubmitHandler}>{ isLoading ? "Creating..." : "Create Patient"}</Button>
            </FormControl>
        </form>
    </>);


};

export default UpdateSurveyee;