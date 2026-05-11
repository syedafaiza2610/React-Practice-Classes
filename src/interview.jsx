export const Practices = () => {
    const students = [];
    return (
        <>
        {/* 0 means False */}
        {/* <p>{students.length && "No Student Found"}</p> */}
        <p>{students.length === 0 && "No Student Found"}</p>
        <p>No of Students : {students.length}</p>
        
        </>
    )

}