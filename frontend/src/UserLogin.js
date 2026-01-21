import React, { useState } from 'react';

function UserLogin({ onLoginSuccess }) {
    // 1. State Management
    const [method, setMethod] = useState('');     // 'email' or 'otp'
    const [category, setCategory] = useState(''); // 'Student', 'Faculty', 'Admin', etc.
    const [otp, setOtp] = useState('');           // For demo verification

    // 2. Login Logic
    const handleLogin = () => {
        if (!category) {
            alert("Please select a category (e.g., Student or Admin)");
            return;
        }
        if (!method) {
            alert("Please select a login method (Email or OTP)");
            return;
        }

        // Logic to determine which dashboard to show
        if (category === "Admin") {
            // Admin Access
            onLoginSuccess("admin");
        } else {
            // User Access (Student, Faculty, Staff)
            if (method === 'otp') {
                if (otp === "1234") {
                    onLoginSuccess("user");
                } else {
                    alert("Incorrect OTP! Use 1234 for demo.");
                }
            } else {
                // Email login (Demo: Accepts any input)
                onLoginSuccess("user");
            }
        }
    };

    return (
        <div style={styles.body}>
            {/* 3. Background Animations */}
            <style>{styles.animations}</style>

            <div style={styles.card}>
                <h2 style={styles.h2}>Login to Lost & Found</h2>

                {/* Select Category */}
                <label style={styles.label}>Category</label>
                <select 
                    style={styles.input} 
                    onChange={(e) => setCategory(e.target.value)}
                    value={category}
                >
                    <option value="">-- Select --</option>
                    <option value="Student">Student</option>
                    <option value="Faculty">Faculty</option>
                    <option value="Staff">Staff</option>
                    <option value="Admin">Admin</option>
                </select>

                {/* Login Method Toggle */}
                <div style={styles.loginMethod}>
                    <label style={styles.radioLabel}>
                        <input type="radio" name="method" onChange={() => setMethod('email')} /> Email
                    </label>
                    <label style={styles.radioLabel}>
                        <input type="radio" name="method" onChange={() => setMethod('otp')} /> OTP
                    </label>
                </div>

                {/* Conditional Fields: Email */}
                {method === 'email' && (
                    <div style={{ marginTop: '15px' }}>
                        <label style={styles.label}>Email Address</label>
                        <input style={styles.input} type="email" placeholder="name@university.edu" />
                        <label style={styles.label}>Password</label>
                        <input style={styles.input} type="password" placeholder="Enter password" />
                    </div>
                )}

                {/* Conditional Fields: OTP */}
                {method === 'otp' && (
                    <div style={{ marginTop: '15px' }}>
                        <label style={styles.label}>Phone Number</label>
                        <input style={styles.input} type="tel" placeholder="+91 XXXXX XXXXX" />
                        <label style={styles.label}>OTP</label>
                        <input 
                            style={styles.input} 
                            type="text" 
                            placeholder="Enter 4-digit OTP" 
                            onChange={(e) => setOtp(e.target.value)} 
                        />
                        <small style={{ color: '#bbb' }}>(Demo OTP: 1234)</small>
                    </div>
                )}

                {/* Submit Button */}
                <button style={styles.button} onClick={handleLogin}>
                    Login to System
                </button>

                <footer style={styles.footer}>
                    Secure Student Authentication © 2025
                </footer>
            </div>
        </div>
    );
}

// 4. Styles (CSS-in-JS)
const styles = {
    body: {
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(-45deg, #0f2027, #203a43, #2c5364, #1c1c1c)',
        backgroundSize: '400% 400%',
        animation: 'gradientBG 15s ease infinite',
        color: '#fff',
        fontFamily: '"Segoe UI", Arial, sans-serif'
    },
    animations: `
        @keyframes gradientBG {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
        }
    `,
    card: {
        background: 'rgba(20, 20, 20, 0.95)',
        width: '380px',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.8)',
        border: '1px solid rgba(255,255,255,0.1)'
    },
    h2: {
        textAlign: 'center',
        color: '#f0f0f0',
        marginBottom: '25px',
        letterSpacing: '1px'
    },
    label: {
        display: 'block',
        marginTop: '12px',
        fontWeight: 'bold',
        color: '#ddd',
        fontSize: '14px'
    },
    input: {
        width: '100%',
        padding: '12px',
        marginTop: '6px',
        borderRadius: '8px',
        border: '1px solid #444',
        background: '#2c2c2c',
        color: '#fff',
        fontSize: '14px',
        boxSizing: 'border-box'
    },
    loginMethod: {
        marginTop: '20px',
        display: 'flex',
        justifyContent: 'center',
        gap: '30px'
    },
    radioLabel: {
        fontSize: '15px',
        cursor: 'pointer',
        color: '#ddd',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    },
    button: {
        width: '100%',
        background: '#4b6cb7',
        color: 'white',
        border: 'none',
        padding: '14px',
        marginTop: '25px',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(75, 108, 183, 0.4)'
    },
    footer: {
        textAlign: 'center',
        marginTop: '20px',
        fontSize: '11px',
        color: '#777',
        letterSpacing: '0.5px'
    }
};

export default UserLogin;