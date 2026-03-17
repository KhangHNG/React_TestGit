const SubjectList = () => {
    const Subjects = ["ReactJS", "Javascript", "HTML/CSS"]
    return(
        <ul>
            {Subjects.map(subject=> (<li key={subject}>{subject}</li>))}
        </ul>
    )
}

export default SubjectList;