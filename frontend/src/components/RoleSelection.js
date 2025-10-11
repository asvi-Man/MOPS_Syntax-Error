import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function RoleSelection() {
  const navigate = useNavigate();

  const handleRole = async (role) => {
    const user = auth.currentUser;
    if (!user) return;
    await setDoc(doc(db, "users", user.uid), { role });
    navigate(`/dashboard/${role}`);
  };

  return (
    <div>
      <h2>Select Your Role</h2>
      <button onClick={() => handleRole("patient")}>Patient</button>
      <button onClick={() => handleRole("hospital")}>Hospital</button>
    </div>
  );
}
