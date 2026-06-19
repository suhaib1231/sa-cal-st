import React, { useState, useMemo } from 'react';
import { BAR_SIZES, fmt, fmtInt } from '../utils/constants.js';
import { calculateSlabWithBeams } from '../utils/calculations.js';
import BBSTable from './BBSTable.jsx';

function SlabWithBeams() {
  const [slabL, setSlabL] = useState(600);
  const [slabW, setSlabW] = useState(500);
  const [slabThickness, setSlabThickness] = useState(15);
  const [slabCover, setSlabCover] = useState(2);
  const [slabMainBarId, setSlabMainBarId] = useState("12");
  const [slabMainSpacing, setSlabMainSpacing] = useState(15);
  const [slabDistBarId, setSlabDistBarId] = useState("10");
  const [slabDistSpacing, setSlabDistSpacing] = useState(20);
  const [slabTwoLayers, setSlabTwoLayers] = useState(true);
  const [elementCount, setElementCount] = useState(1);

  const [beams, setBeams] = useState([
    { name: "جسر رئيسي 1", span: 600, width: 30, height: 60, cover: 4,
      topBarId: "16", topBarCount: 3, botBarId: "20", botBarCount: 4,
      stirrupBarId: "10", stirrupSpacing: 15, stirrupHookType: "135-stirrup" }
  ]);

  const calc = useMemo(() => {
    return calculateSlabWithBeams({
      slabL, slabW, slabThickness, slabCover,
      slabMainBarId, slabMainSpacing,
      slabDistBarId, slabDistSpacing,
      slabTwoLayers, beams, elementCount
    });
  }, [slabL, slabW, slabThickness, slabCover, slabMainBarId, slabMainSpacing,
      slabDistBarId, slabDistSpacing, slabTwoLayers, beams, elementCount]);

  const addBeam = () => {
    setBeams([...beams, {
      name: `جسر ${beams.length + 1}`,
      span: 500, width: 25, height: 50, cover: 4,
      topBarId: "16", topBarCount: 3, botBarId: "20", botBarCount: 4,
      stirrupBarId: "10", stirrupSpacing: 15, stirrupHookType: "135-stirrup"
    }]);
  };

  const updateBeam = (idx, field, value) => {
    const newBeams = [...beams];
    newBeams[idx] = { ...newBeams[idx], [field]: value };
    setBeams(newBeams);
  };

  const removeBeam = (idx) => {
    setBeams(beams.filter((_, i) => i !== idx));
  };

  return (
    <div className="calc-body">
      <div className="formula-box">
        <div className="formula-title">📐 سقف مع جسور (Slab with Beams) - المعادلات</div>
        <div className="formula-content">
          {`حساب البلاطة:
عدد الأسياخ = (الطول - 2×الغطاء) / التباعد + 1
طول السيخ = العرض - 2×الغطاء

حساب الجسور:
طول الحديد = البحر + الهوكات (إن وجدت)
عدد الكانات = البحر / التباعد + 1
محيط الكانة = 2×(b-2c) + 2×(h-2c) + الهوكات

الوزن الكلي = وزن البلاطة + مجموع أوزان الجسور`}
        </div>
        <div className="formula-desc">ACI 318-19 Chapter 7, 9, 25</div>
      </div>

      <div className="element-count-box">
        <span className="element-count-icon">🔢</span>
        <label className="field" style={{ flex: 1 }}>
          <span className="field-label">عدد الأسقف المتماثلة</span>
          <div className="field-input">
            <input type="number" value={elementCount} min={1} step={1}
              onChange={(e) => setElementCount(parseInt(e.target.value) || 1)} />
            <span className="unit">عنصر</span>
          </div>
        </label>
      </div>

      <div className="panel">
        <h3 className="panel-title">أبعاد البلاطة (Slab)</h3>
        <div className="grid-3">
          <label className="field">
            <span className="field-label">الطول L</span>
            <div className="field-input">
              <input type="number" value={slabL} onChange={(e) => setSlabL(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
          <label className="field">
            <span className="field-label">العرض W</span>
            <div className="field-input">
              <input type="number" value={slabW} onChange={(e) => setSlabW(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
          <label className="field">
            <span className="field-label">السماكة</span>
            <div className="field-input">
              <input type="number" value={slabThickness} onChange={(e) => setSlabThickness(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
        <div className="grid-2 mt">
          <label className="field">
            <span className="field-label">الغطاء الخرساني</span>
            <div className="field-input">
              <input type="number" value={slabCover} onChange={(e) => setSlabCover(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
          <label className="check-field">
            <input type="checkbox" checked={slabTwoLayers} onChange={(e) => setSlabTwoLayers(e.target.checked)} />
            <span>بلاطة ذات طبقتين (علوي وسفلي)</span>
          </label>
        </div>
      </div>

      <div className="panel">
        <h3 className="panel-title">حديد البلاطة</h3>
        <div className="grid-2">
          <label className="field">
            <span className="field-label">قطر الحديد الرئيسي</span>
            <select value={slabMainBarId} onChange={(e) => setSlabMainBarId(e.target.value)}>
              {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
            </select>
          </label>
          <label className="field">
            <span className="field-label">تباعد الحديد الرئيسي</span>
            <div className="field-input">
              <input type="number" value={slabMainSpacing} onChange={(e) => setSlabMainSpacing(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
        <div className="grid-2 mt">
          <label className="field">
            <span className="field-label">قطر حديد التوزيع</span>
            <select value={slabDistBarId} onChange={(e) => setSlabDistBarId(e.target.value)}>
              {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
            </select>
          </label>
          <label className="field">
            <span className="field-label">تباعد حديد التوزيع</span>
            <div className="field-input">
              <input type="number" value={slabDistSpacing} onChange={(e) => setSlabDistSpacing(parseFloat(e.target.value) || 0)} />
              <span className="unit">سم</span>
            </div>
          </label>
        </div>
      </div>

      <div className="panel">
        <h3 className="panel-title">
          الجسور (Beams)
          <button className="btn-add" onClick={addBeam}>+ إضافة جسر</button>
        </h3>
        {beams.map((beam, idx) => (
          <div key={idx} className="beam-item">
            <div className="beam-header">
              <input type="text" value={beam.name} onChange={(e) => updateBeam(idx, 'name', e.target.value)}
                className="beam-name-input" />
              <button className="btn-remove" onClick={() => removeBeam(idx)}>حذف</button>
            </div>
            <div className="grid-3">
              <label className="field">
                <span className="field-label">البحر (سم)</span>
                <div className="field-input">
                  <input type="number" value={beam.span} onChange={(e) => updateBeam(idx, 'span', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
              <label className="field">
                <span className="field-label">العرض bw (سم)</span>
                <div className="field-input">
                  <input type="number" value={beam.width} onChange={(e) => updateBeam(idx, 'width', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
              <label className="field">
                <span className="field-label">الارتفاع h (سم)</span>
                <div className="field-input">
                  <input type="number" value={beam.height} onChange={(e) => updateBeam(idx, 'height', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
            </div>
            <div className="grid-3 mt">
              <label className="field">
                <span className="field-label">قطر العلوي</span>
                <select value={beam.topBarId} onChange={(e) => updateBeam(idx, 'topBarId', e.target.value)}>
                  {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
                </select>
              </label>
              <label className="field">
                <span className="field-label">عدد العلوي</span>
                <div className="field-input">
                  <input type="number" value={beam.topBarCount} onChange={(e) => updateBeam(idx, 'topBarCount', parseInt(e.target.value) || 0)} />
                </div>
              </label>
              <label className="field">
                <span className="field-label">قطر السفلي</span>
                <select value={beam.botBarId} onChange={(e) => updateBeam(idx, 'botBarId', e.target.value)}>
                  {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
                </select>
              </label>
            </div>
            <div className="grid-3 mt">
              <label className="field">
                <span className="field-label">عدد السفلي</span>
                <div className="field-input">
                  <input type="number" value={beam.botBarCount} onChange={(e) => updateBeam(idx, 'botBarCount', parseInt(e.target.value) || 0)} />
                </div>
              </label>
              <label className="field">
                <span className="field-label">قطر الكانات</span>
                <select value={beam.stirrupBarId} onChange={(e) => updateBeam(idx, 'stirrupBarId', e.target.value)}>
                  {BAR_SIZES.map(b => <option key={b.id} value={b.id}>Ø{b.db} مم</option>)}
                </select>
              </label>
              <label className="field">
                <span className="field-label">تباعد الكانات</span>
                <div className="field-input">
                  <input type="number" value={beam.stirrupSpacing} onChange={(e) => updateBeam(idx, 'stirrupSpacing', parseFloat(e.target.value) || 0)} />
                </div>
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="panel result-panel">
        <h3 className="panel-title">📊 جدول حديد التسليح - سقف مع جسور</h3>
        <BBSTable rows={calc.rows} totalWeight={calc.totalWeight} elementCount={elementCount} />
        <div className="summary-strip">
          <span>مساحة البلاطة: <strong>{fmt(calc.slabArea, 2)} م²</strong></span>
          <span>حجم البلاطة: <strong>{fmt(calc.slabVolume, 2)} م³</strong></span>
          <span>كثافة الحديد: <strong>{fmt(calc.kgPerM2, 2)} كغم/م²</strong></span>
          <span>عدد الجسور: <strong>{beams.length}</strong></span>
        </div>
      </div>
    </div>
  );
}

export default SlabWithBeams;