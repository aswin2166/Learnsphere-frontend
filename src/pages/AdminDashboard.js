import { useEffect, useState } from "react";
import api from "../api/axios";
import StatsCard from "../components/dashboard/StatsCard";
import ProgressChart from "../components/dashboard/ProgressChart";

function AdminDashboard(){

const [stats,setStats] = useState({});
const [chartData,setChartData] = useState([]);

useEffect(()=>{

loadDashboard();

},[]);

const loadDashboard = async ()=>{

const res = await api.get("/dashboard/admin");

setStats(res.data);
setChartData(res.data.chart);

};

return(

<div>

<h1>Admin Dashboard</h1>

<div style={{display:"flex",gap:"20px"}}>

<StatsCard title="Total Users" value={stats.total_users || 0}/>
<StatsCard title="Total Courses" value={stats.total_courses || 0}/>
<StatsCard title="Total Lessons" value={stats.total_lessons || 0}/>
<StatsCard title="Total Enrollments" value={stats.total_enrollments || 0}/>

</div>

<h2>Platform Analytics</h2>

<ProgressChart progress={chartData}/>

</div>

)

}

export default AdminDashboard;