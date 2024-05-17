export const constants = {
    ADULT_TYPE : "adult",
    CHILD_TYPE : "child",
    BOTH_TYPE : "both",
    BACKEND_ADDRESS: process.env.REACT_APP_ENV === "production" ? "https://gnhsapi.gumatinemtom.com" : "http://localhost:3001",
}