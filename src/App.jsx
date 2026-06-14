import React, { useEffect, useState } from 'react'
import axios from 'axios';

const App = () => {

  const [userData, setUserData] = useState([]);
  const [index, setidx] = useState(1);

  const getdata = async () => {
    let res = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setUserData(res.data);
    console.log(res.data);
    console.log(userData);
  }

  useEffect(() => {
    getdata()
    console.log(index);
  }, [index])

  let printUserData = <h4>Loading....</h4>


  if (userData.length > 0) {
    return (
      <div className="gallary">
        {
          userData.map((e) => {
            return (
              <img src={e.download_url} alt="" />
            )
          })
        }

        <div className="btn">
          <button onClick={() => {
            if (index > 1) setidx(index - 1);
            setUserData([]);
          }}>Prev</button>
          <small> {index} </small>
          <button onClick={() => {
            setidx(index + 1);
            setUserData([]);

          }}>Next</button>
        </div>

      </div>)

  }


  return (
    <div>
      <div className="loading">{printUserData}</div>




    </div>
  )
}




export default App
