import PropTypes from 'prop-types'

function Student ({ name = "Guest", age = 10, isStudent = false }){
    return (
       <>
       <h1>Name: {name}</h1>
       <h1>Age: {age}</h1>
       <h1>Student: {isStudent ? "Yes" : "No"}</h1>
       </> 
    );
}
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}

export default Student