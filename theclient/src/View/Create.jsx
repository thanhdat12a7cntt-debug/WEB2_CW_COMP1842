import React, { useState } from 'react';
import axios from 'axios';
import { AddHelp } from '../Component/CreateForm';

export function CreateFormHelp() {
  const [itemKey, setItemKey] = useState('');
  const [value, setValue] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateButton = async (e) => {
    e.preventDefault();

    if (!itemKey || !value || !category) {
      alert('Please enter all fields');
      return; 
    }

    setLoading(true);

    try {
      // ✅ Sửa key/value/category thành Key/Value/Category khớp với Model Backend
      await axios.post('/api/help', {
        Key: itemKey,
        Value: value,
        Category: category,
      });

      alert('Successfully Created');
      setItemKey('');
      setValue('');
      setCategory('');
    } catch (error) {
      console.error('Error During Create:', error);
      alert('An error occurred during creation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Create Help Item</h2>
      <AddHelp
        itemKey={itemKey}
        setKey={setItemKey}
        value={value}
        setValue={setValue}
        category={category}
        setCategory={setCategory}
        loading={loading}
        onSubmit={handleCreateButton}
      />
    </div>
  );
}