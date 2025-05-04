import ListItem from '@mui/material/ListItem';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';

import HomeIcon from '@mui/icons-material/Home';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';

import { useState, useEffect } from "react";
import { Link } from "react-router-dom"

function CustomListItem({ icon, title, text, link, isInHouseholdEditor=false, householdEditorAction }) {

    const [ avatarIcon, setAvatarIcon ] = useState(<HomeIcon />);

    useEffect(() => {

        switch (icon) {
            case "household":
                setAvatarIcon(<FamilyRestroomIcon />);
            default:
                setAvatarIcon(<HomeIcon />);
        }
    

    }, []);

    return (
        <>
        { !isInHouseholdEditor ? <Link to={link}>
            <ListItem>
                <Card sx={{width: "100%"}}>
                    <CardHeader avatar={avatarIcon} title={title} />
                    { text ? <CardContent>{text}</CardContent> : null }
                </Card>
            </ListItem>
        </Link> 
        : <ListItem sx={{cursor: "pointer"}} onClick={() => householdEditorAction(text)}>
                <Card sx={{width: "100%"}}>
                    <CardHeader avatar={avatarIcon} title={title} />
                    { text ? <CardContent>{text}</CardContent> : null }
                </Card>
          </ListItem>
          
          }

        </>

    );

};

export default CustomListItem;