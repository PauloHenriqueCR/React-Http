import { useState,useEffect, use, } from "react";


// 4 - custom hook
export const useFetch = (url) => {
    const [data, setData] = useState(null)

// 5 - refatorando o post 
const [config, setConfig] = useState(null);
const [method, setMethod] = useState(null);
const [callFetch, setCallFetch] = useState(false); 

const httpConfig = (data, method) => {
    if(method === "POST"){
        setConfig({
            method,
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(data)
        })
    }
    useEffect(()=>{

        const httpRequest = async() => {
            let fetchOptions = [url, config];
        
            const res = await fetch (fetchOptions);
        
            const json = await res.json();
             
            setCallFetch(json)
        }

        httpRequest()
    }, [url])

// 5 - refatorando o post
   useEffect(()=>{

      let fetchOptions = [url, config];

    const fetchData = async() => {
  
        const res = await fetch (...fetchOptions);
        const json = await res.json()

   }
    
   fetchData()

   },[config])

   return{data,httpConfig}

}}
