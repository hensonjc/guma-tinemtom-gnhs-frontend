import Error from "../Error";
import { useLocation } from "react-router-dom"

function DashboardError({ message }) {

    const { state } = useLocation();

    console.log(state.navMessage);

    return <Error message={ state.navMessage ? state.navMessage : message } />

};

export default DashboardError;