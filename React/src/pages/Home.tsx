import { useNavigate } from "react-router-dom"


function Home() {

    const nav = useNavigate()

  return (
    <div>
      <h1 className="text-3xl font-bold underline">Home</h1>

      <button onClick={()=>nav('/rules')}>move </button>
    </div>
  )
}

export default Home
