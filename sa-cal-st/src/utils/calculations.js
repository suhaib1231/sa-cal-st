import { barById, barCount, hookCutLengthAddition, fmt, fmtInt } from './constants.js';

// Raft Foundation Calculation
export const calculateRaft = (params) => {
  const {
    L, W, H, cover,
    bottomBarXId, bottomBarYId, bottomSpacingX, bottomSpacingY,
    topBarXId, topBarYId, topSpacingX, topSpacingY,
    columns, // Array of column objects
    dropPanels, // Array of drop panel objects
    thickenedZones // Array of thickened zone objects
  } = params;

  const bottomBarX = barById(bottomBarXId);
  const bottomBarY = barById(bottomBarYId);
  const topBarX = barById(topBarXId);
  const topBarY = barById(topBarYId);

  const rows = [];
  let totalWeight = 0;

  // Bottom layer X direction
  const botXLen = (L - 2 * cover) / 100;
  const botXCount = barCount(W - 2 * cover, bottomSpacingX);
  const botXTotalLen = botXLen * botXCount;
  const botXWeight = botXTotalLen * bottomBarX.w;
  
  rows.push({
    desc: "حديد سفلي اتجاه الطول (Bottom X)",
    db: bottomBarX.db,
    count: botXCount,
    length: botXLen,
    totalLength: botXTotalLen,
    weight: botXWeight
  });
  totalWeight += botXWeight;

  // Bottom layer Y direction
  const botYLen = (W - 2 * cover) / 100;
  const botYCount = barCount(L - 2 * cover, bottomSpacingY);
  const botYTotalLen = botYLen * botYCount;
  const botYWeight = botYTotalLen * bottomBarY.w;
  
  rows.push({
    desc: "حديد سفلي اتجاه العرض (Bottom Y)",
    db: bottomBarY.db,
    count: botYCount,
    length: botYLen,
    totalLength: botYTotalLen,
    weight: botYWeight
  });
  totalWeight += botYWeight;

  // Top layer X direction
  const topXLen = (L - 2 * cover) / 100;
  const topXCount = barCount(W - 2 * cover, topSpacingX);
  const topXTotalLen = topXLen * topXCount;
  const topXWeight = topXTotalLen * topBarX.w;
  
  rows.push({
    desc: "حديد علوي اتجاه الطول (Top X)",
    db: topBarX.db,
    count: topXCount,
    length: topXLen,
    totalLength: topXTotalLen,
    weight: topXWeight
  });
  totalWeight += topXWeight;

  // Top layer Y direction
  const topYLen = (W - 2 * cover) / 100;
  const topYCount = barCount(L - 2 * cover, topSpacingY);
  const topYTotalLen = topYLen * topYCount;
  const topYWeight = topYTotalLen * topBarY.w;
  
  rows.push({
    desc: "حديد علوي اتجاه العرض (Top Y)",
    db: topBarY.db,
    count: topYCount,
    length: topYLen,
    totalLength: topYTotalLen,
    weight: topYWeight
  });
  totalWeight += topYWeight;

  // Column reinforcement (dowels + extension)
  if (columns && columns.length > 0) {
    columns.forEach((col, idx) => {
      const colBar = barById(col.barId);
      const embedDepth = col.embedDepth || 50;
      const extensionHeight = col.extensionHeight || 100;
      const colLen = (embedDepth + extensionHeight) / 100;
      const colTotalLen = colLen * col.count;
      const colWeight = colTotalLen * colBar.w;
      
      rows.push({
        desc: `أسياخ عمود ${idx + 1} (${col.type}) - Ø${colBar.db}`,
        db: colBar.db,
        count: col.count,
        length: colLen,
        totalLength: colTotalLen,
        weight: colWeight
      });
      totalWeight += colWeight;
    });
  }

  // Drop panels reinforcement
  if (dropPanels && dropPanels.length > 0) {
    dropPanels.forEach((dp, idx) => {
      const dpBar = barById(dp.barId);
      const dpLen = (dp.length - 2 * cover) / 100;
      const dpCount = barCount(dp.width - 2 * cover, dp.spacing);
      const dpTotalLen = dpLen * dpCount;
      const dpWeight = dpTotalLen * dpBar.w;
      
      rows.push({
        desc: `حديد تكثيف بلاطة ${idx + 1} (Drop Panel)`,
        db: dpBar.db,
        count: dpCount,
        length: dpLen,
        totalLength: dpTotalLen,
        weight: dpWeight
      });
      totalWeight += dpWeight;
    });
  }

  // Thickened zones
  if (thickenedZones && thickenedZones.length > 0) {
    thickenedZones.forEach((tz, idx) => {
      const tzBar = barById(tz.barId);
      const tzLen = (tz.length - 2 * cover) / 100;
      const tzCount = barCount(tz.width - 2 * cover, tz.spacing);
      const tzTotalLen = tzLen * tzCount;
      const tzWeight = tzTotalLen * tzBar.w;
      
      rows.push({
        desc: `حديد منطقة سميكة ${idx + 1} (Thickened Zone)`,
        db: tzBar.db,
        count: tzCount,
        length: tzLen,
        totalLength: tzTotalLen,
        weight: tzWeight
      });
      totalWeight += tzWeight;
    });
  }

  const area = (L / 100) * (W / 100);
  const volume = area * (H / 100);
  
  return {
    rows,
    totalWeight,
    area,
    volume,
    kgPerM2: totalWeight / area,
    kgPerM3: totalWeight / volume
  };
};

// Slab with Beams Calculation
export const calculateSlabWithBeams = (params) => {
  const {
    slabL, slabW, slabThickness, slabCover,
    slabMainBarId, slabMainSpacing,
    slabDistBarId, slabDistSpacing,
    slabTwoLayers,
    beams, // Array of beam objects
    elementCount
  } = params;

  const slabMainBar = barById(slabMainBarId);
  const slabDistBar = barById(slabDistBarId);
  
  const rows = [];
  let totalWeight = 0;

  // Slab bottom layer
  const slabMainLen = (slabL - 2 * slabCover) / 100;
  const slabMainCount = barCount(slabW - 2 * slabCover, slabMainSpacing);
  const slabMainTotalLen = slabMainLen * slabMainCount;
  const slabMainWeight = slabMainTotalLen * slabMainBar.w;
  
  rows.push({
    desc: "حديد سفلي رئيسي للبلاطة",
    db: slabMainBar.db,
    count: slabMainCount,
    length: slabMainLen,
    totalLength: slabMainTotalLen,
    weight: slabMainWeight
  });
  totalWeight += slabMainWeight;

  const slabDistLen = (slabW - 2 * slabCover) / 100;
  const slabDistCount = barCount(slabL - 2 * slabCover, slabDistSpacing);
  const slabDistTotalLen = slabDistLen * slabDistCount;
  const slabDistWeight = slabDistTotalLen * slabDistBar.w;
  
  rows.push({
    desc: "حديد سفلي توزيع للبلاطة",
    db: slabDistBar.db,
    count: slabDistCount,
    length: slabDistLen,
    totalLength: slabDistTotalLen,
    weight: slabDistWeight
  });
  totalWeight += slabDistWeight;

  // Slab top layer
  if (slabTwoLayers) {
    const slabTopMainLen = (slabL - 2 * slabCover) / 100;
    const slabTopMainCount = barCount(slabW - 2 * slabCover, slabMainSpacing);
    const slabTopMainTotalLen = slabTopMainLen * slabTopMainCount;
    const slabTopMainWeight = slabTopMainTotalLen * slabMainBar.w;
    
    rows.push({
      desc: "حديد علوي رئيسي للبلاطة",
      db: slabMainBar.db,
      count: slabTopMainCount,
      length: slabTopMainLen,
      totalLength: slabTopMainTotalLen,
      weight: slabTopMainWeight
    });
    totalWeight += slabTopMainWeight;

    const slabTopDistLen = (slabW - 2 * slabCover) / 100;
    const slabTopDistCount = barCount(slabL - 2 * slabCover, slabDistSpacing);
    const slabTopDistTotalLen = slabTopDistLen * slabTopDistCount;
    const slabTopDistWeight = slabTopDistTotalLen * slabDistBar.w;
    
    rows.push({
      desc: "حديد علوي توزيع للبلاطة",
      db: slabDistBar.db,
      count: slabTopDistCount,
      length: slabTopDistLen,
      totalLength: slabTopDistTotalLen,
      weight: slabTopDistWeight
    });
    totalWeight += slabTopDistWeight;
  }

  // Beams
  if (beams && beams.length > 0) {
    beams.forEach((beam, idx) => {
      const topBar = barById(beam.topBarId);
      const botBar = barById(beam.botBarId);
      const stirrupBar = barById(beam.stirrupBarId);

      const beamLen = beam.span / 100;
      
      // Top bars
      const topTotalLen = beamLen * beam.topBarCount;
      const topWeight = topTotalLen * topBar.w;
      rows.push({
        desc: `جسر ${idx + 1} - حديد علوي`,
        db: topBar.db,
        count: beam.topBarCount,
        length: beamLen,
        totalLength: topTotalLen,
        weight: topWeight
      });
      totalWeight += topWeight;

      // Bottom bars
      const botTotalLen = beamLen * beam.botBarCount;
      const botWeight = botTotalLen * botBar.w;
      rows.push({
        desc: `جسر ${idx + 1} - حديد سفلي`,
        db: botBar.db,
        count: beam.botBarCount,
        length: beamLen,
        totalLength: botTotalLen,
        weight: botWeight
      });
      totalWeight += botWeight;

      // Stirrups
      const coreB = beam.width - 2 * beam.cover;
      const coreH = beam.height - 2 * beam.cover;
      const stirrupPerimCm = 2 * (coreB + coreH);
      const hookAddMm = hookCutLengthAddition(stirrupBar.db, beam.stirrupHookType) * 2;
      const stirrupLenM = (stirrupPerimCm * 10 + hookAddMm) / 1000;
      const stirrupCount = Math.floor(beam.span / beam.stirrupSpacing) + 1;
      const stirrupTotalLen = stirrupLenM * stirrupCount;
      const stirrupWeight = stirrupTotalLen * stirrupBar.w;
      
      rows.push({
        desc: `جسر ${idx + 1} - كانات`,
        db: stirrupBar.db,
        count: stirrupCount,
        length: stirrupLenM,
        totalLength: stirrupTotalLen,
        weight: stirrupWeight
      });
      totalWeight += stirrupWeight;
    });
  }

  const slabArea = (slabL / 100) * (slabW / 100);
  const slabVolume = slabArea * (slabThickness / 100);
  
  return {
    rows,
    totalWeight: totalWeight * (elementCount || 1),
    slabArea,
    slabVolume,
    kgPerM2: totalWeight / slabArea,
    kgPerM3: totalWeight / slabVolume
  };
};