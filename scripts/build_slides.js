const pptxgen = require("pptxgenjs");

const IMG = "/home/claude/house_rent_project/images/";
const C = { deep: "065A82", teal: "1C7293", midnight: "21295C", ice: "EAF3F7", white: "FFFFFF", ink: "16222B", gold: "F2B134" };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5

function titleBar(slide, kicker, title) {
  slide.addText(kicker.toUpperCase(), { x: 0.6, y: 0.35, w: 8, h: 0.35, fontSize: 13, bold: true, color: C.teal, fontFace: "Calibri", charSpacing: 2 });
  slide.addText(title, { x: 0.6, y: 0.65, w: 11.5, h: 0.75, fontSize: 30, bold: true, color: C.midnight, fontFace: "Cambria" });
}
function pageNum(slide, n) {
  slide.addText(String(n), { x: 12.7, y: 7.05, w: 0.5, h: 0.35, fontSize: 11, color: "9AA5AC", align: "right" });
}

// ---------------- Slide 1: Title ----------------
let s = pres.addSlide();
s.background = { color: C.midnight };
s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 7.5, fill: { color: C.midnight } });
s.addShape(pres.ShapeType.ellipse, { x: 9.8, y: -2.2, w: 6, h: 6, fill: { color: C.deep, transparency: 55 }, line: { type: "none" } });
s.addShape(pres.ShapeType.ellipse, { x: -2, y: 4.8, w: 5, h: 5, fill: { color: C.teal, transparency: 60 }, line: { type: "none" } });
s.addText("AI MINI GROUP PROJECT", { x: 0.9, y: 2.15, w: 8, h: 0.4, fontSize: 14, bold: true, color: C.gold, charSpacing: 3, fontFace: "Calibri" });
s.addText("House Rent Prediction", { x: 0.9, y: 2.55, w: 11, h: 1.3, fontSize: 48, bold: true, color: C.white, fontFace: "Cambria" });
s.addText("A supervised regression approach to estimating residential rental prices", { x: 0.9, y: 3.75, w: 9.5, h: 0.6, fontSize: 18, italic: true, color: C.ice, fontFace: "Calibri" });
s.addText("Group Members: [Name 1] \u00b7 [Name 2] \u00b7 [Name 3] \u00b7 [Name 4] \u00b7 [Name 5]", { x: 0.9, y: 6.3, w: 10, h: 0.35, fontSize: 13, color: C.ice });
s.addText("Artificial Intelligence & Data Science \u00b7 July 2026", { x: 0.9, y: 6.65, w: 10, h: 0.35, fontSize: 13, color: "9FB8C9" });

// ---------------- Slide 2: Problem & Objective ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "01 \u2014 Problem & Objective", "Rent pricing is a guessing game");
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 1.7, w: 7.2, h: 4.9, rectRadius: 0.08, fill: { color: C.ice }, line: { type: "none" } });
s.addText([
  { text: "The Problem\n", options: { bold: true, fontSize: 16, color: C.midnight, breakLine: true } },
  { text: "Renters and landlords lack a reliable, data-driven reference for fair rent \u2014 leading to over-priced listings that sit vacant, and under-priced ones that cost revenue.\n\n", options: { fontSize: 13.5, color: C.ink, breakLine: true } },
  { text: "The Objective\n", options: { bold: true, fontSize: 16, color: C.midnight, breakLine: true } },
  { text: "Build a regression model that predicts expected monthly rent from listing attributes, and surface which features drive price the most.", options: { fontSize: 13.5, color: C.ink } },
], { x: 0.95, y: 2.0, w: 6.6, h: 4.3, valign: "top", fontFace: "Calibri" });

const statBoxes = [
  { label: "Task Type", value: "Regression" },
  { label: "Target", value: "Monthly Rent" },
  { label: "Stakeholders", value: "Tenants \u00b7 Landlords \u00b7 Platforms" },
];
statBoxes.forEach((b, i) => {
  const y = 1.7 + i * 1.65;
  s.addShape(pres.ShapeType.roundRect, { x: 8.1, y, w: 4.6, h: 1.4, rectRadius: 0.08, fill: { color: C.deep }, line: { type: "none" } });
  s.addText(b.label.toUpperCase(), { x: 8.4, y: y + 0.18, w: 4.1, h: 0.35, fontSize: 11, bold: true, color: C.gold, charSpacing: 1 });
  s.addText(b.value, { x: 8.4, y: y + 0.55, w: 4.1, h: 0.7, fontSize: 18, bold: true, color: C.white, fontFace: "Cambria" });
});
pageNum(s, 2);

// ---------------- Slide 3: Data ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "02 \u2014 Data Acquisition", "3,240 simulated rental listings");
s.addText("This sandbox has no internet access, so a live Kaggle download wasn't possible. A domain-informed synthetic dataset was generated to mirror a real rental-listings dataset \u2014 with realistic relationships, then deliberately messy (missing values, duplicates, outliers) so cleaning does genuine work.", { x: 0.6, y: 1.65, w: 12.1, h: 0.9, fontSize: 13.5, color: C.ink, fontFace: "Calibri" });

const dataStats = [
  ["3,240", "Raw listings"], ["14", "Raw features"], ["6", "Cities modeled"], ["8 / 6", "Numeric / categorical"],
];
dataStats.forEach((d, i) => {
  const x = 0.6 + i * 3.1;
  s.addShape(pres.ShapeType.roundRect, { x, y: 2.75, w: 2.85, h: 1.5, rectRadius: 0.08, fill: { color: C.ice }, line: { color: C.teal, width: 1 } });
  s.addText(d[0], { x, y: 2.95, w: 2.85, h: 0.7, align: "center", fontSize: 30, bold: true, color: C.deep, fontFace: "Cambria" });
  s.addText(d[1], { x, y: 3.65, w: 2.85, h: 0.4, align: "center", fontSize: 12, color: C.ink });
});
s.addText("Feature families", { x: 0.6, y: 4.6, w: 5, h: 0.4, fontSize: 15, bold: true, color: C.midnight });
[["Physical", "BHK \u00b7 Size \u00b7 Bathrooms \u00b7 Floor \u00b7 Building Age"],
 ["Location", "City \u00b7 Distance to Center"],
 ["Quality", "Furnishing \u00b7 Area Type \u00b7 Parking"],
 ["Listing", "Tenant Preferred \u00b7 Point of Contact"]].forEach((f, i) => {
  const y = 5.1 + i * 0.5;
  s.addText([{ text: f[0] + ":  ", options: { bold: true, color: C.deep } }, { text: f[1], options: { color: C.ink } }],
    { x: 0.7, y, w: 11.8, h: 0.42, fontSize: 12.5, fontFace: "Calibri" });
});
pageNum(s, 3);

// ---------------- Slide 4: Cleaning ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "03 \u2014 Data Cleaning", "From 3,240 to 3,048 trustworthy rows");
const cleanRows = [
  ["Text standardization", "Fixed inconsistent City casing/whitespace"],
  ["Duplicates removed", "40 exact duplicate listings dropped"],
  ["Missing values imputed", "Median (numeric) / mode (categorical)"],
  ["Outliers capped", "IQR rule on Rent (58) and Size (17)"],
  ["Implausible rows dropped", "152 rows with impossible rent-per-sqft"],
];
s.addTable(
  [
    [{ text: "Step", options: { bold: true, color: C.white, fill: { color: C.deep }, fontSize: 13 } },
     { text: "What was done", options: { bold: true, color: C.white, fill: { color: C.deep }, fontSize: 13 } }],
    ...cleanRows.map((r, i) => [
      { text: r[0], options: { fontSize: 12.5, fill: { color: i % 2 === 0 ? C.white : C.ice }, color: C.ink, bold: true } },
      { text: r[1], options: { fontSize: 12.5, fill: { color: i % 2 === 0 ? C.white : C.ice }, color: C.ink } },
    ]),
  ],
  { x: 0.6, y: 1.75, w: 7.3, h: 3.9, colW: [2.6, 4.7], border: { type: "solid", color: "DDE6EA", pt: 0.5 }, autoPage: false }
);
s.addShape(pres.ShapeType.roundRect, { x: 8.3, y: 1.75, w: 4.4, h: 3.9, rectRadius: 0.08, fill: { color: C.midnight }, line: { type: "none" } });
s.addText("Net Result", { x: 8.6, y: 2.0, w: 3.8, h: 0.4, fontSize: 13, bold: true, color: C.gold, charSpacing: 1 });
s.addText("3,048", { x: 8.6, y: 2.4, w: 3.8, h: 0.9, fontSize: 44, bold: true, color: C.white, fontFace: "Cambria" });
s.addText("clean listings retained\n(5.9% reduction \u2014 realistic for scraped data)", { x: 8.6, y: 3.35, w: 3.8, h: 1.0, fontSize: 12, color: C.ice });
s.addText("Split 80 / 20 train-test\nRandom seed = 42", { x: 8.6, y: 4.6, w: 3.8, h: 0.9, fontSize: 12.5, bold: true, color: C.ice });
pageNum(s, 4);

// ---------------- Slide 5: EDA visuals 1 ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "04 \u2014 Exploratory Data Analysis", "Rent is right-skewed and city-driven");
s.addImage({ path: IMG + "01_rent_distribution.png", x: 0.5, y: 1.7, w: 5.9, h: 3.8 });
s.addImage({ path: IMG + "02_rent_by_city.png", x: 6.7, y: 1.7, w: 6.1, h: 3.8 });
s.addText("Median rent in the top metro city is ~8x that of the lowest tier-3 city \u2014 location dominates price.", { x: 0.6, y: 5.65, w: 12.1, h: 0.6, fontSize: 13, italic: true, color: C.deep, fontFace: "Calibri" });
pageNum(s, 5);

// ---------------- Slide 6: EDA visuals 2 ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "04 \u2014 Exploratory Data Analysis", "Size and correlation structure");
s.addImage({ path: IMG + "03_rent_vs_size.png", x: 0.5, y: 1.7, w: 5.9, h: 3.8 });
s.addImage({ path: IMG + "04_correlation_heatmap.png", x: 6.9, y: 1.55, w: 5.6, h: 4.1 });
s.addText("Size_sqft (r=0.51), BHK (r=0.50) and Bathroom (r=0.45) are the strongest numeric correlates of Rent.", { x: 0.6, y: 5.65, w: 12.1, h: 0.6, fontSize: 13, italic: true, color: C.deep, fontFace: "Calibri" });
pageNum(s, 6);

// ---------------- Slide 7: Feature Engineering ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "05 \u2014 Feature Engineering", "Five new signals, 30 total predictors");
const feats = [
  ["Floor_Ratio", "Floor \u00f7 total floors \u2014 relative building position"],
  ["Size_per_BHK", "Size \u00f7 bedrooms \u2014 space generosity"],
  ["Bath_per_BHK", "Bathrooms \u00f7 bedrooms \u2014 quality signal"],
  ["Age_Category", "Bucketed building age (New/Recent/Established/Old)"],
  ["Proximity_Band", "Bucketed distance to center (Central/Near/Suburban/Far)"],
];
feats.forEach((f, i) => {
  const y = 1.75 + i * 0.85;
  s.addShape(pres.ShapeType.roundRect, { x: 0.6, y, w: 0.55, h: 0.55, rectRadius: 0.28, fill: { color: C.deep }, line: { type: "none" } });
  s.addText(String(i + 1), { x: 0.6, y, w: 0.55, h: 0.55, align: "center", valign: "middle", fontSize: 16, bold: true, color: C.white });
  s.addText(f[0], { x: 1.35, y: y - 0.02, w: 3.0, h: 0.55, fontSize: 15, bold: true, color: C.midnight, valign: "middle", fontFace: "Cambria" });
  s.addText(f[1], { x: 4.4, y: y - 0.02, w: 8.1, h: 0.55, fontSize: 13, color: C.ink, valign: "middle", fontFace: "Calibri" });
});
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 6.15, w: 12.15, h: 0.9, rectRadius: 0.08, fill: { color: C.ice }, line: { type: "none" } });
s.addText("Categoricals one-hot encoded (drop_first) \u00b7 Numeric features standardized for linear models \u00b7 Tree models use raw scale", { x: 0.9, y: 6.15, w: 11.5, h: 0.9, valign: "middle", fontSize: 12.5, italic: true, color: C.deep });
pageNum(s, 7);

// ---------------- Slide 8: Model Building ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "06 \u2014 Model Building", "Five algorithms, cross-validated");
const models = [
  ["Linear Regression", "Baseline"],
  ["Ridge Regression", "L2-regularized (\u03b1=5.0)"],
  ["Decision Tree", "Grid-searched depth / leaf size"],
  ["Random Forest", "Grid-searched trees / depth"],
  ["Gradient Boosting", "Grid-searched depth / learning rate"],
];
models.forEach((m, i) => {
  const x = 0.6 + (i % 3) * 4.15;
  const y = 1.8 + Math.floor(i / 3) * 2.3;
  s.addShape(pres.ShapeType.roundRect, { x, y, w: 3.85, h: 1.95, rectRadius: 0.08, fill: { color: i === 4 ? C.deep : C.ice }, line: { type: "none" } });
  s.addText(m[0], { x: x + 0.25, y: y + 0.2, w: 3.4, h: 0.6, fontSize: 15, bold: true, color: i === 4 ? C.white : C.midnight, fontFace: "Cambria" });
  s.addText(m[1], { x: x + 0.25, y: y + 0.85, w: 3.4, h: 0.9, fontSize: 12, color: i === 4 ? C.ice : C.ink });
});
s.addText("All models: 80/20 split \u00b7 seed=42 \u00b7 5-fold CV grid search optimizing R\u00b2", { x: 8.9, y: 4.1, w: 3.9, h: 1.9, fontSize: 12.5, italic: true, color: C.teal, valign: "top", fontFace: "Calibri" });
pageNum(s, 8);

// ---------------- Slide 9: Evaluation (native chart) ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "07 \u2014 Model Evaluation", "Gradient Boosting wins on every metric");
const chartData = [{
  name: "R\u00b2 (test set)",
  labels: ["Linear Reg.", "Ridge Reg.", "Decision Tree", "Random Forest", "Gradient Boosting"],
  values: [0.834, 0.834, 0.909, 0.928, 0.929],
}];
s.addChart(pres.ChartType.bar, chartData, {
  x: 0.6, y: 1.75, w: 6.6, h: 4.2,
  barDir: "bar",
  showTitle: true, title: "R\u00b2 by Model", titleFontSize: 14,
  showValue: true, dataLabelFontSize: 11, dataLabelPosition: "outEnd", dataLabelColor: C.ink,
  chartColors: [C.deep, C.deep, C.teal, C.teal, C.gold],
  valAxisLabelColor: "6B7A82", catAxisLabelColor: C.ink, catAxisLabelFontSize: 12,
  valGridLine: { color: "E4EAEC", size: 0.75 }, catGridLine: { style: "none" },
  showLegend: false, valAxisMinVal: 0.7, valAxisMaxVal: 1.0,
});
s.addTable(
  [
    [{ text: "Model", options: { bold: true, color: C.white, fill: { color: C.deep }, fontSize: 11.5 } },
     { text: "RMSE", options: { bold: true, color: C.white, fill: { color: C.deep }, fontSize: 11.5 } },
     { text: "MAE", options: { bold: true, color: C.white, fill: { color: C.deep }, fontSize: 11.5 } },
     { text: "R\u00b2", options: { bold: true, color: C.white, fill: { color: C.deep }, fontSize: 11.5 } }],
    ...[
      ["Gradient Boosting", "4,373", "2,295", "0.929"],
      ["Random Forest", "4,394", "2,216", "0.928"],
      ["Decision Tree", "4,948", "2,729", "0.909"],
      ["Ridge Regression", "6,672", "4,642", "0.834"],
      ["Linear Regression", "6,674", "4,646", "0.834"],
    ].map((r, i) => r.map((c, j) => ({ text: c, options: { fontSize: 11.5, fill: { color: i === 0 ? "FDF3DC" : (i % 2 ? C.ice : C.white) }, color: C.ink, bold: j === 0 } }))),
  ],
  { x: 7.55, y: 1.9, w: 5.2, h: 3.4, colW: [2.0, 1.05, 1.05, 1.1], border: { type: "solid", color: "DDE6EA", pt: 0.5 }, autoPage: false }
);
s.addText("Best model: Gradient Boosting Regressor \u2014 RMSE 4,373 \u00b7 R\u00b2 0.929", { x: 7.55, y: 5.5, w: 5.2, h: 0.7, fontSize: 13, bold: true, color: C.deep, fontFace: "Calibri" });
pageNum(s, 9);

// ---------------- Slide 10: Fit quality ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "07 \u2014 Model Evaluation", "Predictions track actual rent closely");
s.addImage({ path: IMG + "07_actual_vs_predicted.png", x: 0.9, y: 1.6, w: 5.2, h: 4.8 });
s.addImage({ path: IMG + "08_residuals.png", x: 6.7, y: 2.2, w: 6.1, h: 3.9 });
s.addText("Residuals cluster around zero with no strong pattern \u2014 no major systematic bias.", { x: 6.7, y: 6.15, w: 6.1, h: 0.5, fontSize: 12.5, italic: true, color: C.deep });
pageNum(s, 10);

// ---------------- Slide 11: Insights ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "08 \u2014 Results & Insights", "What actually drives rent");
s.addImage({ path: IMG + "10_feature_importance.png", x: 0.5, y: 1.6, w: 6.3, h: 4.9 });
const insights = [
  "Size_sqft is the single strongest driver (~25% importance)",
  "City tier collectively outweighs every other factor",
  "BHK mostly reinforces the size signal",
  "Furnishing, bathrooms and floor add smaller premiums",
  "Building age & raw distance matter least once city is known",
];
insights.forEach((t, i) => {
  const y = 1.75 + i * 0.85;
  s.addShape(pres.ShapeType.rect, { x: 7.1, y: y + 0.08, w: 0.12, h: 0.5, fill: { color: C.gold }, line: { type: "none" } });
  s.addText(t, { x: 7.4, y, w: 5.4, h: 0.65, fontSize: 13.5, color: C.ink, valign: "middle", fontFace: "Calibri" });
});
pageNum(s, 11);

// ---------------- Slide 12: Deployment ----------------
s = pres.addSlide();
s.background = { color: C.white };
titleBar(s, "09 \u2014 Deployment", "A live rent estimator, one form away");
s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 1.75, w: 6.2, h: 4.9, rectRadius: 0.08, fill: { color: C.midnight }, line: { type: "none" } });
s.addText("Streamlit App", { x: 0.9, y: 2.0, w: 5.6, h: 0.4, fontSize: 14, bold: true, color: C.gold, charSpacing: 1 });
[
  "User enters BHK, size, city, furnishing, etc.",
  "App rebuilds the exact engineered features used in training",
  "Loads the saved Gradient Boosting model + scaler",
  "Returns an instant rent estimate",
].forEach((t, i) => {
  s.addText("\u2022  " + t, { x: 0.95, y: 2.55 + i * 0.75, w: 5.5, h: 0.65, fontSize: 13.5, color: C.ice, fontFace: "Calibri" });
});
s.addText("streamlit run app.py", { x: 0.95, y: 5.85, w: 5.5, h: 0.5, fontSize: 13, color: C.gold, fontFace: "Courier New", bold: true });
s.addShape(pres.ShapeType.roundRect, { x: 7.1, y: 1.75, w: 5.65, h: 4.9, rectRadius: 0.08, fill: { color: C.ice }, line: { type: "none" } });
s.addText("Hosting Options", { x: 7.4, y: 2.0, w: 5.0, h: 0.4, fontSize: 14, bold: true, color: C.midnight });
["Streamlit Community Cloud (free)", "Hugging Face Spaces", "Render"].forEach((t, i) => {
  s.addText("\u2022  " + t, { x: 7.45, y: 2.6 + i * 0.55, w: 5.0, h: 0.5, fontSize: 13.5, color: C.ink });
});
s.addText("Repository includes:", { x: 7.4, y: 4.5, w: 5.0, h: 0.4, fontSize: 14, bold: true, color: C.midnight });
["app.py + requirements.txt", "Saved model, scaler, feature schema", "All pipeline scripts (01\u201305)", "README with run instructions"].forEach((t, i) => {
  s.addText("\u2022  " + t, { x: 7.45, y: 5.0 + i * 0.45, w: 5.0, h: 0.4, fontSize: 12.5, color: C.ink });
});
pageNum(s, 12);

// ---------------- Slide 13: Closing ----------------
s = pres.addSlide();
s.background = { color: C.midnight };
s.addShape(pres.ShapeType.ellipse, { x: -2.5, y: -2, w: 6, h: 6, fill: { color: C.deep, transparency: 55 }, line: { type: "none" } });
s.addText("Thank You", { x: 0.9, y: 2.6, w: 10, h: 1.1, fontSize: 42, bold: true, color: C.white, fontFace: "Cambria" });
s.addText("House Rent Prediction \u2014 AI Mini Group Project", { x: 0.9, y: 3.5, w: 10, h: 0.5, fontSize: 16, italic: true, color: C.ice });
s.addText("GitHub Repository: [insert link]", { x: 0.9, y: 4.5, w: 10, h: 0.4, fontSize: 13, color: C.gold, bold: true });
s.addText("Live Demo: [insert deployed app link]", { x: 0.9, y: 4.9, w: 10, h: 0.4, fontSize: 13, color: C.gold, bold: true });
s.addText("Questions?", { x: 0.9, y: 6.1, w: 10, h: 0.5, fontSize: 15, color: C.ice });

pres.writeFile({ fileName: "/home/claude/house_rent_project/House_Rent_Prediction_Slides.pptx" }).then(() => {
  console.log("Slides written.");
});
