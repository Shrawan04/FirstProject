import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Loginpage() {
    const [uroll, setUroll] = useState("");
    const [upass, setUpass] = useState("");
    const [selectedClass, setSelectedClass] = useState("select");
    const [uerror, setUerror] = useState(false);
    const [perror, setPerror] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showLoginBox, setShowLoginBox] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowLoginBox(true);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    function handleUname(e) {
        const user = e.target.value;
        setUerror(!user || user.length !== 10);
        setUroll(user);
    }

    function handleUpass(e) {
        const pass = e.target.value;
        setPerror(!pass || pass.length < 8 || pass.length > 12);
        setUpass(pass);
    }

    function handleClassChange(e) {
        setSelectedClass(e.target.value);
    }

    async function handleLogin(e) {
        e.preventDefault();

        if (!uroll || uerror) {
            alert("Roll number must be exactly 10 digits.");
            return;
        }
        if (!upass || perror) {
            alert("Password must be between 8 and 12 characters.");
            return;
        }
        if (selectedClass === "select") {
            alert("Please select a class.");
            return;
        }

        setIsLoading(true);

        const loginData = {
            endpoint: "login",  // Match your backend format
            roll_no: uroll,
            password: upass,
            class: selectedClass,
        };

        try {
            const response = await fetch("http://localhost/Project_Final/backend/chat.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginData),
            });

            const data = await response.json();
            setIsLoading(false);

            if (data.success) {
                // Set isAuthenticated to true in localStorage
                localStorage.setItem("isAuthenticated", "true");
                alert(`Welcome!`);
                navigate("/classgroups"); // Redirect to Classgroups page
            } else {
                alert(data.error || "Invalid login credentials.");
            }
        } catch (error) {
            setIsLoading(false);
            console.error("Error during login:", error);
            alert("An error occurred. Please try again.");
        }
    }

    return (
        <div style={styles.container}>
            {showLoginBox && (
                <div style={styles.loginBox}>
                    <h1 style={styles.heading}>Login Form</h1>
                    <form onSubmit={handleLogin}>
                        <input
                            type="text"
                            placeholder="Roll.no"
                            value={uroll}
                            onChange={handleUname}
                            style={uerror ? styles.inputError : styles.input}
                        />
                        {uerror && (
                            <p style={styles.errorText}>Roll number must be exactly 10 digits</p>
                        )}
                        <br />
                        <select value={selectedClass} onChange={handleClassChange} style={styles.input}>
                            <option value="select">Select Class</option>
                            <option value="TY BSc CS">TY BSc CS</option>
                            <option value="SY BSc CS">SY BSc CS</option>
                            <option value="FY BSc CS">FY BSc CS</option>
                        </select>
                        <br />
                        <input
                            type="password"
                            placeholder="Password"
                            value={upass}
                            onChange={handleUpass}
                            style={perror ? styles.inputError : styles.input}
                        />
                        {perror && (
                            <p style={styles.errorText}>
                                Password must be between 8 and 12 characters
                            </p>
                        )}
                        <br />
                        <button
                            type="submit"
                            style={isLoading ? styles.buttonDisabled : styles.button}
                            disabled={isLoading}
                        >
                            {isLoading ? "Logging in..." : "Login"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(12px)',
    },
    loginBox: {
        height: 'auto',
        width: '350px',
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    heading: {
        marginBottom: '20px',
        fontSize: '24px',
        color: '#333',
    },
    input: {
        width: '100%',
        padding: '12px',
        fontSize: '16px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        outline: 'none',
        marginBottom: '10px',
    },
    inputError: {
        width: '100%',
        padding: '12px',
        fontSize: '16px',
        borderRadius: '8px',
        border: '1px solid red',
        outline: 'none',
        marginBottom: '10px',
    },
    errorText: {
        color: 'red',
        fontSize: '12px',
        textAlign: 'left',
        marginBottom: '10px',
    },
    button: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#007BFF',
        color: 'white',
        fontSize: '18px',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer',
        transition: 'background 0.3s',
    },
    buttonDisabled: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#6c757d',
        color: 'white',
        fontSize: '18px',
        borderRadius: '8px',
        border: 'none',
        cursor: 'not-allowed',
    },
};

export default Loginpage;
