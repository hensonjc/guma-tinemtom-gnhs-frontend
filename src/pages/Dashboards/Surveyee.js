import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

import useSWR from "swr";
import Loading from '../../components/Loading';

import { useParams, useNavigate } from 'react-router-dom';
import ModuleButton from '../../components/ModuleButton';

import { useEffect, useState } from "react";
import { constants } from '../../utils/constants';

import AccountActions from '../../components/AccountActions';

import Error from '../Error';

function Surveyee({ link }) {

    const { id } = useParams();

    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const handleOpen = () => setOpen(true);
    const handleClose = () => {setOpen(false);};

    const importsArray = [
        "chl",
        "cvc",
        "his",
        "hyp",
        "lsf",
        "ast",
        "can",
        "dib",
        "con",
        "epi",
        "bmi",
        "vis",
        "hea",
        "mob",
        "cog",
        "upp",
        "ins",
        "pay",
        "cvl",
        "dnc",
        "utz",
        "abh",
        "tlh",
        "pmd",
        "ims",
        "ptc",
        "anx",
        "dep",
        "mhc",
        "phq",
        "gad",
        "cig",
        "otb",
        "aqs",
        "phy",
        "wlk",
        "cpa",
        "slp",
        "dnu",
        "cih",
        "gni",
        "mar",
        "vet",
        "nat",
        "sch",
        "emp",
        "inc", // needs universe logic
        "foo", // needs universe logic
        "fds",
        "hou",
        "tbh",
        "tel",
        "dld",
        "imm",
        "cvv",
        "hpv",
        "sdq",
        "sle",
        "bly",
        "tbi",
        "nhc",
        "scr",
        "fem",
        "gout"
      ];

      const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '1px solid #000',
        boxShadow: 24,
        p: 4,
      };

    const [ completedModules, setCompletedModules ] = useState([]);


    async function fetcher() {

        const accountURL = `${link}/patient/${id}`;

        const accountReq = await fetch(accountURL, {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            method: "GET"
        });

        const surveyee = await accountReq.json();

        if (!surveyee.patient._id) {

            throw new Error("Account does not exist.");

        }

        return { surveyee }


    }

    const { data, error, isLoading } = useSWR(`/a/${id}`, fetcher);

    useEffect(() => {

        setCompletedModules([]);

        if (isLoading === false) {

            data?.surveyee?.patient?.responses?.map((value) => setCompletedModules((prev) => [...prev, value.module]));

        }

    }, [data, isLoading])

    if (isLoading) return <Loading />;
    if (error) return <Error message={"Failed to fetch surveyee. Either it does not exist or the database is offline."}/>;

    return (
        <>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Grid sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Confirmation of Deletion
                    </Typography>
                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                        Are you sure about deleting {data?.surveyee?.patient?.firstName}?
                    </Typography>
                    <ButtonGroup>
                        <Button onClick={async () => {
                                const deletionReq = await fetch(`${constants.BACKEND_ADDRESS}/patient/delete/${data?.surveyee.patient?._id}`, {
                                    headers: {
                                        "Content-Type": "application/json"
                                    },
                                    method: "DELETE",
                                    credentials: "include"
                                });

                                const deletion = await deletionReq.json();

                                if (deletion.notEnoughPermissionsErr) {

                                    return navigate("/dashboard/error", { state: { navMessage: "Action failed. You do not have enough permissions to perform this action." }});

                                }

                                return navigate("/dashboard/surveyees")}}
                                >Yes</Button>
                        <Button onClick={handleClose}>No</Button>
                    </ButtonGroup>
                </Grid>
            </Modal>
            <Grid container direction="column" rowSpacing={2}>
                <Grid>
                    <Typography variant="h3" component="h1">
                        Surveyee Account of {data?.surveyee?.patient?.firstName} {data?.surveyee?.patient?.lastName}
                    </Typography>
                </Grid>
                <Grid>
                    <p>ID: {data?.surveyee?.patient?._id}</p>
                    <p>First Name: {data?.surveyee?.patient?.firstName} </p>
                    <p>Last Name: {data?.surveyee?.patient?.lastName} </p>
                    <p>Gender: {data?.surveyee?.patient?.gender} </p>
                    <p>Created: {data?.surveyee?.patient?.createdAt}</p>
                    <p>Updated: {data?.surveyee?.patient?.updatedAt}</p>
                </Grid>
                <Grid>
                <AccountActions id={data?.surveyee?.patient?._id} type="surveyee" 
                prefilledData={{firstName: data?.surveyee?.patient?.firstName,
                                lastName: data?.surveyee?.patient?.lastName,
                                gender: data?.surveyee?.patient?.gender,
                                race: data?.surveyee?.patient?.race,
                                age: data?.surveyee?.patient?.age}}
                onDelete={handleOpen}
                />
                </Grid>
                <Grid>
                    <Typography variant="h4" component="h2">
                        Modules
                    </Typography>
                </Grid>
                <Grid>
                    <Typography variant="h5" component="h3">
                        Completed Modules
                    </Typography>
                </Grid>
                <Grid container justifyContent={"space-around"}>
                    { completedModules.length > 0 ? completedModules.map((value) => {
                        if (value.length < 1) return null;
                        return <Grid xs={12} md={4} lg={3}><ModuleButton key={value} isCompleted={true} moduleName={value} link={`/dashboard/surveyee/${id}/survey/${value}`} /></Grid>
                    }) : "No completed modules"
                    }
                </Grid>
                <Grid>
                    <Typography variant="h5" component="h3">
                        Incomplete Modules
                    </Typography>
                </Grid>
                <Grid container>
                    {
                    importsArray.map((value) => {
                        if (completedModules.includes(value)) return null;
                        return <Grid xs={12} md={4} lg={3}><ModuleButton key={value} isCompleted={false} moduleName={value} link={`/dashboard/surveyee/${id}/survey/${value}`} /></Grid>
                    })
                    }
                </Grid>
            </Grid>
        </>

    );

};

export default Surveyee;