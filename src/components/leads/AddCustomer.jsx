import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";
import { getAuth } from "firebase/auth";
import useLeadForm from "./useLeadForm";
import LeadForm from "./LeadForm";

export default function AddCustomer() {
  const { form, handleChange, validate, errors } = useLeadForm();

  const handleSubmit = async () => {
    if (!validate()) return;

    const user = getAuth().currentUser;

    await addDoc(collection(db, "customers"), {
      ...form,
      createdAt: new Date().toISOString(),
      assignedTo: user?.email || "admin",
    });

    alert("Added ✅");
  };

  return (
    <LeadForm
      form={form}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
}