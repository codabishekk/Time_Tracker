import { Pie } from "react-chartjs-2"
import  { 
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend 
} from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend)

interface Props {
    data: {Activity:string, hours:number}[]
}

const TimeChart = ({data}:Props) => {
    const  chartData = {
        labels: data.map((d)=>d.Activity),
        datasets:[
            {
                label:"Hours",
                data:data.map((d) => d.hours),
                backgroundColor:[
                    '#FF6384','#FFCE56','#34D399','#A788FA', 'grey', 'skyblue'
                ],
                borderwidth:1,
            }
        ]
    }
  return <Pie data={chartData}/>
}

export default TimeChart