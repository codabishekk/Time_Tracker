import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface Props{
  onAdd:(activity:string, hours:number) => void
}

const TimeForm = ({ onAdd }:Props) => {

  const [Activity, setActivity] = useState("")
  const [hours, setHours] = useState("")

  const handleSubmit = () => {
    if(!Activity.trim() || !hours)alert("please enter the value")

    onAdd(Activity, Number(hours));
    setActivity("")
    setHours("")

  }

  return (
    <div className='space-y-3'>
        <Input
        placeholder='Activity (e.g sleep)'
        value={Activity}
        onChange={(e) => setActivity(e.target.value)}/>

        <Input
        type='number'
        placeholder='Hours (e.g 8)'
        value={hours}
        onChange={(e) => setHours(e.target.value)}/>

        <Button className='w-full bg-black text-white' onClick={handleSubmit}>
          Add Activity
        </Button>
    </div>
  )
}

export default TimeForm