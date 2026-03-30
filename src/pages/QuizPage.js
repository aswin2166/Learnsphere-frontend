import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams,useNavigate } from "react-router-dom";

function QuizPage() {

    const [quiz,setQuiz] = useState(null);
    const [answers,setAnswers] = useState({});
    const { courseId } = useParams();

    useEffect(()=>{
        api.get(`/quizzes/course/${courseId}`)
            .then(res=>setQuiz(res.data))
            .catch(err=>console.error(err));
    },[courseId]);

    const handleSelect = (questionId, optionId)=>{
        setAnswers({
            ...answers,
            [questionId]: optionId
        });
    };

    console.log("Quiz Data:", quiz);

    const submitQuiz = () => {
        const formatted = Object.keys(answers).map(qid => ({
            question_id: qid,
            option_id: answers[qid]
        }));

        api.post('/quizzes/submit', {
            quiz_id: quiz.id, // ✅ FIXED
            answers: formatted
        })
        .then(res => {
            alert("Score: " + res.data.score);
        })
        .catch(err => console.error(err));
    };

    if (!quiz || !quiz.questions) return <p>Loading...</p>;  
    return (
        <div>
            <h2>{quiz.title}</h2>

            {quiz.questions.map(q=>(
                <div key={q.id}>
                    <h4>{q.question_text}</h4>

                    {q.options.map(opt=>(
                        <div key={opt.id}>
                            <input
                                type="radio"
                                name={`q-${q.id}`}
                                onChange={()=>handleSelect(q.id,opt.id)}
                            />
                            {opt.option_text}
                        </div>
                    ))}
                </div>
            ))}

            <button onClick={submitQuiz}>Submit</button>
        </div>
    );
}

export default QuizPage;