import React from 'react';

const ComparisonTable = ({ headers, rows, highlightCol = 1 }) => {
  return (
    <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
      <table className="comparison-table" style={{ border: 'none' }}>
        <thead>
          <tr>
            {headers.map((header, i) => (
              <th key={i} className={i === highlightCol ? 'highlight-col' : ''}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`${cellIndex === highlightCol ? 'highlight-col' : ''} ${
                    cell === '✓' || cell === 'Yes' || cell === 'Unlimited' ? 'check' :
                    cell === '✗' || cell === 'No' ? 'cross' : ''
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComparisonTable;
