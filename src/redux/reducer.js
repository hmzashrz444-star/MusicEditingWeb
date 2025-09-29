import { createAsyncThunk } from "@reduxjs/toolkit";
import Papa from "papaparse";

export const exportUsersToCSV = createAsyncThunk(
    "users/exportToCSV",
    async (payload, { dispatch, rejectWithValue }) => {
        try {
            const csv = Papa.unparse(payload);

            // Create a Blob from the CSV string
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "users_data.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            return;
        } catch (error) {
            console.error("Error exporting users to CSV:", error);
            return rejectWithValue("Failed to export users.");
        }
    }
);