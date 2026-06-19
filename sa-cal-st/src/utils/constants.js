// ACI 318-19 Standard Bar Sizes
export const BAR_SIZES = [
  { id: "8", db: 8, area: 50.3, w: 0.395 },
  { id: "10", db: 10, area: 78.5, w: 0.617 },
  { id: "12", db: 12, area: 113.1, w: 0.888 },
  { id: "14", db: 14, area: 153.9, w: 1.208 },
  { id: "16", db: 16, area: 201.1, w: 1.578 },
  { id: "18", db: 18, area: 254.5, w: 1.998 },
  { id: "20", db: 20, area: 314.2, w: 2.466 },
  { id: "22", db: 22, area: 380.1, w: 2.984 },
  { id: "25", db: 25, area: 490.9, w: 3.853 },
  { id: "28", db: 28, area: 615.8, w: 4.834 },
  { id: "32", db: 32, area: 804.2, w: 6.313 },
  { id: "36", db: 36, area: 1017.9, w: 7.990 },
  { id: "40", db: 40, area: 1256.6, w: 9.865 },
];

export const barById = (id) => BAR_SIZES.find((b) => b.id === id);

// ACI 318-19 Table 25.3.1 - Minimum bend diameter
export const bendDiameterFactor = (db) => {
  if (db <= 25) return 6;
  if (db <= 32) return 8;
  return 10;
};

// Hook geometry per ACI 318-19
export const hookGeometry = (db, hookType) => {
  const Db = bendDiameterFactor(db) * db;
  let extension = 0;
  let bendAngleDesc = "";
  
  if (hookType === "90-main") {
    extension = 12 * db;
    bendAngleDesc = "90°";
  } else if (hookType === "180-main") {
    extension = Math.max(4 * db, 65);
    bendAngleDesc = "180°";
  } else if (hookType === "90-stirrup") {
    extension = Math.max(6 * db, 75);
    bendAngleDesc = "90° (وصلة عقدة)";
  } else if (hookType === "135-stirrup") {
    extension = Math.max(6 * db, 75);
    bendAngleDesc = "135° (زلزالي)";
  }
  
  return { Db, extension, bendAngleDesc };
};

export const hookCutLengthAddition = (db, hookType) => {
  const { Db, extension } = hookGeometry(db, hookType);
  const r = Db / 2 + db / 2;
  let angleRad;
  
  if (hookType === "90-main" || hookType === "90-stirrup") angleRad = Math.PI / 2;
  else angleRad = Math.PI;
  if (hookType === "135-stirrup") angleRad = (135 * Math.PI) / 180;
  
  const arc = r * angleRad;
  return arc + extension;
};

// Development length per ACI 318-19 Chapter 25.4
export const developmentLength = ({ db, fy, fc, topBar, epoxy, lightweight }) => {
  const lambda = lightweight ? 0.75 : 1.0;
  const psi_t = topBar ? 1.3 : 1.0;
  let psi_e = 1.0;
  if (epoxy) psi_e = db <= 19 ? 1.5 : 1.5;
  const psi_s = db <= 19 ? 0.8 : 1.0;
  
  let combined = psi_t * psi_e;
  if (combined > 1.7) combined = 1.7;
  
  const cb_ktr_over_db = 1.5;
  const sqrtFc = Math.sqrt(fc);
  
  let ld = (fy / (1.1 * lambda * sqrtFc)) * ((combined * psi_s) / cb_ktr_over_db) * db;
  const ldMin = 300;
  ld = Math.max(ld, ldMin);
  ld = Math.ceil(ld / 10) * 10;
  
  return ld;
};

export const lapSpliceLength = (ld, spliceClass) => {
  const factor = spliceClass === "A" ? 1.0 : 1.3;
  let lap = ld * factor;
  lap = Math.max(lap, 300);
  lap = Math.ceil(lap / 10) * 10;
  return lap;
};

// Helper functions
export const fmt = (n, d = 2) => {
  if (!isFinite(n)) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
};

export const fmtInt = (n) => {
  if (!isFinite(n)) return "—";
  return Math.round(n).toLocaleString("en-US");
};

export const barCount = (length, spacing) => {
  return Math.floor(length / spacing) + 1;
};