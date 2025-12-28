if (user.role === "patient" && user.status === "approved") {
    navigate("/dashboard/patient");
  }
  
  if (user.role === "consultant" && user.status === "approved") {
    navigate("/dashboard/consultant");
  }
  
  if (user.role === "admin") {
    navigate("/dashboard/admin");
  }
  