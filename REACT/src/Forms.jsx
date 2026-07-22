import { useState } from "react";

function Forms() {
    const [User, SetUser] = useState({
        name: "",
        email: "",
        password: "",
        gender: "",
        skills: ""
    });

    const Change = (e) => {
        SetUser({
            ...User,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form Submitted");
        console.log(User);
    };

    return (
        <div style={{ margin: "20px" }}>
            <h1>Forms</h1>

            <form onSubmit={handleSubmit}>

                <label><b>Name:</b></label>
                <input type="text" name="name" value={User.name} onChange={Change}/>
                <br /><br />
                <label><b>Email:</b></label>
                <input type="email" name="email" value={User.email} onChange={Change}/>
                <br /><br />
                <label><b>Password:</b></label>
                <input type="password" name="password" value={User.password} onChange={Change}/>
                <br /><br />
                <label><b>Gender:</b></label>
                <input type="radio" name="gender" value="Male" onChange={Change}/>Male
                <br /><br />
                <label><b>Gender:</b></label>
                <input type="radio" name="gender" value="Female" onChange={Change}/>Female
                <br /><br />
                <label><b>Skills:</b></label>
                <select name="skills" value={User.skills} onChange={Change}>
                    <option value="">Skills:</option>
                    <option value="React">React</option>
                    <option value="HTML">HTML</option>
                    <option value="CSS">CSS</option>
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>
                    <option value="C">C</option>
                </select><br/><br/>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Forms;