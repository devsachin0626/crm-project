import { useState, useEffect } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

export default function useLeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    status: "New Lead",
    response: "",
    followUpDate: "",
  });

  const [errors, setErrors] = useState({});
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "customers"), (snap) => {
      setCustomers(snap.docs.map((d) => d.data()));
    });
    return () => unsub();
  }, []);

  const handleChange = (field, value) => {
    if (field === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    setForm({ ...form, [field]: value });
  };

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Required";

    if (!form.phone) err.phone = "Required";
    else if (!/^[6-9]\d{9}$/.test(form.phone))
      err.phone = "Invalid";

    if (customers.some((c) => c.phone === form.phone)) {
      err.phone = "Duplicate";
    }

    if (!form.followUpDate) err.followUpDate = "Required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  return { form, setForm, handleChange, validate, errors };
}