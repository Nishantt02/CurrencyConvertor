import {useEffect, useState} from "react"

// custom hook 

function useCurrencyInfo(currency)            // custom hook made 
{
    const [data, setData] = useState({})                  // for the fetching of the data from the API useeffect hook is used 
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => res.json())                     // convert into the json value 
        .then((res) => setData(res[currency]))               // hold the json value in setdata 
        console.log(data);
    }, [currency])                             // when the currency changes it will render again 
    console.log(data);
    return data;                // show the data 
}

export default useCurrencyInfo;                    // export the data