import axios from "axios";

export const apiConnector = async ({ method, url, bodyData = {}, headers = {}, params = {} }) => {
    // console.log("url ", url);
    try {

        const response = await axios({
            method: method,
            url: url,
            data: bodyData,
            headers: headers,
            params: params
        });
        // console.log("response of api",response.data.data);
        return response;

    } catch (error) {

        console.log(error);

    }
};