import { useState } from 'react'
import TimeForm from '@/components/TimeForm'
import TimeChart from '@/components/TimeChart.';


const Home = () => {

  const[data, setData] = useState<{Activity:string; hours:number}[]>([]);

  const handleAdd = (Activity:string, hours:number) => {
    setData((prev) => [...prev, {Activity, hours}])
  }

  return (
    <div className="max-w-md mx-auto p-6 mt-10 bg-white rounded shadow space-y-6">
       <h1 className="text-2xl font-bold text-center">Time Tracker</h1>
       <TimeForm  onAdd={handleAdd}/>
       <TimeChart data={data}/>
    </div>
  )
}

export default Home
