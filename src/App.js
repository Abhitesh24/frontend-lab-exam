import React, { useState } from "react";

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    className: "",
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (formData.age < 1 || formData.age > 150) {
      newErrors.age = "Age must be between 1 and 150";
    }
    
    if (!formData.className.trim()) {
      newErrors.className = "Class is required";
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length === 0) {
      console.log("Submitted Data:", formData);
      setIsSubmitted(true);
      // Reset form after successful submission
      setFormData({ name: "", age: "", className: "" });
      setTimeout(() => setIsSubmitted(false), 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div style={{
      maxWidth: "500px",
      margin: "40px auto",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
      backgroundColor: "#fff",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <h2 style={{
        textAlign: "center",
        color: "#2c3e50",
        marginBottom: "30px",
        fontSize: "28px"
      }}>
        Student Registration
      </h2>
      
      {isSubmitted && (
        <div style={{
          backgroundColor: "#2ecc71",
          color: "white",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "20px",
          textAlign: "center"
        }}>
          Form submitted successfully!
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#34495e" }}>
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px 15px",
              border: errors.name ? "2px solid #e74c3c" : "2px solid #bdc3c7",
              borderRadius: "8px",
              fontSize: "16px",
              transition: "border 0.3s"
            }}
            placeholder="Enter student's full name"
          />
          {errors.name && <p style={{ color: "#e74c3c", marginTop: "5px" }}>{errors.name}</p>}
        </div>
        
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#34495e" }}>
            Age
          </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px 15px",
              border: errors.age ? "2px solid #e74c3c" : "2px solid #bdc3c7",
              borderRadius: "8px",
              fontSize: "16px",
              transition: "border 0.3s"
            }}
            placeholder="Enter student's age"
          />
          {errors.age && <p style={{ color: "#e74c3c", marginTop: "5px" }}>{errors.age}</p>}
        </div>
        
        <div style={{ marginBottom: "25px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#34495e" }}>
            Class
          </label>
          <input
            type="text"
            name="className"
            value={formData.className}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px 15px",
              border: errors.className ? "2px solid #e74c3c" : "2px solid #bdc3c7",
              borderRadius: "8px",
              fontSize: "16px",
              transition: "border 0.3s"
            }}
            placeholder="Enter student's class"
          />
          {errors.className && <p style={{ color: "#e74c3c", marginTop: "5px" }}>{errors.className}</p>}
        </div>
        
        <button 
          type="submit"
          style={{
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            padding: "14px",
            borderRadius: "8px",
            fontSize: "18px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background 0.3s, transform 0.2s",
            boxShadow: "0 4px 6px rgba(50,50,50,0.1)"
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#2980b9"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#3498db"}
        >
          Submit Registration
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
