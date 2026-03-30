import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function CreateQuiz() {

    const { id } = useParams(); 
    const [course, setCourse] = useState(null);
    const [title, setTitle] = useState("");
    const [questions, setQuestions] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        api.get(`/courses/${id}`)
            .then(res => {
                setCourse(res.data);
            })
            .catch(err => console.error(err));
    }, [id]);

    // Add new question
    const addQuestion = () => {
        setQuestions([
            ...questions,
            {
                question_text: "",
                options: [
                    { text: "", is_correct: false },
                    { text: "", is_correct: false },
                    { text: "", is_correct: false },
                    { text: "", is_correct: false }
                ]
            }
        ]);
    };

    const updateQuestion = (index, value) => {
        const updated = [...questions];
        updated[index].question_text = value;
        setQuestions(updated);
    };

    const updateOption = (qIndex, oIndex, value) => {
        const updated = [...questions];
        updated[qIndex].options[oIndex].text = value;
        setQuestions(updated);
    };

    const selectCorrect = (qIndex, oIndex) => {
        const updated = [...questions];

        updated[qIndex].options.forEach((opt, i) => {
            opt.is_correct = i === oIndex;
        });

        setQuestions(updated);
    };

const submitQuiz = async (e) => {
    e.preventDefault();

    console.log("Submitting quiz..."); // 🔍

    try {
        const res = await api.post("/quizzes", {
            course_id: id,
            title: title,
            questions: questions
        });

        console.log("Response:", res.data); // 🔍

        alert("Quiz Saved Successfully!");
        navigate("/instructor/dashboard");

    } catch (err) {
        console.error("Submit Error:", err);
    }
};

    return (
        <div className="form-container">
            <h2>Create Quiz</h2>
            {course && (
                    <>
                        <h3>Course: {course.title}</h3>
                        <p>Course ID: {id}</p>
                    </>
                )}
            <form onSubmit={submitQuiz}>
              

                <input type="text" placeholder="Quiz Title" value={title} onChange={(e) => setTitle(e.target.value)} />

                <br /><br />

                <button type="button" onClick={addQuestion}>
                    Add Question
                </button>

              

                {questions.map((q, qIndex) => (
                    <div key={qIndex}>

                        <h4>Question {qIndex + 1}</h4>

                        <input type="text" placeholder="Enter question" style={{ width: "400px" }} value={q.question_text} onChange={(e) => updateQuestion(qIndex, e.target.value)} />

                        <div>
                            {q.options.map((opt, oIndex) => (
                                <div key={oIndex}>
                                    <input type="radio"  name={`correct-${qIndex}`} checked={opt.is_correct} onChange={() => selectCorrect(qIndex, oIndex)} />

                                    <input type="text" placeholder={`Option ${oIndex + 1}`} style={{ width: "200px" }} value={opt.text} onChange={(e) => updateOption(qIndex, oIndex, e.target.value) } />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <br />

                <button className="button" type="submit">Save Quiz</button>

            </form>
        </div>
    );
}

export default CreateQuiz;