import React, { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import store from './store';
import { setHeaderField, updateAmount } from './features/headerSlice';
import { addRow, updateRow, removeRow } from './features/detailSlice';
import './App.css';
import axios from 'axios';

const API_SAVE = 'http://15.199.189.8:8010/header/multiple';

function SalesEntry() {
  const dispatch = useDispatch();
  const header = useSelector((state) => state.header.data);
  const details = useSelector((state) => state.detail.rows);

  useEffect(() => {
    const total = details.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
    dispatch(updateAmount(total.toFixed(2)));
  }, [details, dispatch]);

  const handleHeaderChange = (field, value) => {
    dispatch(setHeaderField({ field, value }));
  };

  const handleDetailChange = (index, field, value) => {
    if (field === 'qty' || field === 'rate') {
      const num = parseFloat(value === '' ? 0 : value) || 0;
      const qty = field === 'qty' ? num : parseFloat(details[index].qty || 0) || 0;
      const rate = field === 'rate' ? num : parseFloat(details[index].rate || 0) || 0;
      const amount = (qty * rate).toFixed(2);
      dispatch(updateRow({ index, field, value: value === '' ? '' : num }));
      dispatch(updateRow({ index, field: 'amount', value: amount }));
    } else {
      dispatch(updateRow({ index, field, value }));
    }
  };

  const handleAdd = () => dispatch(addRow());
  const handleRemove = (index) => dispatch(removeRow(index));

  const handleSave = async () => {
    const payload = { ...header, detail_table: details };
    try {
      await axios.post(API_SAVE, payload);
      alert('Data Saved!');
    } catch (err) {
      console.error(err);
      alert('Save failed. Check console.');
    }
  };

  const handlePrint = () => window.print();

  const totalAmount = details
    .reduce((s, r) => s + (parseFloat(r.amount) || 0), 0)
    .toFixed(2);

  const OUTER_WIDTH = 1200;
  const BUTTON_COL_WIDTH = 130;
  const TABLE_LEFT_WIDTH = OUTER_WIDTH - BUTTON_COL_WIDTH;

  return (
    <div
      style={{
        width: `${OUTER_WIDTH}px`,
        margin: '18px auto',
        boxSizing: 'border-box',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h2
        style={{
          margin: 0,
          padding: '6px 0',
          textAlign: 'center',
          background: 'yellow',
        }}
      >
        Header
      </h2>

      <div
        style={{
          border: '1px solid black',
          padding: '10px',
          boxSizing: 'border-box',
          width: '100%',
          marginBottom: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 16,
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          <label style={{ minWidth: 70, marginLeft: '50px' }}>Vr No:</label>
          <input
            style={{ padding: 6, minWidth: 210 }}
            value={header.vr_no || ''}
            onChange={(e) => handleHeaderChange('vr_no', e.target.value)}
          />
          <label style={{ minWidth: 50, marginLeft: '90px' }}>Vr Date:</label>
          <input
            type="date"
            style={{ padding: 6, minWidth: 210 }}
            value={header.vr_date || ''}
            onChange={(e) => handleHeaderChange('vr_date', e.target.value)}
          />
          <label style={{ minWidth: 70, marginLeft: '30px' }}>Status:</label>
          <input
            style={{ padding: 6, minWidth: 180 }}
            value={header.status || ''}
            readOnly
          />
        </div>
        {/*  */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            alignItems: 'center',
          }}
        >
          <label style={{ minWidth: 70, marginLeft: '50px' }}>Ac Name:</label>
          <input
            style={{ padding: 6, minWidth: 615 }}
            value={header.ac_name || ''}
            onChange={(e) => handleHeaderChange('ac_name', e.target.value)}
          />
          <label style={{ minWidth: 70, marginLeft: '30px' }}>Ac Amt:</label>
          <input
            style={{ padding: 6, minWidth: 180 }}
            readOnly
            value={parseFloat(header.ac_amt || 0).toFixed(2)}
          />
        </div>
      </div>

      <h2
        style={{
          margin: 0,
          padding: '6px 0',
          textAlign: 'center',
          border: '1px solid black',
          borderBottom: 'none',
          backgroundColor: 'rgb(255, 223, 95)',
        }}
      >
        Detail
      </h2>

      <div style={{ display: 'flex', width: '100%' }}>
        <div
          style={{
            width: `${TABLE_LEFT_WIDTH}px`,
            border: '1px solid black',
            borderRight: 'none',
            boxSizing: 'border-box',
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              tableLayout: 'fixed',
            }}
            cellPadding="5"
            cellSpacing="0"
            border="1"
          >
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '460px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '80px' }} />
            </colgroup>

            <thead>
              <tr style={{ background: '#aaaeb3', textAlign: 'center' }}>
                <th>Sr No</th>
                <th>Item Code</th>
                <th>Item Name</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {details.map((row, index) => (
                <tr key={index}>
                  <td style={{ textAlign: 'center' }}>{row.sr_no}</td>
                  <td>
                    <input
                      style={{ width: '100%', padding: 6, boxSizing: 'border-box' }}
                      value={row.item_code || ''}
                      onChange={(e) => handleDetailChange(index, 'item_code', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      style={{ width: '100%', padding: 6, boxSizing: 'border-box' }}
                      value={row.item_name || ''}
                      onChange={(e) => handleDetailChange(index, 'item_name', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      step="1"
                      style={{
                        width: '100%',
                        padding: 6,
                        boxSizing: 'border-box',
                        textAlign: 'right',
                      }}
                      value={row.qty === '' || row.qty === undefined ? '' : row.qty}
                      onChange={(e) => handleDetailChange(index, 'qty', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      step="0.01"
                      style={{
                        width: '100%',
                        padding: 6,
                        boxSizing: 'border-box',
                        textAlign: 'right',
                      }}
                      value={row.rate === '' || row.rate === undefined ? '' : row.rate}
                      onChange={(e) => handleDetailChange(index, 'rate', e.target.value)}
                    />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {parseFloat(row.amount || 0).toFixed(2)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <button
                      onClick={() => handleRemove(index)}
                      style={{ padding: '4px 8px', cursor: 'pointer' }}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
              <tr style={{ fontWeight: '700', background: '#f4f4f4' }}>
                <td colSpan={5} style={{ textAlign: 'right', padding: 8 }}>
                  Total:
                </td>
                <td style={{ textAlign: 'right', padding: 8 }}>{totalAmount}</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          style={{
            width: `${BUTTON_COL_WIDTH}px`,
            border: '1px solid black',
            background: '#f9e29b',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: 12,
            gap: 8,
          }}
        >
          {['New', 'Insert', 'Save', 'Print'].map((label, idx) => (
            <button
              key={idx}
              onClick={
                label === 'Save'
                  ? handleSave
                  : label === 'Print'
                    ? handlePrint
                    : handleAdd
              }
              style={{
                width: 80,
                height: 36,
                cursor: 'pointer',
                fontWeight: 700,
                borderRadius: 6,
                border: '1px solid #c79b3b',
                background: '#ffd96a',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SalesEntry />
    </Provider>
  );
}
