const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, ShadingType, ImageRun, AlignmentType, BorderStyle, PageBreak,
  LevelFormat, convertInchesToTwip
} = require("docx");

const IMG = "/home/claude/house_rent_project/images/";
const PALETTE = { dark: "1F3B4D", accent: "3B6E8F", light: "EAF1F5", text: "222222" };

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 360, after: 160 } });
}
function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 120 } });
}
function p(text, opts = {}) {
  return new Paragraph({ children: [new TextRun({ text, ...opts })], spacing: { after: 160 } });
}
function bullet(text) {
  return new Paragraph({ text, bullet: { level: 0 }, spacing: { after: 80 } });
}
function image(path, widthIn, heightIn, caption) {
  const data = fs.readFileSync(path);
  const children = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new ImageRun({ data, type: "png", transformation: { width: widthIn * 96, height: heightIn * 96 } })],
    }),
  ];
  if (caption) {
    children.push(new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [new TextRun({ text: caption, italics: true, size: 18, color: "555555" })],
    }));
  }
  return children;
}

function makeTable(headerRow, rows, colWidths) {
  const total = colWidths.reduce((a, b) => a + b, 0);
  const headerCells = headerRow.map((text, i) => new TableCell({
    width: { size: colWidths[i], type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill: PALETTE.dark },
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: "FFFFFF", size: 20 })] })],
  }));
  const bodyRows = rows.map((r, idx) => new TableRow({
    children: r.map((text, i) => new TableCell({
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: idx % 2 === 0 ? "FFFFFF" : PALETTE.light },
      children: [new Paragraph({ children: [new TextRun({ text: String(text), size: 20 })] })],
    })),
  }));
  return new Table({
    columnWidths: colWidths,
    width: { size: total, type: WidthType.DXA },
    rows: [new TableRow({ children: headerCells }), ...bodyRows],
  });
}

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Calibri", size: 22, color: PALETTE.text } },
    },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal",
        run: { bold: true, size: 32, color: PALETTE.dark, font: "Calibri" },
        paragraph: { spacing: { before: 360, after: 160 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal",
        run: { bold: true, size: 26, color: PALETTE.accent, font: "Calibri" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
    ],
  },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 } } },
    children: [
      // ---------------- TITLE PAGE ----------------
      new Paragraph({ spacing: { before: 2200 }, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "AI MINI GROUP PROJECT", bold: true, size: 26, color: PALETTE.accent })] }),
      new Paragraph({ spacing: { before: 200 }, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "House Rent Prediction", bold: true, size: 56, color: PALETTE.dark })] }),
      new Paragraph({ spacing: { before: 120, after: 600 }, alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "A Supervised Regression Approach to Estimating Residential Rental Prices", italics: true, size: 24, color: "555555" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 },
        children: [new TextRun({ text: "Group Members: [Name 1], [Name 2], [Name 3], [Name 4], [Name 5]", size: 22 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 },
        children: [new TextRun({ text: "Course / Module: Artificial Intelligence & Data Science", size: 22 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 },
        children: [new TextRun({ text: "Date: July 2026", size: 22 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "GitHub Repository: [insert link]", size: 22 })] }),
      new Paragraph({ children: [new PageBreak()] }),

      // ---------------- SECTION 1 ----------------
      h1("1. Problem Definition & Objective"),
      p("Renters and landlords frequently lack a reliable, data-driven reference for what a property should rent for, leading to over-priced listings that sit vacant and under-priced listings that cost landlords revenue. Rental platforms also need an automated way to flag listings that are significantly mispriced relative to comparable properties."),
      p("This project builds a machine learning model that predicts the expected monthly rent of a residential property from its listing attributes — size, number of bedrooms and bathrooms, location, furnishing status, floor, building age, and distance to the city center. The goal is to produce a model that is accurate enough to serve as a pricing reference tool, and to surface the features that most strongly drive rental prices so that both tenants and landlords can negotiate from an informed position."),
      p("Solving this problem has practical impact for three groups: tenants gain a fairness check on asking rents, landlords/agents get a data-backed pricing suggestion that reduces time-on-market, and rental platforms can build automated over/under-pricing alerts on top of the model."),
      p("Task type: this is a supervised machine learning ", { bold: false }),
      new Paragraph({ spacing: { after: 200 }, children: [
        new TextRun({ text: "Task type: ", bold: true }),
        new TextRun({ text: "Regression" }),
        new TextRun({ text: " — the target variable, monthly rent, is a continuous numeric value." }),
      ] }),

      // ---------------- SECTION 2 ----------------
      h1("2. Data Acquisition"),
      h2("Intended Source"),
      p("The intended data source for this project is a public rental-listings dataset such as the \u201cHouse Rent Prediction Dataset\u201d available on Kaggle, which lists individual rental properties along with attributes such as BHK (bedroom count), size, city, furnishing status, tenant preference, bathroom count, floor, and rent — the same schema this project models."),
      h2("Actual Source Used (Environment Constraint)"),
      p("The development sandbox used for this project has no internet access, so a live download was not possible. To keep the exercise realistic, we generated a domain-informed synthetic dataset of 3,240 listings that mirrors the structure and statistical relationships of a real rental-listings dataset: rent is built up from size, city tier, furnishing level, bathroom count, distance to city center, floor, and building age, each contributing a realistic effect size, plus random noise. We then deliberately injected missing values, duplicate rows, and outliers, so the cleaning and preprocessing stage (Section 3) is doing genuine work rather than operating on a pre-cleaned toy file."),
      h2("Dataset Description"),
      makeTable(
        ["Attribute", "Value"],
        [
          ["Rows (raw)", "3,240 listings"],
          ["Rows (after cleaning)", "3,048 listings"],
          ["Columns", "14 raw features + 1 target (Rent)"],
          ["Format", "CSV"],
          ["Target variable", "Rent (monthly, continuous)"],
          ["Feature types", "8 numeric, 6 categorical"],
          ["Cities represented", "6 (3 metro tier, 2 tier-2, 1 tier-3)"],
        ],
        [4500, 5000]
      ),
      new Paragraph({ text: "", spacing: { after: 200 } }),
      p("Features include: BHK, Size (sqft), Area Type, City, Furnishing Status, Tenant Preferred, Bathroom count, Floor, Total Floors, Building Age, Distance to City Center, Parking Availability, and Point of Contact."),

      // ---------------- SECTION 3 ----------------
      h1("3. Data Cleaning & Preprocessing"),
      p("The raw dataset was audited for missing values, duplicate records, inconsistent text formatting, and outliers before any modeling was attempted."),
      makeTable(
        ["Step", "Action Taken", "Result"],
        [
          ["Text standardization", "Trimmed whitespace and standardized casing on the City column", "Eliminated inconsistent category labels (e.g. 'METRO CITY A' vs 'Metro City A')"],
          ["Duplicates", "Dropped exact duplicate listings (excluding ID)", "Removed 40 duplicate rows"],
          ["Missing values", "Imputed numeric columns with median, categorical columns with mode", "128 + 96 numeric and 64 + 48 categorical values filled"],
          ["Outliers", "Applied IQR capping (1.5x IQR) on Rent and Size", "Capped 58 Rent and 17 Size outliers"],
          ["Logical validation", "Removed rows with implausible rent-per-sqft ratios", "Dropped 152 rows with impossible ratios"],
          ["Data types", "Cast BHK, Bathroom, Floor, Total Floors to integers", "Consistent numeric typing across the dataset"],
        ],
        [2400, 3800, 3300]
      ),
      new Paragraph({ text: "", spacing: { after: 200 } }),
      p("After cleaning, the dataset was reduced from 3,240 to 3,048 listings — a 5.9% reduction, consistent with realistic data-quality loss on a scraped/self-reported dataset. The cleaned file was then split 80/20 into training and test sets for modeling (Section 6), using a fixed random seed (42) for reproducibility."),

      // ---------------- SECTION 4 ----------------
      h1("4. Exploratory Data Analysis (EDA)"),
      p("Univariate and bivariate analysis was carried out to understand the shape of the target variable and its relationships with candidate predictors."),
      h2("Rent Distribution"),
      ...image(IMG + "01_rent_distribution.png", 5.6, 3.6, "Figure 1. Monthly rent is right-skewed, with a long tail of high-end listings."),
      h2("Rent by City"),
      ...image(IMG + "02_rent_by_city.png", 6.2, 3.5, "Figure 2. Median rent varies substantially by city tier — the single largest categorical price driver."),
      h2("Rent vs. Size"),
      ...image(IMG + "03_rent_vs_size.png", 5.6, 3.6, "Figure 3. Rent increases roughly linearly with size; color shows the number of bedrooms (BHK)."),
      h2("Correlation Structure"),
      ...image(IMG + "04_correlation_heatmap.png", 5.2, 4.2, "Figure 4. Correlation heatmap of numeric features. Size, BHK and Bathroom are the strongest numeric correlates of Rent, and are themselves inter-correlated."),
      h2("Rent by Furnishing Status"),
      ...image(IMG + "05_rent_by_furnishing.png", 5.4, 3.7, "Figure 5. Furnished units command a clear rent premium over unfurnished units."),
      h2("Rent vs. Distance to City Center"),
      ...image(IMG + "06_rent_vs_distance.png", 5.6, 3.6, "Figure 6. A weak downward trend links rent to distance from the city center."),
      h2("Key EDA Findings"),
      bullet("Rent is right-skewed: median \u2248 15,979, mean \u2248 20,856, driven by a long tail of premium listings."),
      bullet("Size_sqft is the strongest numeric correlate of Rent (r \u2248 0.51), followed by BHK (r \u2248 0.50) and Bathroom (r \u2248 0.45)."),
      bullet("City is the largest categorical driver — median rent in the top metro is roughly 8x that of the lowest tier-3 city."),
      bullet("Furnishing status adds a visible premium independent of size."),
      bullet("Distance to city center and building age show only weak correlation with rent once size and city are considered — their effect is present but small relative to size/location."),
      bullet("BHK, Bathroom and Size are inter-correlated, flagging a multicollinearity risk that favors regularized or tree-based models over plain linear regression."),

      // ---------------- SECTION 5 ----------------
      h1("5. Feature Engineering"),
      p("Beyond the raw listing attributes, five engineered features were added to better capture non-linear and relative effects that the EDA suggested were important:"),
      bullet("Floor_Ratio — a listing's floor divided by the building's total floors, capturing relative building position independent of building height."),
      bullet("Size_per_BHK — size divided by bedroom count, capturing 'space generosity' rather than raw size alone."),
      bullet("Bath_per_BHK — bathroom count relative to bedroom count, a common quality/luxury signal."),
      bullet("Age_Category — building age bucketed into New / Recent / Established / Old, to capture non-linear age effects that a single numeric coefficient would miss."),
      bullet("Proximity_Band — distance to city center bucketed into Central / Near / Suburban / Far bands."),
      p("All categorical variables (City, Area Type, Furnishing Status, Tenant Preferred, Parking Availability, Point of Contact, Age Category, Proximity Band) were one-hot encoded with drop_first=True to avoid the dummy-variable trap. Numeric features were standardized (zero mean, unit variance) for the linear models; tree-based models used the unscaled features directly since they are scale-invariant. After encoding, the feature matrix contained 30 predictor columns."),

      // ---------------- SECTION 6 ----------------
      h1("6. Model Building"),
      p("Because the target (Rent) is continuous, five regression algorithms spanning linear, regularized-linear, and tree-based ensemble families were trained and compared:"),
      bullet("Linear Regression — simple baseline."),
      bullet("Ridge Regression (alpha = 5.0) — L2-regularized linear model to counter the multicollinearity identified during EDA."),
      bullet("Decision Tree Regressor — tuned via 5-fold grid search over max_depth and min_samples_leaf."),
      bullet("Random Forest Regressor — tuned via 5-fold grid search over n_estimators, max_depth and min_samples_leaf."),
      bullet("Gradient Boosting Regressor — tuned via 5-fold grid search over n_estimators, max_depth and learning_rate."),
      p("All models were trained on an 80/20 train-test split with a fixed random seed (42) for reproducibility, and hyperparameters for the tree-based models were selected via GridSearchCV with 5-fold cross-validation optimizing R\u00b2. Random Forest and Gradient Boosting were chosen as the ensemble candidates because they handle non-linear effects and categorical interactions well without requiring feature scaling."),

      // ---------------- SECTION 7 ----------------
      h1("7. Model Evaluation"),
      p("Each model was evaluated on the held-out 20% test set using RMSE, MAE, and R\u00b2 — standard metrics for regression tasks."),
      makeTable(
        ["Model", "RMSE", "MAE", "R\u00b2"],
        [
          ["Gradient Boosting", "4,373", "2,295", "0.929"],
          ["Random Forest", "4,394", "2,216", "0.928"],
          ["Decision Tree", "4,948", "2,729", "0.909"],
          ["Ridge Regression", "6,672", "4,642", "0.834"],
          ["Linear Regression", "6,674", "4,646", "0.834"],
        ],
        [3300, 2100, 2100, 2100]
      ),
      new Paragraph({ text: "", spacing: { after: 200 } }),
      ...image(IMG + "09_model_comparison.png", 5.8, 3.5, "Figure 7. R\u00b2 comparison across all five candidate models."),
      p("The Gradient Boosting Regressor was selected as the final model, narrowly outperforming Random Forest on RMSE and R\u00b2 while both ensembles clearly outperform the linear baselines — confirming the non-linear, interaction-heavy relationships suggested by the EDA."),
      ...image(IMG + "07_actual_vs_predicted.png", 4.6, 4.3, "Figure 8. Actual vs. predicted rent on the test set — points cluster tightly around the diagonal."),
      ...image(IMG + "08_residuals.png", 5.6, 3.6, "Figure 9. Residuals are centered near zero with no strong pattern, indicating a reasonably well-specified model."),

      // ---------------- SECTION 8 ----------------
      h1("8. Results Interpretation & Insights"),
      ...image(IMG + "10_feature_importance.png", 5.6, 3.7, "Figure 10. Top feature importances from the Gradient Boosting model."),
      p("Feature importance from the final model confirms and sharpens the EDA findings:"),
      bullet("Size_sqft is the single most important predictor (\u224825% of total importance) — larger properties command higher rent almost linearly."),
      bullet("City tier dummies collectively account for the largest share of importance — which city a property is in matters as much as, or more than, its size."),
      bullet("BHK contributes meaningfully but mostly reinforces the size signal (larger BHK correlates with larger size)."),
      bullet("Furnishing status, bathroom count, and floor position have smaller but non-trivial effects."),
      bullet("Building age and raw distance-to-center contribute the least once size and city are accounted for — suggesting city choice already 'prices in' most of the location premium that distance would otherwise capture."),
      p("Real-world implications: a rental platform could use this model to (1) flag listings priced more than ~15% above or below the model's estimate for manual review, (2) give landlords a starting-price suggestion when creating a new listing, and (3) give tenants a fairness benchmark when evaluating listings. Because city and size dominate the prediction, the model would need periodic retraining as city-level rent baselines shift over time (e.g. due to inflation or local market changes)."),

      // ---------------- SECTION 9 ----------------
      h1("9. Deployment"),
      p("The final model, along with its fitted scaler and feature schema, was serialized (joblib / JSON) and wrapped in a Streamlit web application (app/app.py) that lets a user enter property attributes through a simple form and receive an instant rent estimate."),
      bullet("Inputs: BHK, size, bathrooms, floor, total floors, building age, distance to center, city, area type, furnishing status, tenant preference, parking, and point of contact."),
      bullet("Output: predicted monthly rent, plus a note on which model produced the estimate."),
      bullet("The app recreates the same engineered features (Floor_Ratio, Size_per_BHK, Bath_per_BHK, Age_Category, Proximity_Band) used during training, so predictions are consistent with the evaluated model."),
      bullet("Hosting: designed to run locally via 'streamlit run app.py', or be deployed for free on Streamlit Community Cloud, Hugging Face Spaces, or Render by pointing the platform at the app/ folder and its requirements.txt."),
      p("See the accompanying GitHub repository for the full app code, bundled model artifacts, and setup instructions."),

      // ---------------- SECTION 10 ----------------
      h1("10. Documentation & Presentation"),
      p("This report documents the full workflow: problem definition, data acquisition, cleaning, EDA, feature engineering, model building, evaluation, interpretation, and deployment. Accompanying deliverables:"),
      bullet("Final report (this document, PDF/DOCX)"),
      bullet("Presentation slides (PowerPoint) summarizing problem, data, methods, results, and demo"),
      bullet("GitHub repository containing all scripts, the cleaned/engineered datasets, saved model artifacts, and the Streamlit app"),
      bullet("Live/local demo instructions in the repository README"),
      h2("Submission Checklist"),
      bullet("Clear objective and defined problem \u2713"),
      bullet("Dataset description and cleaning steps \u2713"),
      bullet("EDA with insights \u2713"),
      bullet("Feature engineering \u2713"),
      bullet("Model code + evaluation \u2713"),
      bullet("Insights derived from the model \u2713"),
      bullet("Deployment demo / app link \u2713"),
      bullet("Documentation and presentation files \u2713"),
      bullet("GitHub repo with clean code \u2713"),
    ],
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("/home/claude/house_rent_project/House_Rent_Prediction_Report.docx", buf);
  console.log("Report written.");
});
