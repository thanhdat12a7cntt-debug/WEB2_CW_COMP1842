import React from 'react';

export const AddHelp = ({
  itemKey,
  setKey,
  value,
  setValue,
  category,
  setCategory, // ✅ Đã bổ sung prop setCategory
  loading,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label>Key: </label>
        <input
          type="text"
          value={itemKey}
          onChange={(e) => setKey(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Value: </label>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Category: </label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)} // ✅ Sửa từ setValue thành setCategory
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Loading...' : 'Create'}
      </button>
    </form>
  );
};