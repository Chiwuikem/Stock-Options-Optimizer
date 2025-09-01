import React from 'react';
import '../css/buttons.css'
function DisplayStockData(){
     async function getStock(){
        const API_KEY = process.env.REACT_APP_FINNHUB_KEY;
        const symbol = "PLTR";
        const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            return data;

        } catch (error){
            console.error("Error getting data:", error);
        }
    }

    return (
        <div>
            <button className ='generate' onClick={getStock}> Get Stock Data</button>
        </div>

    );

 

}
export default DisplayStockData;
