import React from 'react'
import { apiConnector } from './apiConnector';
import { catalogData } from './apis';
import { toast } from 'react-toastify';

export const getCatalogaPageData = async (categoryId) => {
    const toastId = toast.loading("Loading...");
    let result = [];
    try {
        const response = await apiConnector({
            method: "POST",
            url: catalogData.CATALOGPAGEDATA_API,
            bodyData: { categoryId: categoryId, }
        })

        if (!response?.data?.success)
            throw new Error("Could not Fetch Category page data");

        result = response?.data;

    } catch (error) {
        toast.error("error message", error.message);
        result = error.response?.data;
    }
    toast.dismiss(toastId);
    return result;
}