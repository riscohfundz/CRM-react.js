import axios from "axios";

const LogActivity = async (user, action) => {
    const timeStamp = new Date().toISOString();
    await axios.post('http://localhost:3008/activities', {
        user,
        action,
        timeStamp
    })
  
};

export default LogActivity