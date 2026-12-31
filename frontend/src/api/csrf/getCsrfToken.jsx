import axios from "axios";

const API = "http://localhost:8080/api/auth";

// Store the CSRF token in frontend memory
let csrfToken = null;
let csrfHeaderName = "X-CSRF-TOKEN";

// Get a token from Spring Boot
export const getCsrfToken = async () => {

    const response = await axios.get(
        `${API}/csrf`,
        {
            withCredentials: true
        }
    );

    csrfToken = response.data.token;
    csrfHeaderName = response.data.headerName;

    return csrfToken;
};

// Use this function for POST, PUT and DELETE requests
export const getCsrfHeaders = () => {

    return {
        [csrfHeaderName]: csrfToken
    };
};