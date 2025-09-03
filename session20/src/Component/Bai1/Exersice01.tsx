import React from "react";

export const Exersice01 = () => {
  const [value, setValue] = React.useState({ str: "", error: false });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length < 5) {
      setValue((prev) => ({ ...prev, error: true }));
    } else {
      setValue((prev) => ({ ...prev, str: e.target.value, error: false }));
    }
  };

  return (
    <form action="">
      <h1>Kiểm tra độ dài của chuổi nhập vào</h1>
      <input type="text" name="value" id="value" onChange={handleChange} />
      {value.error && <p>Chuỗi nhập vào phải dài hơn 5 ký tự</p>}
    </form>
  );
};
