import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';

import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import RecentActorsIcon from '@mui/icons-material/RecentActors';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import DataObjectIcon from '@mui/icons-material/DataObject';
import ReceiptIcon from '@mui/icons-material/Receipt';

import { useState, useEffect } from "react";
import { Link } from "react-router-dom"

function CustomListItem({ icon, title, text, link }) {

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
        <Link to={link}>
            <ListItem>
                <Card sx={{width: "100%"}}>
                    <CardHeader avatar={avatarIcon} title={title} />
                    { text ? <CardContent>{text}</CardContent> : null }
                </Card>
            </ListItem>
        </Link>
    );

};

export default CustomListItem;