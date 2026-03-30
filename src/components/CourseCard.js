import { Link } from "react-router-dom";

function CourseCard({course}){

return(

<div>

<img src={course.thumbnail} alt="" />

<h3>{course.title}</h3>

<p>{course.level}</p>

<Link to={`/course/${course.id}`}>
View Course
</Link>

</div>

)

}

export default CourseCard;