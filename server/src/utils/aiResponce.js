import axios from "axios";

const aiResponce = async (prompt) =>{
  const response = await axios.post("http://localhost:11434/api/generate",{
    model: "llama3:8b",
    prompt,
    stream:false,
   })
   return response;
}

export default aiResponce;