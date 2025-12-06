import { Eye } from "lucide-react";
import { EyeOff } from "lucide-react";
import { useState } from "react";

const Facebook = () => {

  // ===========================================================
  // Fields Values

  const [field1, setField1] = useState("");
  const [field2, setField2] = useState("");

  // ===========================================================
  // Functions - Fields On Change

  const field1_OnChange = (e) => setField1(e.target.value);
  const field2_OnChange = (e) => setField2(e.target.value);


  // ===========================================================
  // Field 2 Type

  const [field2_type, set_field2_type] = useState("password");

  // ===========================================================
  // Function - Change Field 2 Type On Click

  const changeTypeOnClick = () => {
    field2_type === "password" 
    ? set_field2_type("text")
    : set_field2_type("password");
  };

  // ===========================================================
  // Function - On Submit

  const onSubmit = (e) => {
    e.preventDefault();

    if (!field1.trim() || !field2.trim()) {
      alert("Заполните все поля")
    } else {
      console.log("Field 1:", field1);
      console.log("Field 2:", field2);
      setField1("");
      setField2("");
      set_field2_type("password");
    }
  };

  return (
    <section className="facebook-login-page">
      <div className="container">
        <div className="facebook-login-page-inner">
          <div className="facebook-login-page-left">
            <h1>facebook</h1>
            <p>
              Facebook помогает вам всегда оставаться на связи и общаться со
              своими знакомыми.
            </p>
          </div>
          <form className="facebook-login-page-right">

            <input
              onChange={field1_OnChange}
              value={field1}
              type="text"
              placeholder="Электронный адрес или номер телефона"
              autoComplete="off"
            />

            <input 
              onChange={field2_OnChange}
              value={field2}
              type={field2_type} 
              placeholder="Пароль" 
              autoComplete="off" />
              {
                field2_type === "password" 
                ? <EyeOff className="eye" onClick={changeTypeOnClick} /> 
                : <Eye className="eye" onClick={changeTypeOnClick} />
              }
              
            <input 
              onClick={onSubmit}
              type="submit" 
              value="Вход" />
          </form>
        </div>
      </div>
    </section>
  );
};

export default Facebook;