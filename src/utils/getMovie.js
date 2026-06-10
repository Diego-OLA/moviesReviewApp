import axios from 'axios';
const APIKEY = "tt3896198&apikey=3b9afd0a&"
const URL = "https://www.omdbapi.com"
let response = ""

export const getMovie  = async ()=>{
   // response = await axios.get(URL+"/?i="+APIKEY+"&t=Scary+Movie&y=2026")
   response = await axios.get(URL+"/?i="+APIKEY)
  

    console.log(response.data)
}