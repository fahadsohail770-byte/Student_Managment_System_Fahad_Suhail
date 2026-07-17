// page 2
import { useState, useEffect } from "react";
import API from "../services/api";

function UserForm({
  selectedUser,
  setSelectedUser,
  reloadUsers,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  // Edit button click hone par form fill hoga
  useEffect(() => {
    if (selectedUser) {
      setShowPassword(false);
      setFormData({
        name: selectedUser.name,
        email: selectedUser.email,
        password: selectedUser.password,
      });
    }
  }, [selectedUser]);

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Register / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      if (selectedUser) {
        // UPDATE
        const res = await API.put(
          `/users/${selectedUser._id}`,
          formData
        );

        alert(res.data.message);
      } else {
        // REGISTER
        const res = await API.post(
          "/register",
          formData
        );

        alert(res.data.message);
      }

      // Clear Form
      setFormData({
        name: "",
        email: "",
        password: "",
      });

      // Exit Edit Mode
      setSelectedUser(null);

      // Refresh Table
      reloadUsers();
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Cancel Edit
  const cancelEdit = async () => {
    try {
      setIsCancelling(true);

      setSelectedUser(null);
      setFormData({
        name: "",
        email: "",
        password: "",
      });
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        disabled={isSubmitting || isCancelling}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        disabled={isSubmitting || isCancelling}
      />

      <div className="field-with-icon">
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          disabled={isSubmitting || isCancelling}
        />

        <button
          className="eye-btn"
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          disabled={isSubmitting || isCancelling}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      </div>

      <button type="submit" disabled={isSubmitting || isCancelling}>
        {isSubmitting ? (
          <>
            <span className="spinner" />
            {selectedUser ? "Updating..." : "Registering..."}
          </>
        ) : selectedUser ? (
          "Update User"
        ) : (
          "Register User"
        )}
      </button>

      {selectedUser && (
        <button
          type="button"
          onClick={cancelEdit}
          disabled={isSubmitting || isCancelling}
          style={{ marginLeft: "10px" }}
        >
          {isCancelling ? (
            <>
              <span className="spinner" />
              Cancelling...
            </>
          ) : (
            "Cancel"
          )}
        </button>
      )}
    </form>
  );
}

export default UserForm;

