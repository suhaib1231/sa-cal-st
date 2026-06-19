import React, { useState, useMemo } from 'react';
import { BAR_SIZES, barById, fmt, fmtInt } from '../utils/constants.js';
import { calculateRaft } from '../utils/calculations.js';
import BBSTable from './BBSTable.jsx';

function RaftFoundation() {
  const [L, setL] = useState(1500);
  const [W, setW] = useState(1200);
  const [H, setH] = useState(80);
  const [cover, setCover] = useState(7.5);
  const [bottomBarXId, setBottomBarXId] = useState("20");
  const [bottomBarYId, setBottomBarYId] = useState("20");
  const [bottomSpacingX, setBottomSpacingX] = useState(15);
  const [bottomSpacingY, setBottomSpacingY] = useState(15);
  const [topBarXId, setTopBarXId] = useState("16");
  const [topBarYId, setTopBarYId] = useState("16");
  const [topSpacingX, setTopSpacingX] = useState(20);
  const [topSpacingY, setTopSpacingY] = useState(20);
  const [elementCount, setElementCount] = useState(1);

  // Columns
  const [columns, setColumns] = useState([
    { type: "داخلي", barId: "20", count: 8, embedDepth: 50, extensionHeight: 100 },
    { type: "ركن", barId: "20", count: 4, embedDepth: 50, extensionHeight: 100 },
    { type: "طرفي", barId: "20", count: 6, embedDepth: 50, extensionHeight: 100 }
  ]);

  // Drop Panels
  const [dropPanels, setDropPanels] = useState([
    { length: 200, width: 200, barId: "16", spacing: 15 }
  ]);

  // Thickened Zones
  const [thickenedZones, setThickenedZones] = useState([]);

  const calc = useMemo(() => {
    return calculateRaft({
      L, W, H, cover,
      bottomBarXId, bottomBarYId, bottomSpacingX, bottomSpacingY,
      topBarXId, topBarYId, topSpacingX, topSpacingY,
      columns, dropPanels, thickenedZones
    });
  }, [L, W, H, cover, bottomBarXId, bottomBarYId, bottomSpacingX, bottomSpacingY,
      topBarXId, topBarYId, topSpacingX, topSpacingY, columns, dropPanels, thickenedZones]);

  const addColumn = () => {
    setColumns([...columns, { type: "داخلي", barId: "20", count: 8, embedDepth: 50, extensionHeight: 100 }]);
  };

  const updateColumn = (idx, field, value) => {
    const newCols = [...columns];
    newCols[idx] = { ...newCols[idx], [field]: value };
    setColumns(newCols);
  };

  const removeColumn = (idx) => {
    setColumns(columns.filter((_, i) => i !== idx));
  };

  const addDropPanel = () => {
    setDropPanels([...dropPanels, { length: 200, width: 200, barId: "16", spacing: 15 }]);
  };

  const updateDropPanel = (idx, field, value) => {
    const newDps = [...dropPanels];
    newDps[idx] = { ...newDps[idx], [field]: value };
    setDropPanels(newDps);
  };

  const removeDropPanel = (idx) => {
    setDropPanels(dropPanels.filter((_, i) => i !== idx));
  };

  return (
    <div className="calc-body">
      <div className="formula-box">
        <div className="formula-title">📐 أساس الرفت (Raft Foundation) - المعادلات</div>
        <div className="formula-content">
          {`عدد الأسياخ = (الطول - 2×الغطاء) / التباعد + 1
طول السيخ = العرض - 2×الغطاء
وزن السيخ = الطول × وزن المتر الطولي
الوزن الكلي = مجموع أوزان جميع الأسياخ

مكونات الرفت:
• حديد سفلي (طبقتين متعامدتين)
• حديد علوي (طبقتين متعامدتين)
• أسياخ الأعمدة (Dowels + Extension)
• حديد مناطق التكثيف (Drop Panels)
• حديد المناطق السميكة (Thickened Zones)`}
        </div>
        <div className="formula-desc">ACI 318-19 Chapter 13, 25</div>
      </div>

      <div className="element-count-box">
        <span className="element-count-icon">🔢</span>
        <label className="field" style={{ flex: 1 }}>
          <span className="field-label">عدد أساسات الرفت</span>
          <div className="field-input">
            <input type="number" value={elementCount} min={1} step={1}
              onChange={(e) => setElementCount(parseInt(e.target.value) || 1)} />
            <span className="unit">عنصر</span>
          </div>
        </label>
      </div>

      <div className="panel">
        <h3 className="panel-title">أبعاد أساس الرفت</h3>
        <div className="grid-3">
          <label className="field">
            <span className="field-label">الطول L</span>
            <div className="field-input">
              <input type="number" value={L} onChange={(e) => setL(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
          <label className="field">
            <span className="field-label">العرض W</span>
            <div className="field-input">
              <input type="number" value={W} onChange={(e) => setW(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
          <label className="field">
            <span className="field-label">السماكة H</span>
            <div className="field-input">
              <input type="number" value={H} onChange={(e) => setH(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
        <div className="grid-2 mt">
          <label className="field">
            <span className="field-label">الغطاء الخرساني</span>
            <div className="field-input">
              <input type="number" value={cover} onChange={(e) => setCover(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
      </div>

      <div className="panel">
        <h3 className="panel-title">الحديد السفلي (Bottom Layer)</h3>
        <div className="grid-2">
          <label className="field">
            <span className="field-label">قطر الحديد اتجاه الطول</span>
            <select value={bottomBarXId} onChange={(e) => setBottomBarXId(e.target.value)}>
              {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
            </select>
          </label>
          <label className="field">
            <span className="field-label">تباعد الحديد الطولي</span>
            <div className="field-input">
              <input type="number" value={bottomSpacingX} onChange={(e) => setBottomSpacingX(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
        <div className="grid-2 mt">
          <label className="field">
            <span className="field-label">قطر الحديد اتجاه العرض</span>
            <select value={bottomBarYId} onChange={(e) => setBottomBarYId(e.target.value)}>
              {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
            </select>
          </label>
          <label className="field">
            <span className="field-label">تباعد الحديد العرضي</span>
            <div className="field-input">
              <input type="number" value={bottomSpacingY} onChange={(e) => setBottomSpacingY(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
      </div>

      <div className="panel">
        <h3 className="panel-title">الحديد العلوي (Top Layer)</h3>
        <div className="grid-2">
          <label className="field">
            <span className="field-label">قطر الحديد اتجاه الطول</span>
            <select value={topBarXId} onChange={(e) => setTopBarXId(e.target.value)}>
              {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
            </select>
          </label>
          <label className="field">
            <span className="field-label">تباعد الحديد الطولي</span>
            <div className="field-input">
              <input type="number" value={topSpacingX} onChange={(e) => setTopSpacingX(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
        <div className="grid-2 mt">
          <label className="field">
            <span className="field-label">قطر الحديد اتجاه العرض</span>
            <select value={topBarYId} onChange={(e) => setTopBarYId(e.target.value)}>
              {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
            </select>
          </label>
          <label className="field">
            <span className="field-label">تباعد الحديد العرضي</span>
            <div className="field-input">
              <input type="number" value={topSpacingY} onChange={(e) => setTopSpacingY(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
      </div>

      <div className="panel">
        <h3 className="panel-title">
          أسياخ الأعمدة (Column Dowels)
          <button className="btn-add" onClick={addColumn}>+ إضافة عمود</button>
        </h3>
        {columns.map((col, idx) => (
          <div key={idx} className="column-item">
            <div className="grid-3">
              <label className="field">
                <span className="field-label">نوع العمود</span>
                <select value={col.type} onChange={(e) => updateColumn(idx, 'type', e.target.value)}>
                  <option value="داخلي">داخلي</option>
                  <option value="طرفي">طرفي</option>
                  <option value="ركن">ركن</option>
                </select>
              </label>
              <label className="field">
                <span className="field-label">قطر السيخ</span>
                <select value={col.barId} onChange={(e) => updateColumn(idx, 'barId', e.target.value)}>
                  {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
                </select>
              </label>
              <label className="field">
                <span className="field-label">عدد الأسياخ</span>
                <div className="field-input">
                  <input type="number" value={col.count} onChange={(e) => updateColumn(idx, 'count', parseInt(e.target.value) || 0)} />
                </div>
              </label>
            </div>
            <div className="grid-2 mt">
              <label className="field">
                <span className="field-label">عمق التغريز (سم)</span>
                <div className="field-input">
                  <input type="number" value={col.embedDepth} onChange={(e) => updateColumn(idx, 'embedDepth', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
              <label className="field">
                <span className="field-label">الامتداد للأعلى (سم)</span>
                <div className="field-input">
                  <input type="number" value={col.extensionHeight} onChange={(e) => updateColumn(idx, 'extensionHeight', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
            </div>
            <button className="btn-remove" onClick={() => removeColumn(idx)}>حذف</button>
          </div>
        ))}
      </div>

      <div className="panel">
        <h3 className="panel-title">
          مناطق التكثيف (Drop Panels)
          <button className="btn-add" onClick={addDropPanel}>+ إضافة منطقة تكثيف</button>
        </h3>
        {dropPanels.map((dp, idx) => (
          <div key={idx} className="drop-panel-item">
            <div className="grid-3">
              <label className="field">
                <span className="field-label">الطول (سم)</span>
                <div className="field-input">
                  <input type="number" value={dp.length} onChange={(e) => updateDropPanel(idx, 'length', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
              <label className="field">
                <span className="field-label">العرض (سم)</span>
                <div className="field-input">
                  <input type="number" value={dp.width} onChange={(e) => updateDropPanel(idx, 'width', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
              <label className="field">
                <span className="field-label">قطر الحديد</span>
                <select value={dp.barId} onChange={(e) => updateDropPanel(idx, 'barId', e.target.value)}>
                  {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
                </select>
              </label>
            </div>
            <div className="grid-2 mt">
              <label className="field">
                <span className="field-label">التباعد (سم)</span>
                <div className="field-input">
                  <input type="number" value={dp.spacing} onChange={(e) => updateDropPanel(idx, 'spacing', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
            </div>
            <button className="btn-remove" onClick={() => removeDropPanel(idx)}>حذف</button>
          </div>
        ))}
      </div>

      <div className="panel result-panel">
        <h3 className="panel-title">📊 جدول حديد التسليح - أساس الرفت</h3>
        <BBSTable rows={calc.rows} totalWeight={calc.totalWeight} elementCount={elementCount} />
        <div className="summary-strip">
          <span>مساحة الرفت: <strong>{fmt(calc.area, 2)} م²</strong></span>
          <span>حجم الخرسانة: <strong>{fmt(calc.volume, 2)} م³</strong></span>
          <span>كثافة الحديد: <strong>{fmt(calc.kgPerM2, 2)} كغم/م²</strong></span>
          <span>نسبة الحديد: <strong>{fmt(calc.kgPerM3, 2)} كغم/م³</strong></span>
        </div>
      </div>
    </div>
  );
}

export default RaftFoundation;