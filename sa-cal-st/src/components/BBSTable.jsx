import React from 'react';
import { fmt, fmtInt } from '../utils/constants.js';

function BBSTable({ rows, totalWeight, elementCount = 1 }) {
  const totalTons = totalWeight / 1000;
  const grandTotalWeight = totalWeight * elementCount;
  const grandTotalTons = grandTotalWeight / 1000;

  return (
    <div className="bbs-wrap">
      <table className="bbs-table">
        <thead>
          <tr>
            <th>الوصف</th>
            <th>القطر</th>
            <th>العدد</th>
            <th>الطول (م)</th>
            <th>الطول الكلي (م)</th>
            <th>الوزن (كغم)</th>
            <th>الوزن (طن)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="desc">{r.desc}</td>
              <td className="num">Ø{r.db}</td>
              <td className="num">{fmtInt(r.count)}</td>
              <td className="num">{fmt(r.length, 3)}</td>
              <td className="num">{fmt(r.totalLength, 2)}</td>
              <td className="num weight">{fmt(r.weight, 2)}</td>
              <td className="num weight">{fmt(r.weight / 1000, 4)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={5} className="total-label">الوزن الإجمالي للعنصر الواحد</td>
            <td className="num weight total">{fmt(totalWeight, 2)} كغم</td>
            <td className="num weight total">{fmt(totalTons, 4)} طن</td>
          </tr>
          {elementCount > 1 && (
            <tr className="grand-total-row">
              <td colSpan={5} className="total-label">
                الوزن الكلي × {elementCount} عنصر
              </td>
              <td className="num weight grand-total">{fmt(grandTotalWeight, 2)} كغم</td>
              <td className="num weight grand-total">{fmt(grandTotalTons, 4)} طن</td>
            </tr>
          )}
        </tfoot>
      </table>
    </div>
  );
}

export default BBSTable;