import React from "react";

// 1. Phải bọc props trong cặp ngoặc nhọn { }
export const HelpList = ({ helps = [], handleEdit, handleDelete }) => {
  // 2. Bắt buộc phải có return
  return (
    <ul>
      {/* 3. Phải truyền tham số (help) vào hàm map */}
      {helps.map((help) => (
        <li key={help._id}>
          {/* 4. Đổi sang chữ hoa Key, Value, Category cho khớp với Model Mongoose */}
          <strong>{help.Key}</strong>
          <p>{help.Value}</p>
          <p>Category: {help.Category}</p>

          <button
            className="Button1"
            style={{ marginRight: '15px' }}
            onClick={() =>
              handleEdit(
                help._id,
                prompt("Enter Key Here", help.Key),
                prompt("Enter Value Here", help.Value),
                prompt("Enter Category Here", help.Category)
              )
            }
          >
            Edit
          </button>

          <button
            className="button2"
            onClick={() => handleDelete(help._id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};
export default HelpList;